import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

const Input: React.FC<InputProps> = ({ label, name, type = 'text', value, onChange, ...rest }) => {
  return (
    <div>
      <label htmlFor={name} className="block text-sm font-medium text-brand-text/80 mb-1">
        {label}
      </label>
      <input
        type={type}
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        className="w-full px-3 py-2 bg-gray-50/50 border border-gray-300/50 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-brand-primary/50 focus:border-transparent"
        {...rest}
      />
    </div>
  );
};

export default Input;