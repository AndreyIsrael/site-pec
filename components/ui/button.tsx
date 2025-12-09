import React from 'react';

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  variant?: 'outline' | 'solid';
}

export const Button: React.FC<ButtonProps> = ({ children, onClick, className, variant = 'solid' }) => {
  const baseStyles = 'px-4 py-2 rounded';
  const variantStyles = variant === 'outline' ? 'border border-gray-300' : 'bg-blue-500 text-white';

  return (
    <button onClick={onClick} className={`${baseStyles} ${variantStyles} ${className || ''}`}>
      {children}
    </button>
  );
};

export default Button;