import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
  children: React.ReactNode;
}

const Button: React.FC<ButtonProps> = ({ variant = 'primary', children, className = '', ...props }) => {
  const baseStyles = "px-6 py-3 rounded-full font-medium transition-all duration-300 ease-in-out transform hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-offset-2";
  
  const variants = {
    primary: "bg-ora-orange text-white hover:bg-ora-accent shadow-lg shadow-orange-900/10 focus:ring-ora-orange",
    secondary: "bg-ora-dark text-white hover:bg-black focus:ring-gray-800",
    outline: "border-2 border-ora-orange text-ora-orange hover:bg-ora-orange hover:text-white focus:ring-ora-orange"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;