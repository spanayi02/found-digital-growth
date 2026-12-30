import { useId } from "react";

/**
 * The VISION. logo as vectors: two slanted bars that form a V, the wordmark and its dot.
 * The bars and dot run from --logo-from (top) to --logo-to (bottom), so one file serves
 * light and dark backgrounds, the intro and any seasonal theme.
 */
export const logoLeftBar = "M4.7 7.6A5 5 0 0 1 9 0L98.2 0A14 14 0 0 1 110.1 6.6L150.4 71.8A8 8 0 0 1 150.4 80.2L104.3 154.5A5 5 0 0 1 95.8 154.5Z";
export const logoRightBar = "M222.9 6.6A14 14 0 0 1 234.8 0L317 0A5 5 0 0 1 321.3 7.6L206.1 193.4A14 14 0 0 1 194.2 200L143 200A14 14 0 0 1 131.1 193.4L122.4 179.3A10 10 0 0 1 122.4 168.7Z";

const letters = [
  "M448.7 200 371 20H416L483.9 179.4H457.4L526.3 20H567.7L489.8 200Z",
  "M588.7 200V20H630.4V200Z",
  "M728.7 203.1Q707.1 203.1 687.3 197.3Q667.5 191.5 655.4 182.3L669.5 150.9Q681.1 159.1 696.9 164.4Q712.7 169.7 728.9 169.7Q741.3 169.7 748.8 167.2Q756.4 164.8 760 160.4Q763.6 156 763.6 150.4Q763.6 143.2 758 138.9Q752.3 134.7 743.1 132Q733.8 129.3 722.6 126.8Q711.4 124.4 700.2 120.8Q689.1 117.2 679.8 111.5Q670.5 105.9 664.8 96.6Q659 87.4 659 73Q659 57.5 667.3 44.8Q675.7 32.1 692.5 24.5Q709.4 16.9 734.8 16.9Q751.8 16.9 768.3 20.9Q784.7 24.9 797.3 32.9L784.5 64.5Q771.9 57.3 759.3 53.8Q746.7 50.3 734.6 50.3Q722.5 50.3 714.8 53.2Q707.1 56 703.7 60.5Q700.4 65 700.4 70.9Q700.4 77.9 706 82.1Q711.7 86.3 720.9 88.9Q730.2 91.5 741.4 94.1Q752.6 96.6 763.8 100Q774.9 103.3 784.2 109Q793.5 114.6 799.2 123.9Q805 133.1 805 147.3Q805 162.5 796.5 175.1Q788.1 187.7 771.2 195.4Q754.4 203.1 728.7 203.1Z",
  "M831 200V20H872.7V200Z",
  "M998.4 203.1Q977.1 203.1 959 196.1Q940.8 189.2 927.6 176.6Q914.3 164 907 147Q899.7 130.1 899.7 110Q899.7 89.9 907 73Q914.3 56 927.7 43.4Q941.1 30.8 959.1 23.9Q977.1 16.9 998.2 16.9Q1019.5 16.9 1037.4 23.9Q1055.3 30.8 1068.5 43.4Q1081.7 56 1089.2 72.8Q1096.7 89.7 1096.7 110Q1096.7 130.1 1089.2 147.2Q1081.7 164.3 1068.5 176.7Q1055.3 189.2 1037.4 196.1Q1019.5 203.1 998.4 203.1ZM998.2 167.6Q1010.3 167.6 1020.4 163.5Q1030.6 159.4 1038.3 151.7Q1046 143.9 1050.2 133.4Q1054.5 122.9 1054.5 110Q1054.5 97.1 1050.2 86.6Q1046 76.1 1038.4 68.3Q1030.8 60.6 1020.5 56.5Q1010.3 52.4 998.2 52.4Q986.1 52.4 975.9 56.5Q965.8 60.6 958.1 68.3Q950.3 76.1 946.1 86.6Q941.9 97.1 941.9 110Q941.9 122.6 946.1 133.3Q950.3 143.9 957.9 151.7Q965.5 159.4 975.8 163.5Q986.1 167.6 998.2 167.6Z",
  "M1122.7 200V20H1157.1L1263.3 149.6H1246.6V20H1287.7V200H1253.5L1147.1 70.4H1163.8V200Z",
];

/** Each logo carries its own gradient: a shared one would vanish whenever the first logo on the page is hidden. */
function Gradient({ id, box }: { id: string; box: [number, number, number, number] }) {
  const [x1, y1, x2, y2] = box;
  return (
    <linearGradient id={id} gradientUnits="userSpaceOnUse" x1={x1} y1={y1} x2={x2} y2={y2}>
      <stop className="logo-from" />
      <stop className="logo-to" offset="1" />
    </linearGradient>
  );
}

function Bars({ fill }: { fill: string }) {
  return <><path className="logo-left" d={logoLeftBar} fill={fill} /><path className="logo-right" d={logoRightBar} fill={fill} /></>;
}

export function LogoMark({ className = "" }: { className?: string }) {
  const id = useId();
  return (
    <svg className={`logo-mark ${className}`} viewBox="0 0 326 200" aria-hidden="true" focusable="false">
      <Gradient id={id} box={[205, 0, 145, 200]} />
      <Bars fill={`url(#${id})`} />
    </svg>
  );
}

export function Logo({ className = "" }: { className?: string }) {
  const id = useId();
  return (
    <svg className={`logo ${className}`} viewBox="0 -2 1368 206" aria-hidden="true" focusable="false">
      <Gradient id={id} box={[205, 0, 145, 200]} />
      <Gradient id={`${id}-dot`} box={[1346, 144, 1332, 202]} />
      <Bars fill={`url(#${id})`} />
      <g className="logo-word">{letters.map((d, index) => <path key={index} d={d} />)}</g>
      <circle className="logo-dot" cx="1338.7" cy="173" r="29" fill={`url(#${id}-dot)`} />
    </svg>
  );
}
