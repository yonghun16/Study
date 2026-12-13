const fs = require("fs");

/* 📥 Input */
const filePath = fs.existsSync("./input1.txt") ? "./input1.txt" : 0;
const input = fs.readFileSync(filePath, "utf-8");
let lines = input.trim().split("\n");

let T = parseInt(lines[0]);
let index = 1;

for (let i = 1; i <= T; i++) {
  let R = parseInt(lines[index++]);

  // For each x from -R to R, count valid y values
  let count = 0;

  for (let x = -R; x <= R; x++) {
    // Maximum y such that x² + y² ≤ R²
    let y_squared = R * R - x * x;
    if (y_squared >= 0) {
      let max_y = Math.floor(Math.sqrt(y_squared));
      // Count integer points from -max_y to max_y inclusive
      count += 2 * max_y + 1;
    }
  }

  console.log(`#${i}`);
  console.log(count);
}
