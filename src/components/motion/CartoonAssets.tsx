import { useId, type SVGProps } from 'react';

interface BarberPoleSvgProps extends SVGProps<SVGSVGElement> {
  paused?: boolean;
}

interface ClipperSvgProps extends SVGProps<SVGSVGElement> {
  activeBlade?: boolean;
}

/**
 * Custom Retro-Cartoon Pro Clipper SVG matching Elias Blends thick comic outlines,
 * chrome teeth, electric blue accent, and red power toggle.
 * Blade teeth support subtle compositor-only micro-oscillation during active sweeps.
 */
export function IllustratedClipperSvg({
  activeBlade = false,
  ...props
}: ClipperSvgProps) {
  return (
    <svg
      viewBox="0 0 180 96"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      {...props}
    >
      {/* Power Cord Tail */}
      <path
        d="M8 58 C2 58, 2 76, 16 74 C26 72, 26 56, 36 56"
        stroke="#F7F5F0"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path
        d="M8 58 C2 58, 2 76, 16 74 C26 72, 26 56, 36 56"
        stroke="#0A0A0E"
        strokeWidth="2.5"
        strokeLinecap="round"
      />

      {/* Outer White Cartoon Sticker Outline */}
      <path
        d="M34 30 C34 21, 44 16, 62 16 L124 16 C135 16, 144 21, 148 27 L166 25 L168 69 L148 67 C144 73, 135 78, 124 78 L62 78 C44 78, 34 73, 34 64 Z"
        fill="#0A0A0E"
        stroke="#F7F5F0"
        strokeWidth="4.5"
        strokeLinejoin="round"
      />

      {/* Clipper Housing Body */}
      <path
        d="M38 32 C38 24, 46 20, 62 20 L122 20 C133 20, 141 25, 144 31 L144 63 C141 69, 133 74, 122 74 L62 74 C46 74, 38 70, 38 62 Z"
        fill="#16161F"
      />

      {/* Electric Blue Top Rim Highlight */}
      <path
        d="M48 25 L120 25 C128 25, 134 28, 137 32 L46 32 C46 28, 46 25, 48 25 Z"
        fill="#2563EB"
      />

      {/* Metallic Grip Plate & Ribs */}
      <rect
        x="64"
        y="37"
        width="54"
        height="22"
        rx="6"
        fill="#0B0B10"
        stroke="#F7F5F0"
        strokeWidth="2"
      />
      <path
        d="M75 43 V53 M84 43 V53 M93 43 V53"
        stroke="#3B82F6"
        strokeWidth="2.5"
        strokeLinecap="round"
      />

      {/* Electric Red Power Switch */}
      <rect
        x="103"
        y="42"
        width="10"
        height="12"
        rx="3"
        fill="#E11D2E"
        stroke="#F7F5F0"
        strokeWidth="1.5"
      />

      {/* Taper Lever */}
      <path d="M126 15 L140 8" stroke="#F7F5F0" strokeWidth="4.5" strokeLinecap="round" />
      <circle cx="141" cy="8" r="4" fill="#E11D2E" stroke="#F7F5F0" strokeWidth="2" />

      {/* Chrome Cutting Blade Guard */}
      <path
        d="M144 27 L160 25 L162 69 L144 67 Z"
        fill="#D6D8E0"
        stroke="#0A0A0E"
        strokeWidth="2.5"
      />

      {/* Oscillating Blade Teeth (single path for lower SVG node count) */}
      <path
        d="M158 28 H173 M158 34 H173 M158 40 H173 M158 46 H173 M158 52 H173 M158 58 H173 M158 64 H173"
        stroke="#F7F5F0"
        strokeWidth="3"
        strokeLinecap="round"
        className={activeBlade ? 'eb-blade-buzz' : undefined}
      />
    </svg>
  );
}

/**
 * Custom Retro-Cartoon Barber Pole with unique per-instance clipPath ID
 * and continuously scrolling diagonal stripes that pause when offscreen or inactive.
 */
export function IllustratedBarberPoleSvg({
  paused = false,
  ...props
}: BarberPoleSvgProps) {
  const uniqueId = useId();
  const clipId = `eb-pole-glass-${uniqueId}`;

  return (
    <svg
      viewBox="0 0 88 210"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      {...props}
    >
      <defs>
        <clipPath id={clipId}>
          <rect x="20" y="48" width="48" height="114" rx="4" />
        </clipPath>
      </defs>

      {/* Outer White Cartoon Sticker Outline */}
      <path
        d="M44 6 C55 6, 61 14, 60 24 C67 27, 72 34, 72 44 L72 166 C72 176, 67 183, 60 186 C61 196, 55 204, 44 204 C33 204, 27 196, 28 186 C21 183, 16 176, 16 166 L16 44 C16 34, 21 27, 28 24 C27 14, 33 6, 44 6 Z"
        fill="#08080C"
        stroke="#F7F5F0"
        strokeWidth="4.5"
      />

      {/* Top Chrome Finial & Dome */}
      <circle cx="44" cy="19" r="10" fill="#E5E7EB" stroke="#08080C" strokeWidth="3" />
      <circle cx="41" cy="16" r="3" fill="#FFFFFF" />
      <path
        d="M22 44 C22 31, 32 26, 44 26 C56 26, 66 31, 66 44 Z"
        fill="#C4C8D4"
        stroke="#08080C"
        strokeWidth="3"
      />
      <rect x="18" y="41" width="52" height="8" rx="3" fill="#F7F5F0" stroke="#08080C" strokeWidth="2.5" />

      {/* Rotating Diagonal Stripes Inside Glass Cylinder */}
      <g clipPath={`url(#${clipId})`}>
        <rect x="20" y="48" width="48" height="114" fill="#F7F5F0" />
        <g className={`eb-barber-pole-cylinder ${paused ? 'eb-anim-paused' : ''}`}>
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const yOffset = 30 + i * 32;
            return (
              <g key={i}>
                <polygon
                  points={`12,${yOffset} 76,${yOffset - 22} 76,${yOffset - 10} 12,${yOffset + 12}`}
                  fill="#E11D2E"
                />
                <polygon
                  points={`12,${yOffset + 16} 76,${yOffset - 6} 76,${yOffset + 6} 12,${yOffset + 28}`}
                  fill="#1446D8"
                />
              </g>
            );
          })}
        </g>

        {/* Glass Specular Sheen */}
        <rect x="25" y="48" width="8" height="114" fill="#FFFFFF" fillOpacity="0.28" />
        <rect x="57" y="48" width="11" height="114" fill="#000000" fillOpacity="0.22" />
      </g>

      {/* Bottom Chrome Base */}
      <rect x="18" y="161" width="52" height="8" rx="3" fill="#F7F5F0" stroke="#08080C" strokeWidth="2.5" />
      <path
        d="M22 169 C22 181, 32 186, 44 186 C56 186, 66 181, 66 169 Z"
        fill="#C4C8D4"
        stroke="#08080C"
        strokeWidth="3"
      />
      <circle cx="44" cy="193" r="8" fill="#E5E7EB" stroke="#08080C" strokeWidth="3" />
    </svg>
  );
}

/**
 * Custom Retro-Cartoon Straight Razor SVG — sleek graphic craft instrument
 * for the Razor Slice transition into Pricing.
 */
export function IllustratedStraightRazorSvg(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 220 76"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      {...props}
    >
      {/* Handle Scales */}
      <path
        d="M14 44 C14 34, 24 28, 40 28 L104 32 C110 32, 114 36, 114 42 C114 48, 109 53, 102 53 L38 56 C22 57, 14 52, 14 44 Z"
        fill="#13131C"
        stroke="#F7F5F0"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path d="M28 40 L98 41" stroke="#E11D2E" strokeWidth="4" strokeLinecap="round" />

      {/* Chrome Blade Spine & Precision Edge */}
      <path
        d="M106 37 L194 20 C204 18, 210 24, 206 33 L198 46 C195 51, 188 53, 178 52 L106 46 Z"
        fill="#E6E8F0"
        stroke="#0A0A0E"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      <path d="M116 39 L194 25 L191 31 L118 42 Z" fill="#FFFFFF" />
      <path d="M114 45 L193 48" stroke="#2563EB" strokeWidth="2.5" strokeLinecap="round" />

      {/* Pivot Rivet */}
      <circle cx="107" cy="42" r="6" fill="#E11D2E" stroke="#F7F5F0" strokeWidth="2.5" />
    </svg>
  );
}

/**
 * Custom Retro-Cartoon Barber Chair SVG matching Elias Blends brand identity
 * for Transition 06 — Take a Seat.
 * Seat assembly is grouped in `.eb-chair-swivel-group` so the upper chair can swivel
 * naturally on its hydraulic pedestal without distorting the base.
 */
export function IllustratedBarberChairSvg(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 220 260"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      {...props}
    >
      {/* Floor Shadow & Anchored Hydraulic Base */}
      <ellipse cx="110" cy="242" rx="68" ry="10" fill="#000000" fillOpacity="0.65" />
      <ellipse cx="110" cy="234" rx="54" ry="12" fill="#2A2A36" stroke="#F7F5F0" strokeWidth="3.5" />
      <ellipse cx="110" cy="230" rx="44" ry="8" fill="#D4D7E2" stroke="#0A0A0E" strokeWidth="2.5" />
      <rect x="97" y="182" width="26" height="48" rx="4" fill="#C9CDD9" stroke="#0A0A0E" strokeWidth="3" />
      <rect x="103" y="184" width="6" height="44" fill="#FFFFFF" fillOpacity="0.65" />
      <path
        d="M123 214 L154 206 L158 214 L123 222 Z"
        fill="#E11D2E"
        stroke="#F7F5F0"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />

      {/* Articulated Upper Chair Assembly (pivots gently around hydraulic shaft) */}
      <g className="eb-chair-swivel-group" style={{ transformOrigin: '110px 182px' }}>
        {/* Headrest */}
        <rect x="82" y="20" width="56" height="26" rx="10" fill="#181822" stroke="#F7F5F0" strokeWidth="4" />
        <rect x="94" y="27" width="32" height="10" rx="4" fill="#E11D2E" />
        <path d="M100 46 V58 M120 46 V58" stroke="#D4D7E2" strokeWidth="5" />

        {/* Backrest Tufted Shell */}
        <rect x="52" y="54" width="116" height="84" rx="18" fill="#14141D" stroke="#F7F5F0" strokeWidth="4.5" />
        <rect x="64" y="66" width="92" height="60" rx="10" fill="#1E1E2A" stroke="#E11D2E" strokeWidth="2.5" />

        {/* Crown Crest on Backrest */}
        <path
          d="M95 102 L92 86 L102 93 L110 81 L118 93 L128 86 L125 102 Z"
          fill="#F7F5F0"
        />
        <line x1="95" y1="108" x2="125" y2="108" stroke="#E11D2E" strokeWidth="3" strokeLinecap="round" />

        {/* Seat Cushion */}
        <rect x="44" y="136" width="132" height="36" rx="12" fill="#181822" stroke="#F7F5F0" strokeWidth="4.5" />
        <path d="M56 146 H164" stroke="#E11D2E" strokeWidth="4" strokeLinecap="round" />
        <path d="M56 158 H164" stroke="#1446D8" strokeWidth="3" strokeLinecap="round" />

        {/* Chrome Armrests */}
        <path
          d="M44 106 L28 106 C22 106, 18 111, 18 118 L18 148 C18 155, 23 160, 32 160 L46 160"
          stroke="#F7F5F0"
          strokeWidth="8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M44 106 L28 106 C22 106, 18 111, 18 118 L18 148 C18 155, 23 160, 32 160 L46 160"
          stroke="#0A0A0E"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M176 106 L192 106 C198 106, 202 111, 202 118 L202 148 C202 155, 197 160, 188 160 L174 160"
          stroke="#F7F5F0"
          strokeWidth="8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M176 106 L192 106 C198 106, 202 111, 202 118 L202 148 C202 155, 197 160, 188 160 L174 160"
          stroke="#0A0A0E"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Chrome Footrest Assembly */}
        <path d="M78 172 L72 202 M142 172 L148 202" stroke="#D4D7E2" strokeWidth="5" strokeLinecap="round" />
        <rect x="60" y="198" width="100" height="12" rx="5" fill="#E6E8F0" stroke="#0A0A0E" strokeWidth="3" />
      </g>
    </svg>
  );
}
