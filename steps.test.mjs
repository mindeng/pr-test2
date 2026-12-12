import assert from "node:assert/strict";
import { test } from "node:test";
import { countDeliverySteps, isFirstDeliveryStep } from "./steps.mjs";

test("countDeliverySteps counts every step including repeats", () => {
  assert.equal(countDeliverySteps(["prepare", "build", "build"]), 3);
});

test("countDeliverySteps returns zero for an empty array", () => {
  assert.equal(countDeliverySteps([]), 0);
});

test("countDeliverySteps rejects non-array inputs", () => {
  assert.throws(() => countDeliverySteps("build"), TypeError);
  assert.throws(() => countDeliverySteps({ length: 0 }), TypeError);
});

test("countDeliverySteps rejects arrays with non-string elements", () => {
  assert.throws(() => countDeliverySteps(["build", 42]), TypeError);
  assert.throws(() => countDeliverySteps([null]), TypeError);

  const steps = [42];
  steps[Symbol.iterator] = function* () {};
  assert.throws(() => countDeliverySteps(steps), TypeError);
});

test("isFirstDeliveryStep accepts both signs of numeric zero", () => {
  assert.equal(isFirstDeliveryStep(0), true);
  assert.equal(isFirstDeliveryStep(-0), true);
});

test("isFirstDeliveryStep rejects nonzero numbers and other types without coercion", () => {
  for (const index of [1, -1, "0", "", null, undefined, false, 0n, Object.create(null)]) {
    assert.equal(isFirstDeliveryStep(index), false);
  }
});
