import { readFileSync } from "fs";

const input = readFileSync("input.txt")
  .toString()
  .trim()
  .split("")
  .filter((x) => x);

const distances = {
  r: {},
  o: {},
  y: {},
  g: {},
  b: {},
  v: {},
};

const waypoints = "roygbv";
for (let i = 0; i < waypoints.length; i++) {
  const waypoint1 = waypoints[i];
  for (let j = 1; j < waypoints.length + 1; j++) {
    const distance = j;
    const waypoint2 = waypoints[(i + j) % waypoints.length];

    distances[waypoint1][waypoint2] = distance;
  }
}

function calculateDistance(program, startWaypoint = "r") {
  let waypoint = startWaypoint;
  let distance = 0;
  for (const nextWaypoint of program) {
    distance += distances[waypoint][nextWaypoint];
    waypoint = nextWaypoint;
  }
  return distance;
}

console.log(calculateDistance(input));

// --- Part Two ---

function getFurthest(from, available = "roygbv") {
  let maxWaypoint = null;
  let maxDistance = null;
  for (const waypoint of available) {
    const distance = distances[from][waypoint];
    if (maxWaypoint == null || distance > maxDistance) {
      maxWaypoint = waypoint;
      maxDistance = distance;
    }
  }
  return [maxWaypoint, maxDistance];
}

function calculateFurthestDistance(availableWaypoints, startWaypoint = "r") {
  const counts = new Map();
  for (const waypoint of availableWaypoints) {
    const count = counts.get(waypoint) ?? 0;
    counts.set(waypoint, count + 1);
  }

  let waypoint = startWaypoint;
  let distance = 0;
  while (counts.size > 0) {
    const available = Array.from(counts.keys());
    const [furthestWaypoint, furthestDistance] = getFurthest(
      waypoint,
      available,
    );
    waypoint = furthestWaypoint;
    distance += furthestDistance;

    const count = counts.get(waypoint);
    if (count - 1 === 0) {
      counts.delete(waypoint);
    } else {
      counts.set(waypoint, count - 1);
    }
  }

  return distance;
}

console.log(calculateFurthestDistance(input));
