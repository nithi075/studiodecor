import './Placeholder.css';

const palettes = [
  ['#3a3027', '#1a1612'],
  ['#2a2e35', '#15171b'],
  ['#322a2a', '#181414'],
  ['#2c2a30', '#131318'],
  ['#332d24', '#16130f'],
  ['#28302c', '#101513'],
];

function hashString(str) {
  let h = 0;
  for (let i = 0; i < str.length; i++) {
    h = (h << 5) - h + str.charCodeAt(i);
    h |= 0;
  }
  return Math.abs(h);
}

function Placeholder({ label = 'Image', width = 400, height = 300, type = 'image', className = '' }) {
  const idx = hashString(label) % palettes.length;
  const [c1, c2] = palettes[idx];
  const id = `ph-${hashString(label)}`;
  const ratio = (height / width) * 100;

  if (type === 'logo') {
    return (
      <div className={`placeholder placeholder--logo ${className}`} style={{ width, height }}>
        <svg viewBox="0 0 200 50" width={width} height={height} role="img" aria-label={label}>
          <text
            x="100"
            y="34"
            textAnchor="middle"
            fontFamily="Cormorant Garamond, Georgia, serif"
            fontSize="26"
            fontWeight="500"
            letterSpacing="0.15em"
            fill="currentColor"
          >
            {label.toUpperCase()}
          </text>
          <line x1="70" y1="42" x2="130" y2="42" stroke="var(--color-primary, #c8a96a)" strokeWidth="1" />
        </svg>
      </div>
    );
  }

  if (type === 'icon') {
    return (
      <div className={`placeholder placeholder--icon ${className}`} style={{ width, height }}>
        <svg viewBox="0 0 48 48" width={width} height={height} role="img" aria-label={label}>
          <rect x="4" y="4" width="40" height="40" rx="2" fill="none" stroke="var(--color-primary, #c8a96a)" strokeWidth="1" opacity="0.4" />
          <path
            d="M14 30 L20 22 L26 28 L34 18"
            stroke="var(--color-primary, #c8a96a)"
            strokeWidth="1.5"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="18" cy="14" r="2" fill="var(--color-primary, #c8a96a)" opacity="0.6" />
        </svg>
      </div>
    );
  }

  return (
    <div
      className={`placeholder ${className}`}
      style={{ paddingBottom: `${ratio}%` }}
      role="img"
      aria-label={label}
    >
      <svg
        className="placeholder__svg"
        viewBox="0 0 100 100"
        preserveAspectRatio="xMidYMid slice"
        width="100%"
        height="100%"
      >
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="0.8" y2="1">
            <stop offset="0%" stopColor={c1} />
            <stop offset="100%" stopColor={c2} />
          </linearGradient>
        </defs>
        <rect width="100" height="100" fill={`url(#${id})`} />
        <rect width="100" height="100" fill="var(--color-bg, #0d0d0d)" opacity="0.15" />
        <line x1="0" y1="35" x2="100" y2="35" stroke="#fff" strokeWidth="0.15" opacity="0.06" />
        <line x1="0" y1="65" x2="100" y2="65" stroke="#fff" strokeWidth="0.15" opacity="0.06" />
        <line x1="35" y1="0" x2="35" y2="100" stroke="#fff" strokeWidth="0.15" opacity="0.06" />
        <line x1="65" y1="0" x2="65" y2="100" stroke="#fff" strokeWidth="0.15" opacity="0.06" />
        <circle cx="78" cy="22" r="8" fill="var(--color-primary, #c8a96a)" opacity="0.08" />
        <text
          x="50"
          y="53"
          textAnchor="middle"
          fontFamily="Cormorant Garamond, Georgia, serif"
          fontSize="5"
          fontWeight="500"
          letterSpacing="0.1em"
          fill="#fff"
          opacity="0.25"
        >
          {label.length > 28 ? label.slice(0, 28).toUpperCase() : label.toUpperCase()}
        </text>
      </svg>
    </div>
  );
}

export default Placeholder;
