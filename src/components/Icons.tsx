type IconProps = {
  className?: string;
};

const base = "h-6 w-6";

export function NoodlesIcon({ className = "" }: IconProps) {
  return (
    <svg className={`${base} ${className}`} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 13h16l-1.7 5.2A3 3 0 0 1 15.45 20h-6.9a3 3 0 0 1-2.85-1.8L4 13Z" stroke="currentColor" strokeWidth="1.5" />
      <path d="M7 10c1.4-1.4 1.4-3.1 0-4.5M11 10c1.4-1.4 1.4-3.1 0-4.5M15 10c1.4-1.4 1.4-3.1 0-4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M5 13c1.8 1.5 12.2 1.5 14 0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function LeafIcon({ className = "" }: IconProps) {
  return (
    <svg className={`${base} ${className}`} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M19.4 4.6c-6.1.2-11 2-13.5 6.1-1.8 3-.9 6.6 1.8 8.2 3.1 1.9 7.2.2 8.9-3.1 1.6-3 2.4-6.4 2.8-11.2Z" stroke="currentColor" strokeWidth="1.5" />
      <path d="M5.7 18.8c3.2-4.9 6.8-7.7 10.6-9.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function SparkIcon({ className = "" }: IconProps) {
  return (
    <svg className={`${base} ${className}`} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 3l1.8 5.1L19 10l-5.2 1.9L12 17l-1.8-5.1L5 10l5.2-1.9L12 3Z" stroke="currentColor" strokeWidth="1.5" />
      <path d="M18 15l.8 2.2L21 18l-2.2.8L18 21l-.8-2.2L15 18l2.2-.8L18 15Z" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export function PinIcon({ className = "" }: IconProps) {
  return (
    <svg className={`${base} ${className}`} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 21s6-5.4 6-11a6 6 0 1 0-12 0c0 5.6 6 11 6 11Z" stroke="currentColor" strokeWidth="1.5" />
      <path d="M12 12.2a2.2 2.2 0 1 0 0-4.4 2.2 2.2 0 0 0 0 4.4Z" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}
