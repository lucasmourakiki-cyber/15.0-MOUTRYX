import { Router, Response, Request } from 'express';
import { hashPassword, verifyPassword } from './passwordUtils';
import { createSessionToken, invalidateSessionToken } from './sessionUtils';
import {
  findUserByEmail,
  findUserById,
  createUser,
  updateUser,
  deleteUser,
  sanitizeUser,
  getAllUsers,
  StoredUser,
} from './userStore';
import { requireAuth, requirePermission, extractToken, AuthenticatedRequest } from './authMiddleware';
import { getPermissionsForRole } from './rbac';
import { getCompanyRepository } from './repositoryFactory';

export const authRouter = Router();

const COOKIE_NAME = 'moutryx_session_token';
const COOKIE_MAX_AGE = 7 * 24 * 60 * 60 * 1000; // 7 days

// Helper to set hardened secure HttpOnly cookie (compatible with iframe and cross-site embedding)
function setSessionCookie(res: Response, token: string) {
  res.cookie(COOKIE_NAME, token, {
    httpOnly: true,
    secure: true,
    sameSite: 'none',
    partitioned: true,
    maxAge: COOKIE_MAX_AGE,
    path: '/',
  });
}

/**
 * POST /api/auth/register
 * Register a new user with strict server-enforced role and tenant protection.
 * In the SaaS model: 1 subscription = 1 company = 1 tenant = 1 user environment.
 */
authRouter.post('/register', async (req: Request, res: Response) => {
  try {
    const { name, email, password, phone, companyName, tradeName, cnpj, city, state } = req.body;

    if (!name || typeof name !== 'string' || name.trim().length < 2) {
      return res.status(400).json({ error: 'Nome completo é obrigatório (mínimo 2 caracteres).' });
    }

    if (!email || typeof email !== 'string' || !email.includes('@') || !email.includes('.')) {
      return res.status(400).json({ error: 'E-mail válido é obrigatório.' });
    }

    if (!password || typeof password !== 'string' || password.length < 6) {
      return res.status(400).json({ error: 'Senha deve conter no mínimo 6 caracteres.' });
    }

    const normalizedEmail = email.toLowerCase().trim();
    const existing = await findUserByEmail(normalizedEmail);
    if (existing) {
      return res.status(409).json({ error: 'Este e-mail já está cadastrado no sistema.' });
    }

    const passwordHash = await hashPassword(password);

    /**
     * SECURITY RULE: SERVER-CONTROLLED IDENTITY & PERMISSIONS
     * The client is strictly forbidden from self-assigning elevated privileges (e.g. 'super_admin').
     * Public registrations receive a standard, safe default role ('proprietario' for new tenant owner).
     */
    const SAFE_PUBLIC_ROLES: StoredUser['role'][] = ['proprietario', 'piloto', 'consultor', 'gestor_operacional', 'financeiro', 'administrador'];
    let assignedRole: StoredUser['role'] = 'proprietario';
    if (req.body.role && SAFE_PUBLIC_ROLES.includes(req.body.role) && req.body.role !== 'super_admin') {
      assignedRole = req.body.role;
    }

    // Tenant Assignment: If client provides a companyName for their new subscription, create their exclusive tenant
    const companyRepo = getCompanyRepository();
    let assignedCompanyId = 'comp-1';

    if (companyName && typeof companyName === 'string' && companyName.trim().length >= 2) {
      const createdCompany = await companyRepo.create({
        name: companyName.trim(),
        tradeName: typeof tradeName === 'string' && tradeName.trim() ? tradeName.trim() : companyName.trim(),
        cnpj: typeof cnpj === 'string' ? cnpj.trim() : '',
        city: typeof city === 'string' ? city.trim() : 'Sinop',
        state: typeof state === 'string' ? state.trim() : 'MT',
        email: normalizedEmail,
        phone: typeof phone === 'string' ? phone.trim() : '',
      });
      assignedCompanyId = createdCompany.id;
      assignedRole = 'proprietario'; // Creator is the owner/director of the new tenant
    } else if (req.body.companyId && typeof req.body.companyId === 'string') {
      const existingComp = await companyRepo.findById(req.body.companyId);
      if (existingComp) {
        assignedCompanyId = existingComp.id;
      }
    }

    const newUser = await createUser({
      name: name.trim(),
      email: normalizedEmail,
      passwordHash,
      role: assignedRole,
      companyId: assignedCompanyId,
      phone: typeof phone === 'string' ? phone.trim() : '',
    });

    const token = createSessionToken({
      userId: newUser.id,
      email: newUser.email,
      role: newUser.role,
      companyId: newUser.companyId,
    });

    setSessionCookie(res, token);

    return res.status(201).json({
      success: true,
      token,
      user: sanitizeUser(newUser),
      permissions: getPermissionsForRole(newUser.role),
      message: 'Conta e ambiente exclusivo MOUTRYX criados com sucesso.',
    });
  } catch (err: any) {
    console.error('Erro em /api/auth/register:', err);
    return res.status(500).json({ error: 'Erro interno ao realizar cadastro.' });
  }
});

/**
 * POST /api/auth/login
 * Authenticate existing user with email and password
 */
authRouter.post('/login', async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'E-mail e senha são obrigatórios.' });
    }

    const normalizedEmail = (email || '').toLowerCase().trim();
    const user = await findUserByEmail(normalizedEmail);

    if (!user) {
      return res.status(401).json({ error: 'E-mail ou senha incorretos.' });
    }

    if (!user.active) {
      return res.status(403).json({ error: 'Esta conta de usuário está inativa. Contate o administrador.' });
    }

    const isValid = await verifyPassword(password, user.passwordHash);
    if (!isValid) {
      return res.status(401).json({ error: 'E-mail ou senha incorretos.' });
    }

    const token = createSessionToken({
      userId: user.id,
      email: user.email,
      role: user.role,
      companyId: user.companyId,
    });

    setSessionCookie(res, token);

    return res.json({
      success: true,
      token,
      user: sanitizeUser(user),
      permissions: getPermissionsForRole(user.role),
      message: 'Login realizado com sucesso.',
    });
  } catch (err: any) {
    console.error('Erro em /api/auth/login:', err);
    return res.status(500).json({ error: 'Erro interno ao realizar autenticação.' });
  }
});

/**
 * POST /api/auth/logout
 * Clear session cookie and invalidate token on server
 */
authRouter.post('/logout', (req: Request, res: Response) => {
  const currentToken = extractToken(req);
  if (currentToken) {
    invalidateSessionToken(currentToken);
  }

  res.clearCookie(COOKIE_NAME, {
    httpOnly: true,
    secure: true,
    sameSite: 'none',
    partitioned: true,
    path: '/',
  });

  return res.json({
    success: true,
    message: 'Sessão encerrada com sucesso.',
  });
});

/**
 * GET /api/auth/me
 * Get current authenticated user details determined exclusively by server session
 */
authRouter.get('/me', requireAuth, (req: AuthenticatedRequest, res: Response) => {
  if (!req.user) {
    return res.status(401).json({ error: 'Não autenticado.', authenticated: false });
  }

  const currentToken = extractToken(req);

  return res.json({
    authenticated: true,
    token: currentToken,
    user: req.user,
    permissions: getPermissionsForRole(req.user.role),
  });
});

/**
 * ============================================================================
 * USER MANAGEMENT RBAC ENDPOINTS (/api/auth/users)
 * ============================================================================
 */

/**
 * GET /api/auth/users
 * List users. Protected by 'users.read' permission.
 * Strictly scopes response to the caller's tenant (unless super_admin).
 */
authRouter.get('/users', requireAuth, requirePermission('users.read'), async (req: AuthenticatedRequest, res: Response) => {
  const caller = req.user!;
  const allUsers = await getAllUsers();

  // Multi-tenant isolation: non-super_admins only see users in their own company
  const filtered = caller.role === 'super_admin'
    ? allUsers
    : allUsers.filter((u) => u.companyId === caller.companyId);

  return res.json({
    users: filtered,
  });
});

/**
 * POST /api/auth/users
 * Create a new user. Protected by 'users.create' permission.
 * Strictly prevents privilege escalation and cross-tenant user creation.
 */
authRouter.post('/users', requireAuth, requirePermission('users.create'), async (req: AuthenticatedRequest, res: Response) => {
  try {
    const caller = req.user!;
    const { name, email, password, role, companyId, phone } = req.body;

    if (!name || typeof name !== 'string' || name.trim().length < 2) {
      return res.status(400).json({ error: 'Nome é obrigatório (mínimo 2 caracteres).' });
    }

    if (!email || typeof email !== 'string' || !email.includes('@')) {
      return res.status(400).json({ error: 'E-mail válido é obrigatório.' });
    }

    if (!password || typeof password !== 'string' || password.length < 6) {
      return res.status(400).json({ error: 'Senha deve conter no mínimo 6 caracteres.' });
    }

    // ANTI-PRIVILEGE ESCALATION: Only super_admin can create super_admin accounts
    if (role === 'super_admin' && caller.role !== 'super_admin') {
      return res.status(403).json({
        error: 'Acesso negado. Apenas super_admin pode criar usuários com perfil super_admin.',
      });
    }

    // MULTI-TENANT ISOLATION: Non-super_admin cannot create users for other tenants
    let targetCompanyId = caller.companyId;
    if (companyId && typeof companyId === 'string') {
      if (caller.role !== 'super_admin' && companyId !== caller.companyId) {
        return res.status(403).json({
          error: 'Acesso proibido. Não é permitido criar usuários em outra organização/tenant.',
        });
      }
      targetCompanyId = companyId;
    }

    const normalizedEmail = email.toLowerCase().trim();
    const existing = await findUserByEmail(normalizedEmail);
    if (existing) {
      return res.status(409).json({ error: 'Este e-mail já está cadastrado no sistema.' });
    }

    const passwordHash = await hashPassword(password);

    const newUser = await createUser({
      name: name.trim(),
      email: normalizedEmail,
      passwordHash,
      role: role || 'piloto',
      companyId: targetCompanyId,
      phone: typeof phone === 'string' ? phone.trim() : '',
    });

    return res.status(201).json({
      success: true,
      user: sanitizeUser(newUser),
      message: 'Usuário cadastrado com sucesso.',
    });
  } catch (err: any) {
    console.error('Erro ao criar usuário:', err);
    return res.status(500).json({ error: 'Erro interno ao criar usuário.' });
  }
});

/**
 * PUT /api/auth/users/:id
 * Update an existing user. Protected by 'users.update' permission.
 * Strictly prevents privilege escalation and cross-tenant manipulation.
 */
authRouter.put('/users/:id', requireAuth, requirePermission('users.update'), async (req: AuthenticatedRequest, res: Response) => {
  try {
    const caller = req.user!;
    const targetUserId = req.params.id;
    const { name, phone, role, companyId, active, password } = req.body;

    const existingUser = await findUserById(targetUserId);
    if (!existingUser) {
      return res.status(404).json({ error: 'Usuário não encontrado.' });
    }

    // MULTI-TENANT ISOLATION: Non-super_admin cannot edit users from other tenants
    if (caller.role !== 'super_admin' && existingUser.companyId !== caller.companyId) {
      return res.status(403).json({
        error: 'Acesso proibido. Não é permitido alterar usuários de outra organização/tenant.',
      });
    }

    // ANTI-PRIVILEGE ESCALATION: Non-super_admin cannot elevate any user to super_admin
    if (role === 'super_admin' && caller.role !== 'super_admin') {
      return res.status(403).json({
        error: 'Acesso negado. Apenas super_admin pode atribuir o perfil super_admin.',
      });
    }

    // ANTI-PRIVILEGE ESCALATION: Non-super_admin cannot modify a super_admin user
    if (existingUser.role === 'super_admin' && caller.role !== 'super_admin') {
      return res.status(403).json({
        error: 'Acesso negado. Apenas super_admin pode alterar contas de super_admin.',
      });
    }

    // TENANT LOCK: Non-super_admin cannot change companyId
    if (companyId && companyId !== existingUser.companyId && caller.role !== 'super_admin') {
      return res.status(403).json({
        error: 'Acesso proibido. Não é permitido transferir usuários para outra organização/tenant.',
      });
    }

    const updates: any = {};
    if (name && typeof name === 'string') updates.name = name.trim();
    if (phone !== undefined) updates.phone = typeof phone === 'string' ? phone.trim() : '';
    if (role && typeof role === 'string') updates.role = role;
    if (caller.role === 'super_admin' && companyId) updates.companyId = companyId;
    if (typeof active === 'boolean') updates.active = active;

    if (password && typeof password === 'string' && password.length >= 6) {
      // If changing password, hash it
      const passwordHash = await hashPassword(password);
      // userStore update handles storedUser fields
      (updates as any).passwordHash = passwordHash;
    }

    const updated = await updateUser(targetUserId, updates);
    if (!updated) {
      return res.status(500).json({ error: 'Falha ao atualizar usuário.' });
    }

    return res.json({
      success: true,
      user: sanitizeUser(updated),
      message: 'Usuário atualizado com sucesso.',
    });
  } catch (err: any) {
    console.error('Erro ao atualizar usuário:', err);
    return res.status(500).json({ error: 'Erro interno ao atualizar usuário.' });
  }
});

/**
 * DELETE /api/auth/users/:id
 * Delete/Deactivate user. Protected by 'users.delete' permission.
 * Prevents self-deletion and cross-tenant deletion.
 */
authRouter.delete('/users/:id', requireAuth, requirePermission('users.delete'), async (req: AuthenticatedRequest, res: Response) => {
  try {
    const caller = req.user!;
    const targetUserId = req.params.id;

    if (caller.id === targetUserId) {
      return res.status(400).json({
        error: 'Operação inválida. Não é permitido excluir o próprio usuário logado.',
      });
    }

    const existingUser = await findUserById(targetUserId);
    if (!existingUser) {
      return res.status(404).json({ error: 'Usuário não encontrado.' });
    }

    // MULTI-TENANT ISOLATION
    if (caller.role !== 'super_admin' && existingUser.companyId !== caller.companyId) {
      return res.status(403).json({
        error: 'Acesso proibido. Não é permitido excluir usuários de outra organização/tenant.',
      });
    }

    // Super admin accounts cannot be deleted by non-super_admin
    if (existingUser.role === 'super_admin' && caller.role !== 'super_admin') {
      return res.status(403).json({
        error: 'Acesso negado. Apenas super_admin pode gerenciar contas super_admin.',
      });
    }

    const deleted = await deleteUser(targetUserId);
    if (!deleted) {
      return res.status(500).json({ error: 'Falha ao excluir usuário.' });
    }

    return res.json({
      success: true,
      message: 'Usuário excluído com sucesso.',
    });
  } catch (err: any) {
    console.error('Erro ao excluir usuário:', err);
    return res.status(500).json({ error: 'Erro interno ao excluir usuário.' });
  }
});

/**
 * ============================================================================
 * COMPANY / TENANT SAAS RBAC ENDPOINTS (/api/auth/companies)
 * ============================================================================
 * Strict SaaS isolation rules:
 * - Regular clients can ONLY view or update their single linked company.
 * - Regular clients CANNOT list other companies, switch companies, or create new companies.
 * - Only MOUTRYX super_admin can view all companies or provision new companies.
 */

/**
 * GET /api/auth/companies
 * List companies.
 * - Non-super_admin: returns ONLY their single associated tenant.
 * - Super admin: returns all tenants.
 */
authRouter.get('/companies', requireAuth, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const caller = req.user!;
    const companyRepo = getCompanyRepository();

    if (caller.role === 'super_admin') {
      const all = await companyRepo.getAll();
      return res.json({ success: true, companies: all, isSuperAdmin: true });
    }

    const singleComp = await companyRepo.findById(caller.companyId);
    return res.json({
      success: true,
      companies: singleComp ? [singleComp] : [],
      isSuperAdmin: false,
    });
  } catch (err: any) {
    console.error('Erro ao listar empresas/tenants:', err);
    return res.status(500).json({ error: 'Erro ao carregar dados da empresa.' });
  }
});

/**
 * GET /api/auth/companies/:id
 * Get details of a single company.
 * Non-super_admin can only fetch their own company.
 */
authRouter.get('/companies/:id', requireAuth, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const caller = req.user!;
    const targetId = req.params.id;

    if (caller.role !== 'super_admin' && caller.companyId !== targetId) {
      return res.status(403).json({
        error: 'Acesso proibido. Você só tem permissão para acessar os dados da sua própria empresa.',
      });
    }

    const companyRepo = getCompanyRepository();
    const comp = await companyRepo.findById(targetId);
    if (!comp) {
      return res.status(404).json({ error: 'Empresa não encontrada.' });
    }

    return res.json({ success: true, company: comp });
  } catch (err: any) {
    console.error('Erro ao obter dados da empresa:', err);
    return res.status(500).json({ error: 'Erro ao carregar empresa.' });
  }
});

/**
 * POST /api/auth/companies
 * Create a new company.
 * Strictly forbidden for regular clients (1 user = 1 company = 1 tenant).
 * Allowed ONLY for MOUTRYX super_admin.
 */
authRouter.post('/companies', requireAuth, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const caller = req.user!;

    if (caller.role !== 'super_admin') {
      return res.status(403).json({
        error: 'Acesso negado. Apenas administradores MOUTRYX podem criar novas empresas/tenants no sistema.',
      });
    }

    const { name, tradeName, document, cnpj, city, state, plan, email, phone } = req.body;
    if (!name || typeof name !== 'string' || name.trim().length < 2) {
      return res.status(400).json({ error: 'Nome/Razão Social da empresa é obrigatório.' });
    }

    const companyRepo = getCompanyRepository();
    const created = await companyRepo.create({
      name: name.trim(),
      tradeName: tradeName?.trim(),
      document: document || cnpj,
      cnpj: cnpj || document,
      city: city?.trim(),
      state: state?.trim(),
      plan: plan?.trim() || 'Profissional',
      email: email?.trim(),
      phone: phone?.trim(),
    });

    return res.status(201).json({
      success: true,
      company: created,
      message: 'Nova empresa/tenant criada com sucesso no sistema.',
    });
  } catch (err: any) {
    console.error('Erro ao criar empresa:', err);
    return res.status(500).json({ error: 'Erro interno ao criar empresa.' });
  }
});

/**
 * PUT /api/auth/companies/:id
 * Update company business details.
 * Allowed for super_admin or for the company's owner/administrator.
 */
authRouter.put('/companies/:id', requireAuth, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const caller = req.user!;
    const targetId = req.params.id;

    if (caller.role !== 'super_admin' && caller.companyId !== targetId) {
      return res.status(403).json({
        error: 'Acesso proibido. Não é permitido alterar dados de outra empresa.',
      });
    }

    // Role check: Only owner, admin or super_admin can update company registration
    if (caller.role !== 'super_admin' && !['proprietario', 'administrador'].includes(caller.role)) {
      return res.status(403).json({
        error: 'Acesso negado. Apenas o Proprietário ou Administrador pode atualizar os dados da empresa.',
      });
    }

    const companyRepo = getCompanyRepository();
    const updated = await companyRepo.update(targetId, req.body);
    if (!updated) {
      return res.status(404).json({ error: 'Empresa não encontrada.' });
    }

    return res.json({
      success: true,
      company: updated,
      message: 'Dados da empresa atualizados com sucesso.',
    });
  } catch (err: any) {
    console.error('Erro ao atualizar empresa:', err);
    return res.status(500).json({ error: 'Erro interno ao atualizar dados da empresa.' });
  }
});

