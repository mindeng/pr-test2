import assert from "node:assert/strict";
import { test } from "node:test";
import { countDeliverySteps } from "./steps.mjs";

test("countDeliverySteps counts every step including repeats", () => {
  assert.equal(countDeliverySteps(["prepare", "build", "build"]), 3);
});

test("countDeliverySteps returns zero for an empty array", () => {
  assert.equal(countDeliverySteps([]), 0);
});
