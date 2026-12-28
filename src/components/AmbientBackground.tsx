const SPARKLES = [
  { top: '12%', left: '14%', size: 3, delay: '0s', color: '#FDE7F3' },
  { top: '24%', left: '78%', size: 4, delay: '1.1s', color: '#F472B6' },
  { top: '38%', left: '46%', size: 2.5, delay: '2.2s', color: '#67E8F9' },
  { top: '52%', left: '88%', size: 3, delay: '0.6s', color: '#C084FC' },
  { top: '64%', left: '11%', size: 3.5, delay: '1.8s', color: '#67E8F9' },
  { top: '76%', left: '64%', size: 2.5, delay: '3.0s', color: '#F472B6' },
  { top: '86%', left: '28%', size: 3, delay: '0.9s', color: '#FDE7F3' },
  { top: '18%', left: '54%', size: 2.5, delay: '2.6s', color: '#C084FC' },
]

export function AmbientBackground() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#09070F]"
      aria-hidden="true"
    >
      {/* Top-left rose-quartz aurora bloom */}
      <div
        className="animate-mesh-slow absolute -left-[16%] -top-[18%] h-[62vw] w-[62vw] max-h-[820px] max-w-[820px] rounded-full opacity-28 blur-[135px]"
        style={{
          background:
            'radial-gradient(circle at center, rgba(244, 114, 182, 0.56) 0%, rgba(192, 132, 252, 0.28) 46%, transparent 74%)',
        }}
      />

      {/* Right electric orchid-lavender bloom */}
      <div
        className="animate-mesh-reverse absolute -right-[14%] top-[10%] h-[58vw] w-[58vw] max-h-[780px] max-w-[780px] rounded-full opacity-28 blur-[140px]"
        style={{
          background:
            'radial-gradient(circle at center, rgba(192, 132, 252, 0.58) 0%, rgba(103, 232, 249, 0.22) 50%, transparent 74%)',
        }}
      />

      {/* Lower pearl-cyan & rose horizon glow */}
      <div
        className="animate-mesh-slow absolute bottom-[-22%] left-[18%] h-[50vw] w-[70vw] max-h-[680px] max-w-[960px] rounded-full opacity-22 blur-[150px]"
        style={{
          background:
            'radial-gradient(circle at center, rgba(103, 232, 249, 0.36) 0%, rgba(244, 114, 182, 0.26) 48%, transparent 74%)',
        }}
      />

      {/* Delicate floating aurora stardust */}
      {SPARKLES.map((s, idx) => (
        <span
          key={idx}
          className="animate-twinkle absolute rounded-full"
          style={{
            top: s.top,
            left: s.left,
            width: `${s.size}px`,
            height: `${s.size}px`,
            backgroundColor: s.color,
            boxShadow: `0 0 ${s.size * 4}px ${s.color}`,
            animationDelay: s.delay,
          }}
        />
      ))}

      {/* Subtle architectural grid */}
      <div className="spatial-grid absolute inset-0 opacity-50" />

      {/* Silky film grain */}
      <div
        className="absolute inset-0 opacity-[0.03] mix-blend-screen"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 240 240' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.88' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E")`,
        }}
      />
    </div>
  )
}
