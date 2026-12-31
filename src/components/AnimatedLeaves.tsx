import type { CSSProperties } from 'react';

type LeafShape = 'ficus' | 'olive' | 'birch' | 'curved';
type LeafMotion = 'fall' | 'drift' | 'sway';
type LeafTone = 'pale' | 'light' | 'lavender' | 'softPurple' | 'mutedPurple';
type LeafLayer = 'bg' | 'mid' | 'fg';

interface LeafSpec {
  id: string;
  shape: LeafShape;
  motion: LeafMotion;
  tone: LeafTone;
  layer: LeafLayer;
  size: number;
  position: string;
  visibility: '' | 'hidden sm:block' | 'hidden lg:block';
  opacity: number;
  rotate: number;
  dur: string;
  delay: string;
  tumbleDur: string;
  tumbleDelay: string;
  dx: string;
  dy: string;
  spin: string;
}

const tones: Record<LeafTone, { lit: string; mid: string; shadow: string; vein: string; stem: string }> = {
  pale: { lit: '#E5D9FF', mid: '#D8C4FF', shadow: '#9675D8', vein: '#F5F1FA', stem: '#8065B5' },
  light: { lit: '#D8C4FF', mid: '#B99AFF', shadow: '#9675D8', vein: '#E5D9FF', stem: '#8065B5' },
  lavender: { lit: '#B99AFF', mid: '#9675D8', shadow: '#8065B5', vein: '#E5D9FF', stem: '#6E559E' },
  softPurple: { lit: '#9675D8', mid: '#8065B5', shadow: '#5F478E', vein: '#D8C4FF', stem: '#543F7D' },
  mutedPurple: { lit: '#8065B5', mid: '#684F99', shadow: '#4A366F', vein: '#B99AFF', stem: '#49385F' },
};

/*
 * 10 curated leaves on desktop, 7 on tablet, 4 on mobile.
 * Positioned around upper canopy, trunk gap, and outer margins
 * so Vishal's face, black shirt, and left-side text remain completely unobstructed.
 */
const leaves: LeafSpec[] = [
  // Background depth layer: small, softly blurred, slow-moving
  {
    id: 'bg-1', shape: 'olive', motion: 'drift', tone: 'mutedPurple', layer: 'bg',
    size: 22, position: 'top-[3%] right-[40%]', visibility: '',
    opacity: 0.34, rotate: -18, dur: '15.5s', delay: '-3s', tumbleDur: '7.8s', tumbleDelay: '-1s',
    dx: '-130px', dy: '260px', spin: '42deg',
  },
  {
    id: 'bg-2', shape: 'ficus', motion: 'drift', tone: 'softPurple', layer: 'bg',
    size: 20, position: 'top-[6%] right-[4%]', visibility: 'hidden sm:block',
    opacity: 0.30, rotate: 24, dur: '14.5s', delay: '-8.5s', tumbleDur: '8.6s', tumbleDelay: '-2.2s',
    dx: '-52px', dy: '210px', spin: '-36deg',
  },
  {
    id: 'bg-3', shape: 'curved', motion: 'sway', tone: 'mutedPurple', layer: 'bg',
    size: 22, position: 'top-[5%] left-[6%]', visibility: 'hidden lg:block',
    opacity: 0.28, rotate: -32, dur: '8.4s', delay: '-1.5s', tumbleDur: '8.4s', tumbleDelay: '-1.5s',
    dx: '10px', dy: '8px', spin: '10deg',
  },

  // Middle-ground layer: realistic veined foliage swaying & gently descending
  {
    id: 'mid-1', shape: 'ficus', motion: 'fall', tone: 'lavender', layer: 'mid',
    size: 28, position: '-top-8 right-[44%]', visibility: '',
    opacity: 0.56, rotate: -22, dur: '12.5s', delay: '-1.8s', tumbleDur: '6.2s', tumbleDelay: '-0.6s',
    dx: '-170px', dy: '84vh', spin: '75deg',
  },
  {
    id: 'mid-2', shape: 'birch', motion: 'fall', tone: 'softPurple', layer: 'mid',
    size: 26, position: '-top-8 right-[56%]', visibility: 'hidden sm:block',
    opacity: 0.48, rotate: 16, dur: '13.8s', delay: '-7.4s', tumbleDur: '7.1s', tumbleDelay: '-2.4s',
    dx: '-110px', dy: '88vh', spin: '-64deg',
  },
  {
    id: 'mid-3', shape: 'olive', motion: 'sway', tone: 'pale', layer: 'mid',
    size: 26, position: 'top-[38%] right-[3%]', visibility: '',
    opacity: 0.44, rotate: -36, dur: '7.2s', delay: '-2.8s', tumbleDur: '7.2s', tumbleDelay: '-2.8s',
    dx: '-8px', dy: '8px', spin: '12deg',
  },
  {
    id: 'mid-4', shape: 'curved', motion: 'drift', tone: 'light', layer: 'mid',
    size: 24, position: 'bottom-[24%] right-[40%]', visibility: 'hidden lg:block',
    opacity: 0.42, rotate: 20, dur: '11.5s', delay: '-5.2s', tumbleDur: '6.6s', tumbleDelay: '-1.8s',
    dx: '-95px', dy: '140px', spin: '-48deg',
  },

  // Foreground layer: occasional outer-edge breeze leaves with subtle depth softness
  {
    id: 'fg-1', shape: 'ficus', motion: 'fall', tone: 'pale', layer: 'fg',
    size: 36, position: '-top-10 right-[3%]', visibility: 'hidden sm:block',
    opacity: 0.46, rotate: 28, dur: '11.2s', delay: '1.8s', tumbleDur: '5.4s', tumbleDelay: '-0.4s',
    dx: '-68px', dy: '92vh', spin: '-58deg',
  },
  {
    id: 'fg-2', shape: 'olive', motion: 'fall', tone: 'light', layer: 'fg',
    size: 32, position: 'top-[62%] -right-10', visibility: '',
    opacity: 0.42, rotate: -14, dur: '10.6s', delay: '-4.6s', tumbleDur: '5.8s', tumbleDelay: '-1.2s',
    dx: '-28vw', dy: '24vh', spin: '52deg',
  },
  {
    id: 'fg-3', shape: 'birch', motion: 'drift', tone: 'lavender', layer: 'fg',
    size: 30, position: 'bottom-[10%] left-[4%]', visibility: 'hidden lg:block',
    opacity: 0.34, rotate: -26, dur: '13.2s', delay: '-6s', tumbleDur: '6.9s', tumbleDelay: '-3s',
    dx: '85px', dy: '-90px', spin: '38deg',
  },
];

function LeafGlyph({ id, shape, tone }: Pick<LeafSpec, 'id' | 'shape' | 'tone'>) {
  const litId = `leaf-lit-${id}`;
  const shadeId = `leaf-shade-${id}`;
  const { lit, mid, shadow, vein, stem } = tones[tone];

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      className="block h-full w-full drop-shadow-[0_6px_12px_rgb(16_12_24/0.45)]"
    >
      <defs>
        <linearGradient id={litId} x1="12" y1="8" x2="52" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={lit} />
          <stop offset="65%" stopColor={mid} />
          <stop offset="100%" stopColor={shadow} />
        </linearGradient>
        <linearGradient id={shadeId} x1="20" y1="14" x2="48" y2="52" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={mid} stopOpacity="0.9" />
          <stop offset="100%" stopColor={shadow} stopOpacity="0.95" />
        </linearGradient>
      </defs>

      {shape === 'ficus' && (
        <>
          {/* Slender petiole stem */}
          <path d="M10 58C13 54 16 50 18.5 46.5" stroke={stem} strokeWidth="1.35" strokeLinecap="round" />
          {/* Full leaf body (asymmetric ovate-acuminate like tree foliage) */}
          <path
            d="M18.5 46.5C14.5 38 17 25 27.5 16.5C36 9.5 46 6.8 54 5.5C51.2 14.5 47.5 26 40 35C32.5 44 24.8 48.2 18.5 46.5Z"
            fill={`url(#${litId})`}
          />
          {/* Shaded lower half along midrib for realistic 3D curvature */}
          <path
            d="M18.5 46.5C28 37.5 39 24.5 54 5.5C51.2 14.5 47.5 26 40 35C32.5 44 24.8 48.2 18.5 46.5Z"
            fill={`url(#${shadeId})`}
            opacity="0.48"
          />
          {/* Backlit edge rim highlight */}
          <path
            d="M19 45C15.8 36.8 18.3 25 28 17C35.8 10.6 44.8 7.8 52.6 6.4"
            stroke={vein}
            strokeWidth="0.7"
            strokeOpacity="0.4"
            strokeLinecap="round"
          />
          {/* Midrib + organic curved lateral veins */}
          <path d="M18.8 46C28.5 36.8 39.2 24.2 52.2 7.5" stroke={vein} strokeWidth="1" strokeOpacity="0.58" strokeLinecap="round" />
          <path d="M24 40.5C22.5 35 23 30 25 25.5M29.5 34.5C28.2 29.2 29 24 31 19.5M35.5 28C34.5 23 35.5 18.5 37.5 15M41.5 21C41 17 42 13.5 43.5 11.2" stroke={vein} strokeWidth="0.65" strokeOpacity="0.34" strokeLinecap="round" />
          <path d="M24 40.5C29 40 33.5 38.2 37.2 35.5M29.5 34.5C34.5 33.5 38.8 31.2 42 28M35.5 28C39.8 27 43.2 24.8 45.8 21.8M41.5 21C44.8 20.2 47.4 18.4 49 16" stroke={vein} strokeWidth="0.6" strokeOpacity="0.24" strokeLinecap="round" />
        </>
      )}

      {shape === 'olive' && (
        <>
          <path d="M8 56C11.5 52.5 14 49.5 16.5 46" stroke={stem} strokeWidth="1.25" strokeLinecap="round" />
          <path
            d="M16.5 46C17.5 34 25 21 38 12.5C44.8 8 51.2 5.8 57 5C54.5 11.8 50.8 19.8 45 27.5C35.8 39.6 25.5 45.8 16.5 46Z"
            fill={`url(#${litId})`}
          />
          <path
            d="M16.5 46C28 36 42.5 21.5 57 5C54.5 11.8 50.8 19.8 45 27.5C35.8 39.6 25.5 45.8 16.5 46Z"
            fill={`url(#${shadeId})`}
            opacity="0.45"
          />
          <path
            d="M17.5 44.8C18.8 33.6 26 21.5 38.4 13.3C44.8 9 50.8 6.8 55.6 5.9"
            stroke={vein}
            strokeWidth="0.65"
            strokeOpacity="0.38"
            strokeLinecap="round"
          />
          <path d="M17 45.5C28.5 35.5 42 21.5 55.2 6.8" stroke={vein} strokeWidth="0.9" strokeOpacity="0.55" strokeLinecap="round" />
          <path d="M23.5 39C23 34.5 24 30 26 26.5M31 32C30.8 27.5 32 23 34 19.5M39 24C39 20 40.2 16.5 42 13.5" stroke={vein} strokeWidth="0.55" strokeOpacity="0.28" strokeLinecap="round" />
          <path d="M23.5 39C27.5 39 31.5 37.8 35 35.5M31 32C35 31.5 38.8 30 41.8 27.2M39 24C42.5 23.4 45.6 21.8 48 19.2" stroke={vein} strokeWidth="0.55" strokeOpacity="0.2" strokeLinecap="round" />
        </>
      )}

      {shape === 'birch' && (
        <>
          <path d="M11 58C14 53.5 16.5 49.5 19 45.5" stroke={stem} strokeWidth="1.25" strokeLinecap="round" />
          <path
            d="M19 45.5C14.8 40 15.2 31 20.5 23.5C24.2 18.2 30.8 14.2 37.8 10.8C43.2 8.2 48.2 6.8 53 6C50.6 12.2 48.5 19.5 45.2 26.5C41.8 33.8 37.8 40 32.5 43.8C27.5 47.4 22.8 47.5 19 45.5Z"
            fill={`url(#${litId})`}
          />
          <path
            d="M19 45.5C29.5 36.2 41.5 23.2 53 6C50.6 12.2 48.5 19.5 45.2 26.5C41.8 33.8 37.8 40 32.5 43.8C27.5 47.4 22.8 47.5 19 45.5Z"
            fill={`url(#${shadeId})`}
            opacity="0.46"
          />
          <path
            d="M19.8 44.5C16.2 39.2 16.8 31 21.6 24C25.2 18.8 31.2 15 38 11.6"
            stroke={vein}
            strokeWidth="0.65"
            strokeOpacity="0.34"
            strokeLinecap="round"
          />
          <path d="M19.4 45C30 35.8 41.2 23 51.5 7.8" stroke={vein} strokeWidth="0.95" strokeOpacity="0.54" strokeLinecap="round" />
          <path d="M24.2 40C21.5 34 21.5 28 23.8 22.5M29.8 34C27.8 28.2 28.2 22.2 30.8 17.2M36 27C34.5 22 35.2 17.2 37.5 13.5" stroke={vein} strokeWidth="0.6" strokeOpacity="0.32" strokeLinecap="round" />
          <path d="M24.2 40C29.8 41 34.8 39.2 38.8 35.8M29.8 34C35.2 34.2 39.8 32 43 28.2M36 27C40.5 26.8 44.2 24.5 46.8 20.8" stroke={vein} strokeWidth="0.55" strokeOpacity="0.22" strokeLinecap="round" />
        </>
      )}

      {shape === 'curved' && (
        <>
          <path d="M9 52C13 49.5 16.5 47 19.5 44.5" stroke={stem} strokeWidth="1.2" strokeLinecap="round" />
          {/* Side-perspective slightly curled leaf for natural 3D depth */}
          <path
            d="M19.5 44.5C22.2 32 30.5 20.5 43.2 15.2C48.5 13 53.5 12.2 57.5 12.5C53.2 18.8 47.2 27.2 40 34C32.5 41 25.5 45 19.5 44.5Z"
            fill={`url(#${litId})`}
          />
          <path
            d="M19.5 44.5C30 37 43 26.8 57.5 12.5C53.2 18.8 47.2 27.2 40 34C32.5 41 25.5 45 19.5 44.5Z"
            fill={`url(#${shadeId})`}
            opacity="0.52"
          />
          <path d="M20 44C30.8 36.2 43 26.2 55.8 14" stroke={vein} strokeWidth="0.9" strokeOpacity="0.52" strokeLinecap="round" />
          <path d="M27 38.2C26.5 33 28 28.2 31 24.2M36 31.2C36 26.5 37.8 22.5 40.8 19.2" stroke={vein} strokeWidth="0.55" strokeOpacity="0.28" strokeLinecap="round" />
        </>
      )}
    </svg>
  );
}

export default function AnimatedLeaves() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {leaves.map((leaf) => {
        const layerClass =
          leaf.layer === 'bg' ? 'leaf-layer-bg' : leaf.layer === 'fg' ? 'leaf-layer-fg' : 'leaf-layer-mid';
        const motionClass =
          leaf.motion === 'fall'
            ? 'leaf-fall'
            : leaf.motion === 'sway'
              ? 'leaf-sway-outer'
              : 'leaf-drift';

        const outerStyle = {
          width: `${leaf.size}px`,
          height: `${leaf.size}px`,
          '--leaf-opacity': leaf.opacity,
          '--leaf-dur': leaf.dur,
          '--leaf-delay': leaf.delay,
          '--leaf-dx': leaf.dx,
          '--leaf-dy': leaf.dy,
          '--leaf-spin': leaf.spin,
          '--leaf-rot': `${leaf.rotate}deg`,
        } as CSSProperties;

        const innerStyle = {
          '--tumble-dur': leaf.tumbleDur,
          '--tumble-delay': leaf.tumbleDelay,
        } as CSSProperties;

        return (
          <div
            key={leaf.id}
            className={`absolute ${leaf.position} ${leaf.visibility} ${layerClass} ${motionClass}`}
            style={outerStyle}
          >
            <div className="leaf-tumble-inner h-full w-full" style={innerStyle}>
              <LeafGlyph id={leaf.id} shape={leaf.shape} tone={leaf.tone} />
            </div>
          </div>
        );
      })}
    </div>
  );
}
