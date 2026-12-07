import type { BusinessCategory } from "./categoryData";

/*
 * Line illustrations for the three business categories ("Building with Purpose" on the homepage).
 *
 * All three share one 160 x 124 isometric canvas and the same land slab, stroke weight and palette
 * (gold line work on the navy section), so they read as a single set:
 *   residential -> a multi-storey building on its plot
 *   plotted     -> a square plot, divided into sites, with a location pin
 *   farm-villa  -> a square plot of land with a villa on top, and trees
 */

export type Point = [number, number];
export const pts = (list: Point[]) => list.map(([x, y]) => `${x},${y}`).join(" ");
const r1 = (n: number) => Math.round(n * 10) / 10;

/** The land slab every illustration stands on (the isometric top is 120 wide, 48 tall). */
const SLAB = {
  top: [[20, 86], [80, 110], [140, 86], [80, 62]] as Point[],
  left: [[20, 86], [80, 110], [80, 117], [20, 93]] as Point[],
  right: [[80, 110], [140, 86], [140, 93], [80, 117]] as Point[],
};

function Slab() {
  return (
    <>
      <polygon className="ci-l" points={pts(SLAB.left)} />
      <polygon className="ci-r" points={pts(SLAB.right)} />
      <polygon className="ci-top" points={pts(SLAB.top)} />
    </>
  );
}

/** A point on a vertical wall face: u runs left to right (0..1), v runs top to bottom (0..1). */
export function wall(x: number, yTop: number, width: number, slope: number, height: number) {
  return (u: number, v: number): Point => [r1(x + width * u), r1(yTop + slope * u + height * v)];
}
export const quad = (f: (u: number, v: number) => Point, u0: number, u1: number, v0: number, v1: number) =>
  pts([f(u0, v0), f(u1, v0), f(u1, v1), f(u0, v1)]);

function Residential() {
  // Footprint 60 x 24 around the slab centre (80, 86); 58 tall.
  const left = wall(50, 28, 30, 12, 58);
  const right = wall(80, 40, 30, -12, 58);
  const rows: [number, number][] = [[0.08, 0.19], [0.27, 0.38], [0.46, 0.57]];
  const cols: [number, number][] = [[0.15, 0.42], [0.58, 0.85]];
  return (
    <>
      <Slab />
      <polygon className="ci-bl" points="50,28 80,40 80,98 50,86" />
      <polygon className="ci-br" points="80,40 110,28 110,86 80,98" />
      <polygon className="ci-bt" points="50,28 80,16 110,28 80,40" />
      {rows.flatMap(([v0, v1]) =>
        cols.flatMap(([u0, u1]) => [
          <polygon className="ci-lit" key={`l${v0}${u0}`} points={quad(left, u0, u1, v0, v1)} />,
          <polygon className="ci-lit" key={`r${v0}${u0}`} points={quad(right, u0, u1, v0, v1)} />,
        ]),
      )}
      <polygon className="ci-lit" points={quad(left, 0.15, 0.42, 0.7, 0.86)} />
      <polygon className="ci-lit" points={quad(left, 0.58, 0.85, 0.7, 0.86)} />
      <polygon className="ci-door" points={quad(right, 0.34, 0.66, 0.7, 1)} />
    </>
  );
}

function Plotted() {
  return (
    <>
      <Slab />
      {/* Plot boundaries: the land divided into four sites. */}
      <line className="ci-dash" x1="50" y1="98" x2="110" y2="74" />
      <line className="ci-dash" x1="50" y1="74" x2="110" y2="98" />
      <ellipse className="ci-shadow" cx="80" cy="87" rx="10" ry="3.6" />
      <path
        className="ci-pin"
        d="M80 88 C71 78 62 69 62 56 A18 18 0 0 1 98 56 C98 69 89 78 80 88 Z"
      />
      <circle className="ci-pin-dot" cx="80" cy="56" r="6.5" />
    </>
  );
}

function FarmVilla() {
  // Footprint 52 x 20.8 on the slab centre (80, 86); walls 26 tall; hipped roof to (80, 34).
  const left = wall(54, 60, 26, 10.4, 26);
  const right = wall(80, 70.4, 26, -10.4, 26);
  const tree = (x: number, y: number, r: number) => (
    <g key={`${x}-${y}`}>
      <line className="ci-line" x1={x} y1={y} x2={x} y2={y - 9} />
      <circle className="ci-canopy" cx={x} cy={y - 9 - r * 0.7} r={r} />
    </g>
  );
  return (
    <>
      <Slab />
      {/* Open farmland rows. */}
      <line className="ci-dash" x1="32" y1="88" x2="56" y2="97.6" />
      <line className="ci-dash" x1="40" y1="84.4" x2="62" y2="93.2" />
      <polygon className="ci-bl" points="54,60 80,70.4 80,96.4 54,86" />
      <polygon className="ci-br" points="80,70.4 106,60 106,86 80,96.4" />
      <polygon className="ci-lit" points={quad(left, 0.25, 0.75, 0.28, 0.58)} />
      <polygon className="ci-door" points={quad(right, 0.14, 0.44, 0.4, 1)} />
      <polygon className="ci-lit" points={quad(right, 0.6, 0.86, 0.28, 0.58)} />
      <polygon className="ci-roof-l" points="48,59 80,72 80,34" />
      <polygon className="ci-roof-r" points="80,72 112,59 80,34" />
      {tree(129, 89, 8)}
      {tree(121, 81, 6)}
    </>
  );
}

export default function CategoryIllustration({ slug }: { slug: BusinessCategory["slug"] }) {
  return (
    <svg
      className={`category-illustration ci-${slug}`}
      viewBox="0 0 160 124"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      {slug === "residential" && <Residential />}
      {slug === "plotted" && <Plotted />}
      {slug === "farm-villa" && <FarmVilla />}
    </svg>
  );
}
