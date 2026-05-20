// Photo-realistic t-shirt SVG inspired by product shots:
// - natural shoulder slope, curved sleeves, gently tapered body, curved hem
// - layered fabric shading (highlights, mid-shadow, deep shadow, drape folds)
// - logo placed small on the upper-left chest (wearer's left) like a brand mark
// - large center design optional (configurable via `placement` prop)
//
// Props:
//   color        — base hex
//   design       — React element (200x200 viewBox) to print on the shirt
//   designColor  — overlay ink color
//   view         — front | back | side | folded
//   placement    — "chest-small" (default) | "center-large"

function Tshirt({
  color = "#ecdfc7",
  design = null,
  designColor = "#1a1a1a",
  view = "front",
  placement = "chest-small",
}) {
  const id = useStableId();
  const darker  = shade(color, -0.10);
  const dark2   = shade(color, -0.22);
  const dark3   = shade(color, -0.36);
  const dark4   = shade(color, -0.50);
  const lighter = shade(color, 0.08);
  const light2  = shade(color, 0.18);
  const seam    = shade(color, -0.28);

  if (view === "back")   return <BackShirt   {...{ color, darker, dark2, dark3, lighter, light2, seam, id }} />;
  if (view === "side")   return <SideShirt   {...{ color, darker, dark2, dark3, lighter, light2, seam, id }} />;
  if (view === "folded") return <FoldedShirt {...{ color, darker, dark2, dark3, lighter, light2, seam, id }} />;

  // ---- FRONT (default, photo-real) ----
  return (
    <svg viewBox="0 0 600 600" className="tshirt" xmlns="http://www.w3.org/2000/svg">
      <defs>
        {/* ── BODY GRADIENTS ───────────────────────────────────────────── */}
        {/* Base body: overall light direction is top-center, slight left bias */}
        <radialGradient id={`g-body-${id}`} cx="46%" cy="28%" r="78%">
          <stop offset="0%"   stopColor={light2}  />
          <stop offset="35%"  stopColor={lighter} />
          <stop offset="72%"  stopColor={color}   />
          <stop offset="100%" stopColor={darker}  />
        </radialGradient>
        {/* Side darkening (vignette around the outline) */}
        <radialGradient id={`g-vignette-${id}`} cx="50%" cy="50%" r="65%">
          <stop offset="60%" stopColor={dark2} stopOpacity="0" />
          <stop offset="100%" stopColor={dark3} stopOpacity="0.55" />
        </radialGradient>
        {/* Left torso shadow */}
        <linearGradient id={`g-shL-${id}`} x1="0" x2="1">
          <stop offset="0%"  stopColor={dark3} stopOpacity="0.45" />
          <stop offset="22%" stopColor={dark2} stopOpacity="0.12" />
          <stop offset="55%" stopColor={dark2} stopOpacity="0" />
        </linearGradient>
        {/* Right torso shadow */}
        <linearGradient id={`g-shR-${id}`} x1="1" x2="0">
          <stop offset="0%"  stopColor={dark3} stopOpacity="0.45" />
          <stop offset="22%" stopColor={dark2} stopOpacity="0.12" />
          <stop offset="55%" stopColor={dark2} stopOpacity="0" />
        </linearGradient>
        {/* Central drape: subtle drop below neckline and at hem */}
        <linearGradient id={`g-center-${id}`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%"  stopColor={dark2} stopOpacity="0.16" />
          <stop offset="22%" stopColor={dark2} stopOpacity="0" />
          <stop offset="70%" stopColor={dark2} stopOpacity="0" />
          <stop offset="100%" stopColor={dark3} stopOpacity="0.28" />
        </linearGradient>
        {/* Top highlight on shoulders */}
        <linearGradient id={`g-top-${id}`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%"  stopColor={light2} stopOpacity="0.7" />
          <stop offset="40%" stopColor={lighter} stopOpacity="0.18" />
          <stop offset="100%" stopColor={lighter} stopOpacity="0" />
        </linearGradient>
        {/* Soft chest highlight (broad oval) */}
        <radialGradient id={`g-chest-${id}`} cx="50%" cy="38%" r="22%">
          <stop offset="0%"  stopColor={light2} stopOpacity="0.40" />
          <stop offset="100%" stopColor={light2} stopOpacity="0" />
        </radialGradient>
        {/* Sleeve cap highlights */}
        <radialGradient id={`g-slvL-${id}`} cx="22%" cy="40%" r="14%">
          <stop offset="0%"  stopColor={light2} stopOpacity="0.55" />
          <stop offset="100%" stopColor={light2} stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`g-slvR-${id}`} cx="78%" cy="40%" r="14%">
          <stop offset="0%"  stopColor={light2} stopOpacity="0.55" />
          <stop offset="100%" stopColor={light2} stopOpacity="0" />
        </radialGradient>
        {/* Underarm deep shadows */}
        <radialGradient id={`g-armL-${id}`} cx="32%" cy="48%" r="11%">
          <stop offset="0%"  stopColor={dark4} stopOpacity="0.55" />
          <stop offset="100%" stopColor={dark4} stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`g-armR-${id}`} cx="68%" cy="48%" r="11%">
          <stop offset="0%"  stopColor={dark4} stopOpacity="0.55" />
          <stop offset="100%" stopColor={dark4} stopOpacity="0" />
        </radialGradient>
        {/* Waist-side drape folds */}
        <radialGradient id={`g-foldL-${id}`} cx="35%" cy="68%" r="22%">
          <stop offset="0%"  stopColor={dark2} stopOpacity="0.22" />
          <stop offset="100%" stopColor={dark2} stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`g-foldR-${id}`} cx="64%" cy="64%" r="20%">
          <stop offset="0%"  stopColor={dark2} stopOpacity="0.18" />
          <stop offset="100%" stopColor={dark2} stopOpacity="0" />
        </radialGradient>
        {/* Hem shadow */}
        <radialGradient id={`g-hem-${id}`} cx="50%" cy="92%" r="32%">
          <stop offset="0%"  stopColor={dark3} stopOpacity="0.35" />
          <stop offset="100%" stopColor={dark3} stopOpacity="0" />
        </radialGradient>
        {/* Fabric microtexture */}
        <pattern id={`p-tex-${id}`} x="0" y="0" width="2.5" height="2.5" patternUnits="userSpaceOnUse">
          <rect width="2.5" height="2.5" fill="transparent" />
          <circle cx="0.5" cy="0.5" r="0.22" fill={dark4} fillOpacity="0.07" />
          <circle cx="1.7" cy="1.7" r="0.22" fill={light2} fillOpacity="0.09" />
        </pattern>

        <clipPath id={`c-body-${id}`}>
          <path d={BODY_PATH} />
        </clipPath>

        {/* Ground/cast shadow */}
        <filter id={`f-shadow-${id}`} x="-15%" y="-10%" width="130%" height="135%">
          <feGaussianBlur in="SourceAlpha" stdDeviation="8" />
          <feOffset dx="0" dy="18" result="off" />
          <feComponentTransfer><feFuncA type="linear" slope="0.30" /></feComponentTransfer>
          <feMerge><feMergeNode /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>

      {/* Body silhouette + projected shadow */}
      <g filter={`url(#f-shadow-${id})`}>
        <path d={BODY_PATH} fill={`url(#g-body-${id})`} />
      </g>

      {/* All shading layers clipped to the body */}
      <g clipPath={`url(#c-body-${id})`}>
        <rect width="600" height="600" fill={`url(#g-vignette-${id})`} />
        <rect width="600" height="600" fill={`url(#g-shL-${id})`} />
        <rect width="600" height="600" fill={`url(#g-shR-${id})`} />
        <rect width="600" height="600" fill={`url(#g-center-${id})`} />
        <rect width="600" height="600" fill={`url(#g-top-${id})`} />
        <rect width="600" height="600" fill={`url(#g-chest-${id})`} />
        <rect width="600" height="600" fill={`url(#g-slvL-${id})`} />
        <rect width="600" height="600" fill={`url(#g-slvR-${id})`} />
        <rect width="600" height="600" fill={`url(#g-armL-${id})`} />
        <rect width="600" height="600" fill={`url(#g-armR-${id})`} />
        <rect width="600" height="600" fill={`url(#g-foldL-${id})`} />
        <rect width="600" height="600" fill={`url(#g-foldR-${id})`} />
        <rect width="600" height="600" fill={`url(#g-hem-${id})`} />
        <rect width="600" height="600" fill={`url(#p-tex-${id})`} opacity="0.55" />

        {/* drape folds — soft curved highlights & shadows */}
        <Folds darker={dark2} lighter={light2} dark3={dark3} />

        {/* sleeve cuff edges (subtle) */}
        <path d="M 142 232 Q 150 246 168 256" fill="none" stroke={seam} strokeWidth="1.1" opacity="0.55" />
        <path d="M 458 232 Q 450 246 432 256" fill="none" stroke={seam} strokeWidth="1.1" opacity="0.55" />
        {/* hem stitching */}
        <path d="M 200 500 Q 300 514 400 500" fill="none" stroke={dark3} strokeWidth="0.8" strokeDasharray="3 3" opacity="0.45" />

        {/* ── DESIGN OVERLAY ─────────────────────────────────────────── */}
        {design && placement === "chest-small" && (
          <g
            transform="translate(238 240) rotate(-2)"
            color={designColor}
            opacity="0.95"
          >
            <g transform="scale(0.32)">
              <DesignSlot>{design}</DesignSlot>
            </g>
          </g>
        )}
        {design && placement === "center-large" && (
          <g
            transform="translate(192 232)"
            color={designColor}
            opacity="0.97"
          >
            <g transform="scale(1.08)">
              <DesignSlot>{design}</DesignSlot>
            </g>
          </g>
        )}
      </g>

      {/* Collar — on top of body */}
      <Collar darker={darker} dark2={dark2} dark3={dark3} dark4={dark4} lighter={lighter} light2={light2} seam={seam} color={color} idn={id} />
    </svg>
  );
}

// 200x200 design wrapper that sits at 0..200 in local coords
function DesignSlot({ children }) {
  return (
    <svg width="200" height="200" viewBox="0 0 200 200" overflow="visible">
      {children}
    </svg>
  );
}

// ---------------------------------------------------------------------------
// SILHOUETTE — relaxed boxy crew-neck t-shirt, front view
// 600x600 viewBox.
// Wider shoulders, sleeves stick out more horizontally with curved cuffs,
// gently tapered body, slight curved hem — matches photo reference.
// ---------------------------------------------------------------------------
const BODY_PATH = `
  M 234 158
  C 252 144 276 134 300 134
  C 324 134 348 144 366 158
  L 392 166
  Q 430 178 462 204
  Q 488 226 500 256
  Q 504 270 494 278
  Q 478 286 460 280
  L 432 270
  L 414 256
  L 408 286
  L 408 298
  L 410 460
  L 414 500
  Q 415 516 400 520
  Q 350 530 300 530
  Q 250 530 200 520
  Q 185 516 186 500
  L 190 460
  L 192 298
  L 192 286
  L 186 256
  L 168 270
  L 140 280
  Q 122 286 106 278
  Q 96 270 100 256
  Q 112 226 138 204
  Q 170 178 208 166
  Z
`;

function Collar({ darker, dark2, dark3, dark4, lighter, light2, seam, color, idn }) {
  return (
    <g>
      {/* Inside collar — dark inner V */}
      <path
        d="M 268 150 Q 300 178 332 150 L 332 162 Q 300 192 268 162 Z"
        fill={dark4}
        opacity="0.88"
      />
      {/* Subtle gradient on inner collar (back of garment showing) */}
      <path
        d="M 272 152 Q 300 174 328 152 L 328 158 Q 300 178 272 158 Z"
        fill={dark3}
        opacity="0.65"
      />
      {/* Ribbed collar band */}
      <path
        d="M 262 148 Q 300 184 338 148 L 342 160 Q 300 198 258 160 Z"
        fill={darker}
        opacity="0.78"
      />
      {/* Rib lines */}
      <path d="M 264 152 Q 300 184 336 152" fill="none" stroke={dark2} strokeWidth="0.8" opacity="0.55" />
      <path d="M 266 156 Q 300 186 334 156" fill="none" stroke={dark2} strokeWidth="0.8" opacity="0.4" />
      {/* Collar top highlight */}
      <path
        d="M 264 148 Q 300 176 336 148"
        fill="none"
        stroke={light2}
        strokeWidth="1.3"
        opacity="0.55"
      />
      {/* Outer collar edge stitch */}
      <path
        d="M 258 160 Q 300 196 342 160"
        fill="none"
        stroke={seam}
        strokeWidth="1.2"
        opacity="0.85"
      />
      {/* Small brand label inside back of collar */}
      <g transform="translate(300 144)" opacity="0.5">
        <text fontSize="5.5" fill={dark4} textAnchor="middle"
              style={{ fontFamily: "Inter, sans-serif", letterSpacing: "0.18em" }}>
          GUARDARROPA
        </text>
      </g>
    </g>
  );
}

function Folds({ darker, lighter, dark3 }) {
  return (
    <g>
      {/* very subtle central drape line */}
      <path d="M 300 200 Q 298 320 302 470" stroke={darker} strokeOpacity="0.10" strokeWidth="2" fill="none" />
      {/* diagonal soft folds across torso */}
      <path d="M 235 280 Q 290 305 365 280" stroke={lighter} strokeOpacity="0.20" strokeWidth="2.2" fill="none" />
      <path d="M 230 340 Q 300 365 370 340" stroke={lighter} strokeOpacity="0.14" strokeWidth="2" fill="none" />
      <path d="M 225 400 Q 300 425 375 400" stroke={dark3} strokeOpacity="0.10" strokeWidth="3" fill="none" />
      {/* shoulder ridge highlight */}
      <path d="M 240 175 Q 270 168 300 168 Q 330 168 360 175" stroke={lighter} strokeOpacity="0.40" strokeWidth="1.5" fill="none" />
      {/* sleeve fold lines */}
      <path d="M 168 220 Q 162 240 158 258" stroke={darker} strokeOpacity="0.18" strokeWidth="1.8" fill="none" />
      <path d="M 432 220 Q 438 240 442 258" stroke={darker} strokeOpacity="0.18" strokeWidth="1.8" fill="none" />
      <path d="M 195 215 Q 200 235 210 252" stroke={lighter} strokeOpacity="0.25" strokeWidth="1.3" fill="none" />
      <path d="M 405 215 Q 400 235 390 252" stroke={lighter} strokeOpacity="0.25" strokeWidth="1.3" fill="none" />
      {/* side-body curve shadows */}
      <path d="M 204 320 Q 206 380 200 460" stroke={darker} strokeOpacity="0.16" strokeWidth="5" fill="none" />
      <path d="M 396 320 Q 394 380 400 460" stroke={darker} strokeOpacity="0.16" strokeWidth="5" fill="none" />
      {/* hem soft shadow */}
      <path d="M 240 490 Q 300 506 360 490" stroke={dark3} strokeOpacity="0.18" strokeWidth="6" fill="none" />
      {/* mid-belly drape */}
      <path d="M 270 380 Q 295 392 320 380" stroke={darker} strokeOpacity="0.10" strokeWidth="3" fill="none" />
    </g>
  );
}

// ---- BACK VIEW ----
function BackShirt({ color, darker, dark2, dark3, lighter, light2, seam, id }) {
  return (
    <svg viewBox="0 0 600 600" className="tshirt">
      <defs>
        <radialGradient id={`bg-${id}`} cx="50%" cy="30%" r="72%">
          <stop offset="0%" stopColor={light2} />
          <stop offset="55%" stopColor={lighter} />
          <stop offset="100%" stopColor={color} />
        </radialGradient>
        <linearGradient id={`bsh-${id}`} x1="0" x2="1">
          <stop offset="0%" stopColor={dark2} stopOpacity="0.35" />
          <stop offset="50%" stopColor={dark2} stopOpacity="0" />
          <stop offset="100%" stopColor={dark2} stopOpacity="0.35" />
        </linearGradient>
        <clipPath id={`bc-${id}`}>
          <path d={BODY_PATH} />
        </clipPath>
        <filter id={`bs-${id}`} x="-15%" y="-10%" width="130%" height="135%">
          <feGaussianBlur in="SourceAlpha" stdDeviation="8" />
          <feOffset dx="0" dy="18" />
          <feComponentTransfer><feFuncA type="linear" slope="0.30" /></feComponentTransfer>
          <feMerge><feMergeNode /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      <g filter={`url(#bs-${id})`}>
        <path d={BODY_PATH} fill={`url(#bg-${id})`} />
      </g>
      <g clipPath={`url(#bc-${id})`}>
        <rect width="600" height="600" fill={`url(#bsh-${id})`} />
        {/* back yoke seam */}
        <path d="M 225 170 Q 300 158 375 170" fill="none" stroke={seam} strokeWidth="1.4" opacity="0.6" />
        <Folds darker={dark2} lighter={light2} dark3={dark3} />
      </g>
      {/* back collar (closed, no V) */}
      <path d="M 262 152 Q 300 168 338 152 L 338 164 Q 300 178 262 164 Z" fill={darker} opacity="0.78" />
      <path d="M 260 152 Q 300 166 340 152" fill="none" stroke={seam} strokeWidth="1.3" />
    </svg>
  );
}

// ---- SIDE VIEW ----
function SideShirt({ color, darker, dark2, dark3, lighter, light2, seam, id }) {
  const path = `
    M 248 148
    Q 268 134 296 134
    Q 328 136 354 154
    L 380 168
    Q 410 188 420 220
    Q 424 238 414 246
    L 388 248
    L 384 284
    L 388 488
    Q 388 506 374 510
    Q 304 520 232 510
    Q 218 506 218 488
    L 222 284
    L 216 248
    L 196 246
    Q 188 238 194 220
    Q 206 188 232 168
    Z
  `;
  return (
    <svg viewBox="0 0 600 600" className="tshirt">
      <defs>
        <linearGradient id={`sg-${id}`} x1="0" x2="1">
          <stop offset="0%"  stopColor={dark3} />
          <stop offset="35%" stopColor={color} />
          <stop offset="85%" stopColor={lighter} />
          <stop offset="100%" stopColor={dark2} stopOpacity="0.8" />
        </linearGradient>
        <filter id={`sf-${id}`} x="-15%" y="-10%" width="130%" height="135%">
          <feGaussianBlur in="SourceAlpha" stdDeviation="8" />
          <feOffset dx="0" dy="18" />
          <feComponentTransfer><feFuncA type="linear" slope="0.30" /></feComponentTransfer>
          <feMerge><feMergeNode /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      <g filter={`url(#sf-${id})`}>
        <path d={path} fill={`url(#sg-${id})`} />
      </g>
      {/* side seam stitch */}
      <path d="M 222 270 Q 222 380 222 488" stroke={seam} strokeWidth="1" strokeDasharray="3 3" opacity="0.5" fill="none" />
      <path d="M 388 270 Q 388 380 388 488" stroke={seam} strokeWidth="1" strokeDasharray="3 3" opacity="0.4" fill="none" />
    </svg>
  );
}

// ---- FOLDED VIEW ----
function FoldedShirt({ color, darker, dark2, dark3, lighter, light2, seam, id }) {
  return (
    <svg viewBox="0 0 600 600" className="tshirt">
      <defs>
        <linearGradient id={`fg-${id}`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%"  stopColor={light2} />
          <stop offset="40%" stopColor={lighter} />
          <stop offset="100%" stopColor={dark2} />
        </linearGradient>
        <filter id={`ff-${id}`} x="-15%" y="-10%" width="130%" height="140%">
          <feGaussianBlur in="SourceAlpha" stdDeviation="10" />
          <feOffset dx="0" dy="22" />
          <feComponentTransfer><feFuncA type="linear" slope="0.32" /></feComponentTransfer>
          <feMerge><feMergeNode /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      <g filter={`url(#ff-${id})`}>
        <rect x="148" y="220" width="304" height="220" rx="14" fill={`url(#fg-${id})`} />
      </g>
      <path d="M 148 290 L 452 290" stroke={dark2} strokeWidth="1" opacity="0.4" fill="none" />
      <path d="M 148 370 L 452 370" stroke={dark2} strokeWidth="1" opacity="0.4" fill="none" />
      <path d="M 266 220 Q 300 208 334 220 L 334 230 Q 300 222 266 230 Z" fill={darker} opacity="0.8" />
      <path d="M 148 220 Q 165 240 148 260" fill={dark2} opacity="0.18" />
      <path d="M 452 220 Q 435 240 452 260" fill={dark2} opacity="0.18" />
      <path d="M 148 220 L 452 220" stroke={lighter} strokeWidth="2" opacity="0.7" fill="none" />
    </svg>
  );
}

// ---- Helpers ----
function useStableId() {
  const ref = React.useRef(null);
  if (ref.current === null) ref.current = "t" + Math.random().toString(36).slice(2, 8);
  return ref.current;
}

function shade(hex, amount) {
  const c = hex.replace("#", "");
  const r = parseInt(c.substring(0, 2), 16);
  const g = parseInt(c.substring(2, 4), 16);
  const b = parseInt(c.substring(4, 6), 16);
  const adjust = (v) => {
    if (amount >= 0) return Math.min(255, Math.round(v + (255 - v) * amount));
    return Math.max(0, Math.round(v * (1 + amount)));
  };
  const toHex = (v) => v.toString(16).padStart(2, "0");
  return `#${toHex(adjust(r))}${toHex(adjust(g))}${toHex(adjust(b))}`;
}

window.Tshirt = Tshirt;
