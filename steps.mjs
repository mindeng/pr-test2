// Shared delivery fixture (T2891 dual-repo acceptance).
export function deliverySteps() {
  return ["prepare", "build", "review", "notify", "archive"];
}

export function countDeliverySteps(steps) {
  if (!Array.isArray(steps)) {
    throw new TypeError("Expected an array of steps");
  }
  for (let i = 0; i < steps.length; i++) {
    if (typeof steps[i] !== "string") {
      throw new TypeError("Each step must be a string");
    }
  }
  return steps.length;
}

export function isFirstDeliveryStep(index) {
  return index === 0;
}
