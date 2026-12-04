import { readFileSync } from "fs";

const input = readFileSync("input.txt").toString().trim().split("\n");

const mapDimensions = { height: input.length, width: input[0].length };

let squareCount = 0;
for (let x = 0; x < mapDimensions.width - 1; x++) {
  for (let y = 0; y < mapDimensions.height - 1; y++) {
    const maxSquareSize = Math.min(
      mapDimensions.width - x - 1,
      mapDimensions.height - y - 1,
    );
    for (let size = maxSquareSize; size > 0; size--) {
      const topLeft = input[x][y];
      const topRight = input[x + size][y];
      const bottomLeft = input[x][y + size];
      const bottomRight = input[x + size][y + size];
      if (
        topLeft === "#" &&
        topRight === "#" &&
        bottomLeft === "#" &&
        bottomRight === "#"
      ) {
        squareCount++;
      }
    }
  }
}

console.log(squareCount);

// --- Part Two ---
