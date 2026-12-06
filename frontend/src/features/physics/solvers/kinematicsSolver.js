
export function solveKinematics({
  initialVelocity,
  acceleration,
  time,
  initialPosition = 0,
}) {
  const values = [
    initialVelocity,
    acceleration,
    time,
    initialPosition,
  ];

  if (!values.every(Number.isFinite)) {
    throw new Error("All inputs must be valid finite numbers.");
  }

  if (time < 0) {
    throw new Error("Time cannot be negative.");
  }

  const finalVelocity =
    initialVelocity + acceleration * time;

  const displacement =
    initialVelocity * time +
    0.5 * acceleration * time * time;

  const finalPosition = initialPosition + displacement;

  return {
    initialVelocity,
    acceleration,
    time,
    initialPosition,
    finalVelocity,
    displacement,
    finalPosition,
  };
}
