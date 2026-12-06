import { solveKinematics } from "./kinematicsSolver";

const result = solveKinematics({
  initialVelocity: 0,
  acceleration: 9.8,
  time: 5,
});

console.log(result);