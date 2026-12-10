/* ------------------------------------------------------------
 * Sub    : 도토리 키재기
 * Date   : 2026-12-09
 * Link   :
 * Level  :
 * Tag    : JavaScript, 알고리즘 연산량
 * ------------------------------------------------------------
 * Approach
 * 1. 입력 데이터를 파싱한다.
 * 2. 도토리의 개수만큼 반복하며, 조회할 월과 일치하는 도토리의 높이를 찾는다.
 * 3. 일치하는 도토리가 없으면 -1을 출력한다.
 * ------------------------------------------------------------
 */

const fs = require("fs");

const filePath = fs.existsSync("./input_test.txt") ? "./input_test.txt" : 0;

const input = fs
  .readFileSync(filePath, "utf-8")
  .trim()
  .split(/\r?\n+/);
/**
 * 입력 줄을 순서대로 읽어 문제 데이터를 파싱한다.
 *
 * @returns {{ n: number, heights: number[], months: number[], m: number }}
 *   n       - 도토리의 개수
 *   heights - 각 도토리의 높이 배열
 *   months  - 각 도토리의 기재 월 배열 (heights와 인덱스가 대응)
 *   m       - 조회할 월
 */
const getInputData = () => {
  let idx = 0;

  const n = Number(input[idx++].trim());
  const heights = input[idx++].trim().split(/\s+/).map(Number);
  const months = input[idx++].trim().split(/\s+/).map(Number);
  const m = Number(input[idx++].trim());

  return { n, heights, months, m };
};

/**
 * 월 m에 기재된 도토리의 높이를 찾아 콘솔에 출력한다.
 * 일치하는 월이 없으면 -1을 출력한다.
 *
 * @param {{ n: number, heights: number[], months: number[], m: number }} data
 *   getInputData()가 반환한 입력 데이터
 * @returns {void}
 */
const solution = ({ n, heights, months, m }) => {
  let maxheight = -1;

  for (let i = 0; i < n; i++) {
    if (m === months[i]) {
      maxheight = heights[i];
    }
  }

  console.log(maxheight);
};

/**
 * 프로그램 진입점. 입력을 읽고 solution을 실행한다.
 *
 * @returns {void}
 */
(() => {
  solution(getInputData());
})();
