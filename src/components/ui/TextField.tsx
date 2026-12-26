import React from 'react';

interface TextFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

export function TextField({ label, id, className = '', ...props }: TextFieldProps) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-sm font-medium text-ink-secondary">
        {label}
      </label>
      <input
        id={id}
        className={`w-full rounded-lg border border-border bg-surface px-3.5 py-2.5 text-sm text-ink-primary placeholder:text-ink-muted focus:border-brand-accent focus:outline-none focus:ring-2 focus:ring-brand-accent-soft ${className}`}
        {...props}
      />
    </div>
  );
}
