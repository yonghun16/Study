/* ------------------------------------------------------------
 * Sub    : 도토리 기재기
 * Date   : 2026-12-09
 * Link   :
 * Level  :
 * Tag    : TypeScript, 알고리즘 연산량
 * ------------------------------------------------------------
 * Approach
 * 1. 입력 데이터를 파싱한다.
 * 2. 도토리의 개수만큼 반복하며, 조회할 월과 일치하는 도토리의 높이를 찾는다.
 * 3. 일치하는 도토리가 없으면 -1을 출력한다.
 * ------------------------------------------------------------
 */

import * as fs from "fs";

const filePath: string = fs.existsSync("./input_test.txt")
  ? "./input_test.txt"
  : "/dev/stdin";

const input: string[] = fs
  .readFileSync(filePath, "utf-8")
  .trim()
  .split(/\r?\n+/);

/* 📥 Input */
type InputData = {
  n: number; // 도토리의 개수
  heights: number[]; // 각 도토리의 높이
  months: number[]; // 각 도토리의 기재 월 (heights와 인덱스 대응)
  m: number; // 조회할 월
};

/**
 * 입력 줄을 순서대로 읽어 문제 데이터를 파싱한다.
 *
 * @param lines 입력을 줄 단위로 나눈 배열
 * @returns 파싱된 입력 데이터
 */
const getInputData = (lines: string[]): InputData => {
  let idx = 0;

  const n = Number(lines[idx++].trim());
  const heights = lines[idx++].trim().split(/\s+/).map(Number);
  const months = lines[idx++].trim().split(/\s+/).map(Number);
  const m = Number(lines[idx++].trim());

  return { n, heights, months, m };
};

/* ⚙️ Logic */
/**
 * 월 m에 기재된 도토리의 높이를 찾는다.
 * 일치하는 월이 없으면 -1을 반환한다.
 *
 * @param data getInputData()가 반환한 입력 데이터
 * @returns 조회한 월에 기재된 도토리의 높이, 없으면 -1
 */
const solution = ({ n, heights, months, m }: InputData): number => {
  let height = -1;

  for (let i = 0; i < n; i++) {
    if (m === months[i]) {
      height = heights[i];
    }
  }

  return height;
};

/* 📤 Output */
const printResult = (result: unknown): void => {
  console.log(result);
};

/* 🚀 Run Program */
/**
 * 프로그램 진입점. 입력을 읽고 solution을 실행한 뒤 결과를 출력한다.
 */
(() => {
  const data = getInputData(input);
  const result = solution(data);
  printResult(result);
})();
