export function ViviumLogo({ className = '' }) {
  return (
    <a href="#" className={`inline-flex items-center select-none ${className}`} aria-label="Vivium Home">
      <img src="/images/vivium-logo.png" alt="" width="144" height="48" className="shrink-0" />
    </a>
  );
}
