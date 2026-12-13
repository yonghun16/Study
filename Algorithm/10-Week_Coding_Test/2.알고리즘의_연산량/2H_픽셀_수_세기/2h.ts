/* ------------------------------------------------------------
 * Sub    : 픽셀수 세기
 * Date   : 2026-12-13
 * Tag    : TS, 수학, 정수 연산
 * ------------------------------------------------------------
 * Approach
 * 1) 픽셀 판정 기준
 * - 원의 중심을 격자점 (0, 0)에 둔다.
 * - 픽셀 [a, a+1] x [b, b+1]에서 원점에 가장 가까운 꼭짓점은 (a, b)이다.
 * - 이 꼭짓점이 원 안에 있으면(a^2 + b^2 < R^2) 픽셀 내부가 원과 겹치므로 센다.
 *   (네 꼭짓점이 모두 원 안인 경우와, 원이 두 변과 교차하는 경우가 모두 포함된다.)
 * - 부등호는 <를 쓴다. 꼭짓점이 원 위에만 닿으면 겹치는 영역이 없으므로 제외한다.
 *
 * 2) 짝수/홀수 구분 없음
 * - 중심이 격자점이므로 R의 홀짝과 무관하게 같은 식을 쓴다.
 *
 * 3) 사분면 대칭
 * - 네 사분면의 픽셀은 서로 겹치지 않으므로 답 = (1사분면 개수) x 4
 * - 1사분면 개수 = #{(a, b) | a >= 0, b >= 0, a^2 + b^2 < R^2}
 *
 * 4) 열마다 세기 (시간복잡도 O(R))
 * - 열 a(0 <= a < R)에서 b >= 0이고 b^2 < R^2 - a^2인 b의 개수는
 *   isqrt(R^2 - a^2 - 1) + 1 이다.
 * - Math.sqrt는 부동소수점 오차가 있을 수 있어 정수 보정(isqrt)을 거친다.
 * ------------------------------------------------------------
 */

import * as fs from "fs";

/* 📥 Input */
const filePath: string = fs.existsSync("./input1.txt")
  ? "./input1.txt"
  : "/dev/stdin";

const input: string[] = fs
  .readFileSync(filePath, "utf-8")
  .trim()
  .split(/\r?\n+/);

type InputData = { radii: number[] };

const getInputData = (lines: string[]): InputData => {
  const t = Number(lines[0]);
  const radii = lines.slice(1, 1 + t).map(Number);
  return { radii };
};

/* ⚙️ Logic */
// 정수 제곱근: floor(sqrt(v))를 구한다. 부동소수점 오차를 보정한다.
const isqrt = (v: number): number => {
  let s = Math.floor(Math.sqrt(v));
  while (s * s > v) s--;
  while ((s + 1) * (s + 1) <= v) s++;
  return s;
};

// 반지름 r인 원이 덮는 픽셀 수
const countPixels = (r: number): number => {
  const r2 = r * r;
  let quarter = 0;
  for (let a = 0; a < r; a++) {
    quarter += isqrt(r2 - a * a - 1) + 1;
  }
  return 4 * quarter;
};

const solution = (data: InputData): string => {
  const out: string[] = [];
  data.radii.forEach((r, i) => {
    out.push(`#${i + 1}`);
    out.push(String(countPixels(r)));
  });
  return out.join("\n");
};

/* 📤 Output */
const printResult = (result: unknown): void => {
  console.log(result);
};

/* 🚀 Run Program */
(() => {
  const data = getInputData(input);
  const result = solution(data);
  printResult(result);
})();
