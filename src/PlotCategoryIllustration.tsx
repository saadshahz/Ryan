import { pts, quad, wall, type Point } from "./CategoryIllustration";

/*
 * Concept illustrations for the Signature Farms plot categories, drawn in the same isometric style
 * as the "Building with Purpose" set (see CategoryIllustration.tsx):
 *   premium     -> the smallest plot, a basic home with parking and a front lawn
 *   luxury      -> a medium plot with a luxurious two-storey farmhouse
 *   ultra       -> the largest plot, a villa with a private swimming pool
 * The land slab grows with the category so the plot sizes read as small, medium and largest.
 * They are indicative concepts only: no dimensions, prices or specifications are implied.
 */

export type PlotCategory = "premium" | "luxury" | "ultra";

function Slab({ scale }: { scale: number }) {
  const hw = 60 * scale;
  const hh = 24 * scale;
  const L: Point = [80 - hw, 86];
  const F: Point = [80, 86 + hh];
  const R: Point = [80 + hw, 86];
  const B: Point = [80, 86 - hh];
  const down = (p: Point): Point => [p[0], p[1] + 7];
  return (
    <>
      <polygon className="ci-l" points={pts([L, F, down(F), down(L)])} />
      <polygon className="ci-r" points={pts([F, R, down(R), down(F)])} />
      <polygon className="ci-top" points={pts([L, F, R, B])} />
    </>
  );
}

/** A house on the slab: base centre (cx, cy), half-width hw, wall height, roof rise, storeys. */
function House({
  cx,
  cy,
  hw,
  wallH,
  rise,
  floors,
}: {
  cx: number;
  cy: number;
  hw: number;
  wallH: number;
  rise: number;
  floors: number;
}) {
  const hh = hw * 0.4;
  const left = wall(cx - hw, cy - wallH, hw, hh, wallH);
  const right = wall(cx, cy + hh - wallH, hw, -hh, wallH);
  const windows: [number, number][] = floors === 1 ? [[0.2, 0.5]] : [[0.08, 0.28], [0.4, 0.6]];
  return (
    <>
      <polygon className="ci-bl" points={pts([[cx - hw, cy - wallH], [cx, cy + hh - wallH], [cx, cy + hh], [cx - hw, cy]])} />
      <polygon className="ci-br" points={pts([[cx, cy + hh - wallH], [cx + hw, cy - wallH], [cx + hw, cy], [cx, cy + hh]])} />
      {windows.map(([v0, v1], i) => (
        <g key={i}>
          <polygon className="ci-lit" points={quad(left, 0.14, 0.44, v0, v1)} />
          <polygon className="ci-lit" points={quad(left, 0.56, 0.86, v0, v1)} />
          <polygon className="ci-lit" points={quad(right, 0.58, 0.86, v0, v1)} />
        </g>
      ))}
      <polygon className="ci-door" points={quad(right, 0.14, 0.4, 0.5, 1)} />
      <polygon
        className="ci-roof-l"
        points={pts([[cx - hw - 5, cy - wallH - 0.6], [cx, cy + hh - wallH + 1.6], [cx, cy - wallH - rise]])}
      />
      <polygon
        className="ci-roof-r"
        points={pts([[cx, cy + hh - wallH + 1.6], [cx + hw + 5, cy - wallH - 0.6], [cx, cy - wallH - rise]])}
      />
    </>
  );
}

function Tree({ x, y, r }: { x: number; y: number; r: number }) {
  return (
    <g>
      <line className="ci-line" x1={x} y1={y} x2={x} y2={y - 9} />
      <circle className="ci-canopy" cx={x} cy={y - 9 - r * 0.7} r={r} />
    </g>
  );
}

function Premium() {
  return (
    <>
      <Slab scale={0.72} />
      {/* Front lawn and a parking pad. */}
      <line className="ci-dash" x1="58" y1="92" x2="76" y2="99" />
      <polygon className="ci-pad" points="92,92 100,88.8 108,92 100,95.2" />
      <House cx={78} cy={84} hw={15} wallH={14} rise={13} floors={1} />
      <Tree x={106} y={86} r={5} />
    </>
  );
}

function Luxury() {
  return (
    <>
      <Slab scale={0.86} />
      <line className="ci-dash" x1="46" y1="88" x2="66" y2="96" />
      <line className="ci-dash" x1="52" y1="84" x2="72" y2="92" />
      <House cx={80} cy={85} hw={22} wallH={34} rise={19} floors={2} />
      <Tree x={118} y={88} r={7} />
      <Tree x={42} y={86} r={6} />
    </>
  );
}

function Ultra() {
  // The pool is an inset on the slab, drawn before the villa so the villa stands in front of it.
  const pool: Point[] = [[104, 92], [122, 99.2], [140, 92], [122, 84.8]];
  const inner: Point[] = [[109, 92], [122, 97.2], [135, 92], [122, 86.8]];
  return (
    <>
      <Slab scale={1} />
      <polygon className="ci-pool-edge" points={pts(pool)} />
      <polygon className="ci-pool" points={pts(inner)} />
      <line className="ci-ripple" x1="114" y1="92.6" x2="124" y2="96.6" />
      <line className="ci-ripple" x1="120" y1="90" x2="130" y2="94" />
      <House cx={64} cy={82} hw={22} wallH={34} rise={19} floors={2} />
      <Tree x={36} y={90} r={6} />
      <Tree x={92} y={80} r={6} />
    </>
  );
}

export default function PlotCategoryIllustration({ variant }: { variant: PlotCategory }) {
  return (
    <svg
      className={`category-illustration plot-illustration pi-${variant}`}
      viewBox="0 0 160 124"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      {variant === "premium" && <Premium />}
      {variant === "luxury" && <Luxury />}
      {variant === "ultra" && <Ultra />}
    </svg>
  );
}
