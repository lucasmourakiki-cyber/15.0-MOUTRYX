import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { MoutryxLogo } from '../common/MoutryxLogo';
import {
  Lock,
  Mail,
  User,
  Phone,
  ShieldCheck,
  ArrowRight,
  Eye,
  EyeOff,
  Sparkles,
  Building2,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { UserRole } from '../../types';

export const LoginView: React.FC = () => {
  const { login, register, error, clearError } = useAuth();

  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);

  // Login form state
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  // Register form state
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regRole, setRegRole] = useState<UserRole>('proprietario');
  const [regCompanyName, setRegCompanyName] = useState('');
  const [regCnpj, setRegCnpj] = useState('');
  const [regCity, setRegCity] = useState('');
  const [regState, setRegState] = useState('MT');

  // Quick Demo Accounts
  const demoAccounts = [
    {
      label: 'Super Admin MOUTRYX',
      role: 'Master Admin',
      email: 'superadmin@moutryx.com',
      password: 'senha123',
      company: 'Multi-Tenant Master',
      badge: 'bg-purple-900/80 text-purple-300 border-purple-700',
    },
    {
      label: 'Lucas Moura',
      role: 'Proprietário',
      email: 'lucas@moutryx.com',
      password: 'senha123',
      company: 'AeroAgro Drones (comp-1)',
      badge: 'bg-emerald-900/80 text-emerald-300 border-emerald-700',
    },
    {
      label: 'Mariana Costa',
      role: 'Administradora',
      email: 'admin@moutryx.com',
      password: 'admin123',
      company: 'AeroAgro Drones (comp-1)',
      badge: 'bg-blue-900/80 text-blue-300 border-blue-700',
    },
    {
      label: 'Rodrigo Toledo',
      role: 'Gestor Operacional',
      email: 'gestor@moutryx.com',
      password: 'gestor123',
      company: 'AeroAgro Drones (comp-1)',
      badge: 'bg-cyan-900/80 text-cyan-300 border-cyan-700',
    },
    {
      label: 'João Pedro',
      role: 'Piloto / Campo',
      email: 'piloto@moutryx.com',
      password: 'piloto123',
      company: 'AeroAgro Drones (comp-1)',
      badge: 'bg-amber-900/80 text-amber-300 border-amber-700',
    },
    {
      label: 'Diretor AgroFly',
      role: 'Proprietário Tenant B',
      email: 'agrofly@moutryx.com',
      password: 'senha123',
      company: 'AgroFly Drones (comp-2)',
      badge: 'bg-teal-900/80 text-teal-300 border-teal-700',
    },
  ];

  const handleQuickLogin = async (acc: typeof demoAccounts[0]) => {
    setLoginEmail(acc.email);
    setLoginPassword(acc.password);
    setLocalError(null);
    clearError();
    setIsSubmitting(true);
    await login(acc.email, acc.password);
    setIsSubmitting(false);
  };

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLocalError(null);
    clearError();

    if (!loginEmail || !loginPassword) {
      setLocalError('Preencha seu e-mail e senha.');
      return;
    }

    setIsSubmitting(true);
    const result = await login(loginEmail, loginPassword);
    setIsSubmitting(false);
    if (!result.success) {
      setLocalError(result.error || 'Credenciais inválidas.');
    }
  };

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLocalError(null);
    clearError();

    if (!regName.trim()) {
      setLocalError('Informe seu nome completo.');
      return;
    }
    if (!regEmail.trim() || !regEmail.includes('@')) {
      setLocalError('Informe um e-mail válido.');
      return;
    }
    if (regPassword.length < 6) {
      setLocalError('A senha deve ter no mínimo 6 caracteres.');
      return;
    }
    if (!regCompanyName.trim()) {
      setLocalError('Informe o nome da sua empresa / operação.');
      return;
    }

    setIsSubmitting(true);
    const result = await register({
      name: regName,
      email: regEmail,
      password: regPassword,
      role: regRole,
      companyName: regCompanyName.trim(),
      tradeName: regCompanyName.trim(),
      cnpj: regCnpj.trim() || undefined,
      city: regCity.trim() || 'Sorriso',
      state: regState.trim() || 'MT',
      phone: regPhone,
    });
    setIsSubmitting(false);
    if (!result.success) {
      setLocalError(result.error || 'Erro ao realizar cadastro.');
    }
  };

  const currentDisplayError = localError || error;

  return (
    <div className="min-h-screen w-full bg-[#F7F8F7] flex flex-col justify-center items-center p-4 sm:p-6 text-[#111827]">
      {/* Background Subtle Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(#05521F_1px,transparent_1px)] [background-size:24px_24px] opacity-5 pointer-events-none" />

      <div className="relative w-full max-w-md z-10">
        {/* Header Branding */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-3">
            <MoutryxLogo variant="stacked" size="lg" />
          </div>
          <p className="text-xs text-[#667085] font-semibold tracking-wide uppercase">
            SISTEMA OPERACIONAL AEROAGRÍCOLA & GESTÃO DE DRONES
          </p>
        </div>

        {/* Auth Card */}
        <div className="bg-white border border-[#E2E6E3] rounded-2xl p-6 sm:p-8 shadow-sm">
          {/* Tab Switcher */}
          <div className="flex rounded-xl bg-[#F7F8F7] p-1 mb-6 border border-[#E2E6E3]">
            <button
              id="tab-login"
              type="button"
              onClick={() => {
                setMode('login');
                setLocalError(null);
                clearError();
              }}
              className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                mode === 'login'
                  ? 'bg-[#05521F] text-white shadow-2xs'
                  : 'text-[#667085] hover:text-[#111827]'
              }`}
            >
              Acessar Sistema
            </button>
            <button
              id="tab-register"
              type="button"
              onClick={() => {
                setMode('register');
                setLocalError(null);
                clearError();
              }}
              className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                mode === 'register'
                  ? 'bg-[#05521F] text-white shadow-2xs'
                  : 'text-[#667085] hover:text-[#111827]'
              }`}
            >
              Novo Cadastro
            </button>
          </div>

          {/* Error Banner */}
          {currentDisplayError && (
            <div className="mb-5 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-700 animate-fadeIn">
              <AlertCircle className="h-4 w-4 text-[#DC2626] shrink-0 mt-0.5" />
              <span>{currentDisplayError}</span>
            </div>
          )}

          {/* Login Form */}
          {mode === 'login' ? (
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#111827] mb-1.5" htmlFor="login-email">
                  E-mail Profissional
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[#667085]">
                    <Mail className="h-4 w-4" />
                  </div>
                  <input
                    id="login-email"
                    type="email"
                    required
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    placeholder="seu.email@empresa.com.br"
                    className="w-full pl-9 pr-3 py-2.5 bg-[#F7F8F7] border border-[#E2E6E3] rounded-xl text-xs text-[#111827] placeholder-[#667085] focus:outline-none focus:border-[#05521F] focus:bg-white transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#111827] mb-1.5" htmlFor="login-password">
                  Senha
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[#667085]">
                    <Lock className="h-4 w-4" />
                  </div>
                  <input
                    id="login-password"
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-9 pr-10 py-2.5 bg-[#F7F8F7] border border-[#E2E6E3] rounded-xl text-xs text-[#111827] placeholder-[#667085] focus:outline-none focus:border-[#05521F] focus:bg-white transition-colors"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-[#667085] hover:text-[#111827] cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <button
                id="btn-login-submit"
                type="submit"
                disabled={isSubmitting}
                className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#05521F] hover:bg-[#2E7D32] text-white font-bold text-xs tracking-wide shadow-2xs transition-colors cursor-pointer disabled:opacity-50"
              >
                {isSubmitting ? (
                  <>
                    <div className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>Autenticando...</span>
                  </>
                ) : (
                  <>
                    <span>Entrar no MOUTRYX</span>
                    <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </button>
            </form>
          ) : (
            /* Register Form */
            <form onSubmit={handleRegisterSubmit} className="space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-[#111827] mb-1" htmlFor="reg-name">
                  Nome Completo
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[#667085]">
                    <User className="h-4 w-4" />
                  </div>
                  <input
                    id="reg-name"
                    type="text"
                    required
                    value={regName}
                    onChange={(e) => setRegName(e.target.value)}
                    placeholder="Ex: João da Silva"
                    className="w-full pl-9 pr-3 py-2 bg-[#F7F8F7] border border-[#E2E6E3] rounded-xl text-xs text-[#111827] placeholder-[#667085] focus:outline-none focus:border-[#05521F] focus:bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#111827] mb-1" htmlFor="reg-email">
                  E-mail
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[#667085]">
                    <Mail className="h-4 w-4" />
                  </div>
                  <input
                    id="reg-email"
                    type="email"
                    required
                    value={regEmail}
                    onChange={(e) => setRegEmail(e.target.value)}
                    placeholder="seu.email@empresa.com"
                    className="w-full pl-9 pr-3 py-2 bg-[#F7F8F7] border border-[#E2E6E3] rounded-xl text-xs text-[#111827] placeholder-[#667085] focus:outline-none focus:border-[#05521F] focus:bg-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#111827] mb-1" htmlFor="reg-password">
                    Senha (mín. 6)
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[#667085]">
                      <Lock className="h-3.5 w-3.5" />
                    </div>
                    <input
                      id="reg-password"
                      type={showPassword ? 'text' : 'password'}
                      required
                      value={regPassword}
                      onChange={(e) => setRegPassword(e.target.value)}
                      placeholder="••••••"
                      className="w-full pl-8 pr-2 py-2 bg-[#F7F8F7] border border-[#E2E6E3] rounded-xl text-xs text-[#111827] placeholder-[#667085] focus:outline-none focus:border-[#05521F] focus:bg-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#111827] mb-1" htmlFor="reg-phone">
                    WhatsApp / Fone
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[#667085]">
                      <Phone className="h-3.5 w-3.5" />
                    </div>
                    <input
                      id="reg-phone"
                      type="text"
                      value={regPhone}
                      onChange={(e) => setRegPhone(e.target.value)}
                      placeholder="(66) 99999-9999"
                      className="w-full pl-8 pr-2 py-2 bg-[#F7F8F7] border border-[#E2E6E3] rounded-xl text-xs text-[#111827] placeholder-[#667085] focus:outline-none focus:border-[#05521F] focus:bg-white"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#111827] mb-1" htmlFor="reg-company-name">
                  Nome da Empresa / Operação Agrícola (Tenant)
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[#667085]">
                    <Building2 className="h-4 w-4" />
                  </div>
                  <input
                    id="reg-company-name"
                    type="text"
                    required
                    value={regCompanyName}
                    onChange={(e) => setRegCompanyName(e.target.value)}
                    placeholder="Ex: AgroVoo Pulverização Agrícola"
                    className="w-full pl-9 pr-3 py-2 bg-[#F7F8F7] border border-[#E2E6E3] rounded-xl text-xs text-[#111827] placeholder-[#667085] focus:outline-none focus:border-[#05521F] focus:bg-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#111827] mb-1" htmlFor="reg-city">
                    Cidade / UF
                  </label>
                  <div className="flex gap-1.5">
                    <input
                      id="reg-city"
                      type="text"
                      value={regCity}
                      onChange={(e) => setRegCity(e.target.value)}
                      placeholder="Sorriso"
                      className="flex-1 px-2.5 py-2 bg-[#F7F8F7] border border-[#E2E6E3] rounded-xl text-xs text-[#111827] placeholder-[#667085] focus:outline-none focus:border-[#05521F] focus:bg-white"
                    />
                    <input
                      id="reg-state"
                      type="text"
                      maxLength={2}
                      value={regState}
                      onChange={(e) => setRegState(e.target.value.toUpperCase())}
                      placeholder="MT"
                      className="w-12 px-2 py-2 bg-[#F7F8F7] border border-[#E2E6E3] rounded-xl text-xs text-[#111827] uppercase text-center focus:outline-none focus:border-[#05521F] focus:bg-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#111827] mb-1" htmlFor="reg-role">
                    Função Principal
                  </label>
                  <select
                    id="reg-role"
                    value={regRole}
                    onChange={(e) => setRegRole(e.target.value as UserRole)}
                    className="w-full py-2 px-2.5 bg-[#F7F8F7] border border-[#E2E6E3] rounded-xl text-xs text-[#111827] focus:outline-none focus:border-[#05521F]"
                  >
                    <option value="proprietario">Proprietário</option>
                    <option value="administrador">Administrador</option>
                    <option value="gestor_operacional">Gestor Operacional</option>
                    <option value="piloto">Piloto de Drone</option>
                    <option value="financeiro">Financeiro</option>
                  </select>
                </div>
              </div>

              {/* SaaS Isolated Tenant Guarantee */}
              <div className="rounded-xl bg-[#E7F3EA] p-2.5 border border-[#05521F]/20 text-[11px] text-[#05521F] flex items-start gap-2">
                <ShieldCheck className="h-4 w-4 text-[#05521F] shrink-0 mt-0.5" />
                <span className="leading-tight text-[10.5px]">
                  <strong className="text-[#111827] font-bold">1 Assinatura = 1 Empresa Exclusiva.</strong> Seu cadastro provisiona um ambiente SaaS isolado e protegido com seus próprios drones, clientes e finanças.
                </span>
              </div>

              <button
                id="btn-register-submit"
                type="submit"
                disabled={isSubmitting}
                className="w-full mt-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#05521F] hover:bg-[#2E7D32] text-white font-bold text-xs tracking-wide shadow-2xs transition-colors cursor-pointer disabled:opacity-50"
              >
                {isSubmitting ? (
                  <>
                    <div className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>Provisionando Ambiente...</span>
                  </>
                ) : (
                  <>
                    <span>Criar Conta e Acessar Tenant</span>
                    <CheckCircle2 className="h-4 w-4" />
                  </>
                )}
              </button>
            </form>
          )}

          {/* Fast Demo Accounts Quick Fill */}
          <div className="mt-6 pt-5 border-t border-[#E2E6E3]">
            <div className="flex items-center justify-between mb-2.5">
              <span className="text-[11px] font-bold text-[#667085] uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5 text-[#05521F]" />
                Acesso Rápido de Demonstração
              </span>
              <span className="text-[10px] text-[#667085]">1-clique para entrar</span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {demoAccounts.map((acc, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleQuickLogin(acc)}
                  disabled={isSubmitting}
                  className="flex flex-col items-start p-2.5 rounded-xl bg-[#F7F8F7] hover:bg-[#E7F3EA] hover:border-[#05521F]/30 border border-[#E2E6E3] transition-colors text-left cursor-pointer group disabled:opacity-50"
                >
                  <div className="flex items-center justify-between w-full">
                    <span className="text-xs font-bold text-[#111827] group-hover:text-[#05521F] truncate">
                      {acc.label}
                    </span>
                    <span className={`text-[9px] px-1.5 py-0.2 rounded border font-semibold ${acc.badge}`}>
                      {acc.role.split(' ')[0]}
                    </span>
                  </div>
                  <span className="text-[10px] text-[#667085] truncate mt-0.5">{acc.email}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Security Note */}
        <div className="mt-6 text-center text-[11px] text-[#667085] flex items-center justify-center gap-1.5 font-medium">
          <ShieldCheck className="h-3.5 w-3.5 text-[#05521F]" />
          <span>Autenticação criptografada com scrypt e sessões seguras HMAC-SHA256</span>
        </div>
      </div>
    </div>
  );
};
