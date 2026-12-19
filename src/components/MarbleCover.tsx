interface MarbleCoverProps {
  label: string;
  subtitle?: string;
  eyebrow?: string;
  aspect?: 'doc' | 'card';
  className?: string;
}

/**
 * Pure white background document cover with black marble-style typography
 * and subtle ambient glow. Stays crisp pure white in both light and dark mode.
 */
export function MarbleCover({
  label,
  subtitle,
  eyebrow,
  aspect = 'card',
  className = '',
}: MarbleCoverProps) {
  const isDoc = aspect === 'doc';

  return (
    <div
      className={`doc-cover-surface relative flex flex-col items-center justify-center overflow-hidden rounded-xl border border-slate-200/90 select-none ${
        isDoc ? 'aspect-[3/4] p-7' : 'aspect-[16/10] p-5'
      } ${className}`}
    >
      <div className="pointer-events-none absolute inset-2.5 rounded-lg border border-slate-900/[0.06]" />

      <span className="pointer-events-none absolute top-4 left-4 h-2.5 w-2.5 border-t border-l border-slate-900/20" />
      <span className="pointer-events-none absolute top-4 right-4 h-2.5 w-2.5 border-t border-r border-slate-900/20" />
      <span className="pointer-events-none absolute bottom-4 left-4 h-2.5 w-2.5 border-b border-l border-slate-900/20" />
      <span className="pointer-events-none absolute bottom-4 right-4 h-2.5 w-2.5 border-b border-r border-slate-900/20" />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-24 w-48 rounded-full bg-slate-900/[0.06] blur-2xl"
      />

      {eyebrow && (
        <span className="relative mb-2 font-mono text-[10px] font-medium tracking-[0.24em] text-slate-400 uppercase">
          {eyebrow}
        </span>
      )}

      <span
        className={`marble-text relative text-center font-display font-extrabold tracking-[0.12em] uppercase leading-none ${
          isDoc
            ? 'text-3xl sm:text-4xl'
            : label.length > 9
            ? 'text-lg sm:text-xl'
            : 'text-2xl sm:text-[1.6rem]'
        }`}
      >
        {label}
      </span>

      {subtitle && (
        <span className="relative mt-3 max-w-[85%] truncate text-center text-[11px] font-medium tracking-[0.08em] text-slate-500 uppercase">
          {subtitle}
        </span>
      )}

      {isDoc && (
        <div className="relative mt-5 h-px w-12 bg-gradient-to-r from-transparent via-slate-400/70 to-transparent" />
      )}
    </div>
  );
}
