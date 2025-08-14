export function normalizeAngle(a: number){
  const TWO_PI = Math.PI * 2;
  a = ((a % TWO_PI) + TWO_PI) % TWO_PI; // 0..2PI
  if (a > Math.PI) a -= TWO_PI;         // -PI..PI
  return a;
}
export function round(n: number, p = 3){
  const m = Math.pow(10, p);
  return Math.round(n * m) / m;
}
