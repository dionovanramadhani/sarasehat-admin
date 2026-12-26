interface BrandLogoProps {
  inverted?: boolean;
  subtitle?: string;
}

export function BrandLogo({ inverted = false, subtitle }: BrandLogoProps) {
  return (
    <div className="flex items-center gap-3">
      <div
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
          inverted ? 'bg-white/15 ring-1 ring-white/25' : 'bg-brand-primary-soft ring-1 ring-brand-primary/10'
        }`}
      >
        <svg viewBox="0 0 36 36" className="h-6 w-6" fill="none" aria-hidden="true">
          <circle cx="18" cy="10" r="5.5" fill={inverted ? '#6EE7D0' : '#3DAE95'} />
          <circle cx="18" cy="10" r="2.2" fill={inverted ? '#325FA0' : '#FFFFFF'} />
          <path
            d="M11 16.5C7.8 16.5 5.5 18.8 5.5 21.8C5.5 24.8 7.8 26.8 11 26.8C13.8 26.8 15.8 25.1 17.5 22.8C15.7 19.6 13.8 16.5 11 16.5Z"
            fill={inverted ? '#FFFFFF' : '#325FA0'}
          />
          <path
            d="M25 16.5C22.2 16.5 20.3 19.6 18.5 22.8C20.2 25.1 22.2 26.8 25 26.8C28.2 26.8 30.5 24.8 30.5 21.8C30.5 18.8 28.2 16.5 25 16.5Z"
            fill={inverted ? '#FFFFFF' : '#325FA0'}
          />
          <path
            d="M14.5 27.5C14.5 29.8 16.1 31.5 18 31.5C19.9 31.5 21.5 29.8 21.5 27.5V23.2H14.5V27.5Z"
            fill={inverted ? '#FFFFFF' : '#325FA0'}
          />
        </svg>
      </div>
      <div className="min-w-0">
        <p
          className={`truncate text-base font-bold leading-tight tracking-tight ${
            inverted ? 'text-white' : 'text-brand-primary'
          }`}
        >
          <span className={inverted ? 'text-[#7CEAD4]' : 'text-brand-accent'}>Apotek</span>{' '}
          Sarasehat
        </p>
        {subtitle ? (
          <p className={`truncate text-xs ${inverted ? 'text-white/75' : 'text-ink-muted'}`}>
            {subtitle}
          </p>
        ) : null}
      </div>
    </div>
  );
}
