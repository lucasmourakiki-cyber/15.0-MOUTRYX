import React from 'react';
import moutryxXImg from '../../assets/images/moutryx_x_symbol.png';

interface MtxVectorLogoProps {
  className?: string;
  color?: string;
  height?: number | string;
  width?: number | string;
  variant?: 'full' | 'symbol' | 'horizontal';
}

export const MtxVectorLogo: React.FC<MtxVectorLogoProps> = ({
  className = '',
  height = '100%',
  width = 'auto',
}) => {
  return (
    <img
      src={moutryxXImg}
      alt="MOUTRYX"
      className={`object-contain ${className}`}
      style={{ height, width }}
      referrerPolicy="no-referrer"
    />
  );
};

