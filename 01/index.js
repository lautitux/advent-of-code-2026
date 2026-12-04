import { readFileSync } from "fs";

const input = readFileSync("input.txt")
  .toString()
  .split("\n")
  .map((x) => +x)
  .filter((x) => x);

const counts = new Map();

for (const id of input) {
  let count = counts.get(id) ?? 0;
  counts.set(id, count + 1);
}

const counts_arr = Array.from(counts.entries());
counts_arr.sort(([, a], [, b]) => b - a);

const three_most_common = counts_arr.slice(0, 3).map(([id]) => id);
const solution = three_most_common.reduce((product, id) => product * id, 1);

console.log(solution);

// --- Part Two ---

const three_least_common = counts_arr.slice(-3).map(([id]) => id);
const solution_part_two = three_least_common.reduce(
  (product, id) => product * id,
  1,
);

console.log(solution_part_two);
