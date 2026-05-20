// SVG designs that can be overlaid on the t-shirt.
// All designs draw within a 200x200 viewBox.

const Stroke = ({ children, color = "currentColor", width = 2.2 }) => (
  <g fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round">
    {children}
  </g>
);

const DesignMountains = ({ color = "currentColor" }) => {
  // Pine tree silhouette generator
  const Tree = ({ x, y, h = 38, w = 16 }) => {
    const tiers = 5;
    const tipW = w * 0.2;
    const top = y - h;
    const tierH = h / tiers;
    let pts = [];
    for (let i = 0; i < tiers; i++) {
      const t = i / (tiers - 1);
      const widthAtTier = tipW + (w - tipW) * t;
      const yT = top + i * tierH + 2;
      const yB = top + (i + 1) * tierH + 2;
      // each tier: left point, peak (top of tier), right point
      if (i === 0) pts.push([x, top]);
      pts.push([x - widthAtTier * 0.5, yB]);
      // notch back to create layered effect
      if (i < tiers - 1) {
        pts.push([x - widthAtTier * 0.32, yB - 1]);
        pts.push([x - (widthAtTier * 0.9) * 0.5, yB]);
      }
    }
    // mirror right side
    let right = [];
    for (let i = pts.length - 1; i >= 0; i--) {
      const [px, py] = pts[i];
      if (px === x) continue;
      right.push([x + (x - px), py]);
    }
    const all = [...pts, ...right];
    const d = all.map((p, i) => (i === 0 ? "M" : "L") + p[0].toFixed(1) + " " + p[1].toFixed(1)).join(" ") + " Z";
    return (
      <g>
        <path d={d} fill={color} />
        {/* trunk */}
        <rect x={x - 1} y={y} width="2" height="5" fill={color} />
      </g>
    );
  };

  return (
    <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      {/* outer circle frame */}
      <circle cx="100" cy="100" r="82" fill="none" stroke={color} strokeWidth="2" />

      {/* sun */}
      <circle cx="128" cy="68" r="6.5" fill="none" stroke={color} strokeWidth="1.8" />

      {/* far mountains (lighter outline) */}
      <path
        d="M 30 138 L 55 110 L 70 122 L 88 100 L 100 112 L 118 92 L 138 116 L 160 100 L 175 138 Z"
        fill="none" stroke={color} strokeWidth="1.5" strokeLinejoin="round"
      />

      {/* main mountain range (jagged, filled with hatching look via stroke) */}
      <g fill="none" stroke={color} strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round">
        <path d="M 28 142 L 58 98 L 72 116 L 92 78 L 116 110 L 138 84 L 162 116 L 178 142" />
        {/* internal shading lines on big peaks */}
        <path d="M 92 88 L 82 102" />
        <path d="M 92 88 L 100 100" />
        <path d="M 116 110 L 110 122" />
        <path d="M 116 110 L 124 122" />
        <path d="M 138 94 L 130 108" />
        <path d="M 138 94 L 146 108" />
        <path d="M 58 102 L 64 112" />
        <path d="M 58 102 L 52 112" />
        {/* tiny ridge details */}
        <path d="M 70 118 L 76 124" />
        <path d="M 158 122 L 152 130" />
      </g>

      {/* water — horizontal wavy lines */}
      <g fill="none" stroke={color} strokeWidth="1.4" strokeLinecap="round">
        <path d="M 28 148 Q 44 145 60 148 T 92 148 T 124 148 T 156 148 T 178 148" />
        <path d="M 32 156 Q 48 153 64 156 T 96 156 T 128 156 T 160 156 T 175 156" />
        <path d="M 38 164 Q 56 161 74 164 T 110 164 T 146 164 T 170 164" />
      </g>

      {/* pine trees — left cluster (overlapping) */}
      <Tree x={32} y={148} h={48} w={20} />
      <Tree x={46} y={150} h={40} w={16} />
      <Tree x={58} y={148} h={52} w={20} />
      <Tree x={72} y={148} h={36} w={14} />

      {/* pine trees — right cluster */}
      <Tree x={146} y={148} h={36} w={14} />
      <Tree x={158} y={150} h={44} w={18} />
      <Tree x={172} y={148} h={38} w={16} />
    </svg>
  );
};

const DesignWave = ({ color = "currentColor" }) => (
  <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
    <Stroke color={color} width="2.5">
      <path d="M30 130 C 45 70, 95 60, 120 95 C 135 115, 130 140, 105 142 C 80 144, 70 120, 90 110 C 105 103, 120 115, 118 128" />
      <path d="M40 145 Q70 138 100 148 T170 148" />
      <path d="M30 160 Q70 152 110 162 T180 160" />
      <path d="M55 122 Q70 118 80 125" />
      <path d="M70 100 Q80 96 88 102" />
      <circle cx="155" cy="60" r="6" />
    </Stroke>
  </svg>
);

const DesignFlower = ({ color = "currentColor" }) => (
  <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
    <Stroke color={color} width="2">
      <path d="M100 170 L100 100" />
      <path d="M100 140 C 70 135, 55 115, 60 95" />
      <path d="M100 130 C 130 125, 145 105, 140 85" />
      {/* leaves */}
      <path d="M60 95 C 55 88, 50 84, 42 88 C 50 95, 56 96, 60 95 Z" />
      <path d="M140 85 C 145 78, 150 74, 158 78 C 150 85, 144 86, 140 85 Z" />
      {/* flower head */}
      <circle cx="100" cy="80" r="8" />
      <path d="M100 72 C 95 60, 88 56, 84 62 C 88 70, 94 74, 100 72 Z" />
      <path d="M108 76 C 116 66, 124 66, 124 74 C 120 80, 114 80, 108 76 Z" />
      <path d="M108 84 C 118 88, 122 96, 116 100 C 110 98, 106 92, 108 84 Z" />
      <path d="M100 90 C 96 100, 88 102, 84 96 C 86 88, 94 86, 100 90 Z" />
      <path d="M92 84 C 82 84, 78 78, 82 72 C 90 74, 94 80, 92 84 Z" />
      {/* small bud */}
      <circle cx="118" cy="118" r="3" />
      <path d="M118 118 L100 110" />
    </Stroke>
  </svg>
);

const DesignText = ({ color = "currentColor" }) => (
  <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
    <g fill={color} style={{ fontFamily: "Inter Tight, Inter, sans-serif", fontWeight: 800, letterSpacing: "0.06em" }}>
      <text x="100" y="80" textAnchor="middle" fontSize="22">LAS COSAS</text>
      <text x="100" y="108" textAnchor="middle" fontSize="22">BUENAS</text>
      <text x="100" y="136" textAnchor="middle" fontSize="22">TOMAN</text>
      <text x="100" y="164" textAnchor="middle" fontSize="22">TIEMPO</text>
    </g>
  </svg>
);

const DesignSunRays = ({ color = "currentColor" }) => (
  <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
    <Stroke color={color} width="2.4">
      <circle cx="100" cy="100" r="26" />
      <path d="M100 50 L100 38" />
      <path d="M100 162 L100 150" />
      <path d="M50 100 L38 100" />
      <path d="M162 100 L150 100" />
      <path d="M65 65 L57 57" />
      <path d="M135 65 L143 57" />
      <path d="M65 135 L57 143" />
      <path d="M135 135 L143 143" />
      <path d="M30 140 Q100 120 170 140" />
      <path d="M30 152 Q100 132 170 152" />
    </Stroke>
  </svg>
);

const DesignCircle = ({ color = "currentColor" }) => (
  <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
    <Stroke color={color} width="2">
      <circle cx="100" cy="100" r="56" />
      <circle cx="100" cy="100" r="40" />
      <circle cx="100" cy="100" r="24" />
      <circle cx="100" cy="100" r="8" />
    </Stroke>
  </svg>
);

const DesignBirds = ({ color = "currentColor" }) => (
  <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
    <Stroke color={color} width="2.4">
      <path d="M40 110 Q55 92 70 110 Q85 92 100 110" />
      <path d="M100 90 Q115 72 130 90 Q145 72 160 90" />
      <path d="M70 140 Q85 122 100 140 Q115 122 130 140" />
      <circle cx="155" cy="50" r="5" />
    </Stroke>
  </svg>
);

const DesignLeaf = ({ color = "currentColor" }) => (
  <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
    <Stroke color={color} width="2.2">
      <path d="M100 50 C 60 80, 60 130, 100 160 C 140 130, 140 80, 100 50 Z" />
      <path d="M100 60 L100 158" />
      <path d="M100 80 L80 90 M100 80 L120 90" />
      <path d="M100 100 L74 112 M100 100 L126 112" />
      <path d="M100 120 L78 132 M100 120 L122 132" />
      <path d="M100 140 L84 148 M100 140 L116 148" />
    </Stroke>
  </svg>
);

const DesignTypeBold = ({ color = "currentColor" }) => (
  <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
    <g fill={color} style={{ fontFamily: "Inter Tight, Inter, sans-serif", fontWeight: 900, letterSpacing: "-0.02em" }}>
      <text x="100" y="105" textAnchor="middle" fontSize="58">SIN</text>
      <text x="100" y="160" textAnchor="middle" fontSize="58">PRISA</text>
    </g>
  </svg>
);

const DesignGeo = ({ color = "currentColor" }) => (
  <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
    <Stroke color={color} width="2.2">
      <polygon points="100,40 160,100 100,160 40,100" />
      <polygon points="100,60 140,100 100,140 60,100" />
      <path d="M40 100 L160 100 M100 40 L100 160" />
    </Stroke>
  </svg>
);

const DESIGNS = [
  { id: "mountains", name: "Montañas", cat: "naturaleza", Comp: DesignMountains },
  { id: "wave", name: "Ola", cat: "naturaleza", Comp: DesignWave },
  { id: "flower", name: "Flor silvestre", cat: "naturaleza", Comp: DesignFlower },
  { id: "text", name: "Las cosas buenas", cat: "frases", Comp: DesignText, kind: "text" },
  { id: "sun", name: "Sol y olas", cat: "minimalista", Comp: DesignSunRays },
  { id: "circles", name: "Círculos", cat: "abstracto", Comp: DesignCircle },
  { id: "birds", name: "Aves", cat: "minimalista", Comp: DesignBirds },
  { id: "leaf", name: "Hoja", cat: "naturaleza", Comp: DesignLeaf },
  { id: "sinprisa", name: "Sin prisa", cat: "frases", Comp: DesignTypeBold, kind: "text" },
  { id: "geo", name: "Geometría", cat: "abstracto", Comp: DesignGeo },
];

window.DESIGNS = DESIGNS;
