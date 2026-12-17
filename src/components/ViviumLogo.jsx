export function ViviumLogo({ className = '' }) {
  return (
    <a href="#" className={`inline-flex items-center gap-2.5 select-none ${className}`} aria-label="Vivium Home">
      <img src="/images/vivium-mark.svg" alt="" width="36" height="36" className="shrink-0" />
      <div className="flex flex-col leading-none">
        <span className="text-[19px] font-medium tracking-[0.14em] text-[#43644a]">
          VIVIUM
        </span>
        <span className="mt-0.5 text-[6.5px] font-medium tracking-[0.22em] text-[#5c7861]">
          FROM THE LIFE TO THE LIFE
        </span>
      </div>
    </a>
  );
}
