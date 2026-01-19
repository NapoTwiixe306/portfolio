'use client';

export function BackgroundPattern() {
  return (
    <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
      {/* Dot grid pattern */}
      <div 
        className="absolute inset-0 opacity-[0.4] dark:opacity-[0.25]"
        style={{
          backgroundImage: 'radial-gradient(circle, currentColor 1.5px, transparent 1.5px)',
          backgroundSize: '40px 40px',
          backgroundPosition: '0 0',
          maskImage: 'radial-gradient(ellipse 80% 80% at center, rgba(0,0,0,0.7), transparent 70%)',
          WebkitMaskImage: 'radial-gradient(ellipse 80% 80% at center, rgba(0,0,0,0.7), transparent 70%)',
          color: 'var(--muted)',
        }}
      />
      {/* Gradient overlay for depth and edge fade */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-surface/30" />
      <div 
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(circle at center, transparent, var(--bg) 70%)',
          opacity: 0.4,
        }}
      />
      {/* Animated floating blobs */}
      <div className="absolute inset-0 animate-[drift_20s_ease-in-out_infinite_alternate]">
        <div className="absolute left-[10%] top-[20%] h-64 w-64 rounded-full bg-[var(--accent)]/5 blur-3xl dark:bg-[var(--accent)]/8" />
        <div className="absolute right-[15%] top-[60%] h-80 w-80 rounded-full bg-[var(--accent-2)]/5 blur-3xl dark:bg-[var(--accent-2)]/8" />
      </div>
    </div>
  );
}
