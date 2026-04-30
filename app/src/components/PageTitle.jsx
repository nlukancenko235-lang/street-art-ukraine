export default function PageTitle({ title, subtitle }) {
  return (
    <div className="mb-12">
      <h1 className="font-bebas text-[48px] text-white leading-none tracking-wide relative inline-block pb-2">
        {title}
        <div className="absolute -bottom-1 left-0 w-full h-[3px] bg-accent-pink shadow-[0_0_10px_rgba(233,69,96,0.8)]"></div>
      </h1>
      {subtitle && (
        <p className="text-text-muted text-sm font-inter mt-4">{subtitle}</p>
      )}
    </div>
  );
}
