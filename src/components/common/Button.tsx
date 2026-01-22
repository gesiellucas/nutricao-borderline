import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'soft';
  className?: string;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  className = "",
  ...props
}) => {
  const baseStyle = "px-8 py-4 rounded-full font-medium transition-all duration-300 flex items-center justify-center gap-2 transform hover:scale-105 active:scale-95 shadow-lg shadow-black/5";
  const variants = {
    primary: "bg-teal-600 text-white hover:bg-teal-700 hover:shadow-teal-200",
    secondary: "bg-white text-teal-900 hover:bg-teal-50 border border-teal-100",
    soft: "bg-orange-100 text-orange-900 hover:bg-orange-200",
  };

  return (
    <button className={`${baseStyle} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
};
