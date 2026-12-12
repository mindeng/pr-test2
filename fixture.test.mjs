import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

test("the example repository has a description", async () => {
  assert.ok((await readFile(new URL("./README.md", import.meta.url), "utf8")).trim());
});
