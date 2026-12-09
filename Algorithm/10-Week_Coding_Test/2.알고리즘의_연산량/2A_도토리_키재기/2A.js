/* ------------------------------------------------------------
 * Sub    : 도토리 기재기
 * Date   : 2026-12-09
 * Link   :
 * Level  :
 * Tag    : JavaScript, 알고리즘 연산량
 * ------------------------------------------------------------
 * Approach
 * 풀이 접근 방법
 * ------------------------------------------------------------
 */

const fs = require("fs");

const filePath = fs.existsSync("./input_test.txt") ? "./input_test.txt" : 0;

const input = fs.readFileSync(filePath, "utf-8").trim().split(/\n+/);

/* 📥 Input */
const getInputData = () => {
  let idx = 0;

  const n = Number(input[idx++].trim());
  const heights = input[idx++].trim().split(/\s+/).map(Number);
  const months = input[idx++].trim().split(/\s+/).map(Number);
  const m = Number(input[idx++].trim());

  return { n, heights, months, m };
};

/* ⚙️ Logic */
const solution = ({ n, heights, months, m }) => {
  let maxheight = -1;

  for (let i = 0; i < n; i++) {
    if (m === months[i]) {
      maxheight = heights[i];
    }
  }

  console.log(maxheight);
};

/* 🚀 Run Program */
(() => {
  solution(getInputData());
})();
