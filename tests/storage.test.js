import test from "node:test";
import assert from "node:assert/strict";
import {
  BEST_SCORE_KEY,
  readBestScore,
  writeBestScore
} from "../src/storage.js";

test("reads a valid best score", () => {
  const storage = { getItem: () => "120" };
  assert.equal(readBestScore(storage), 120);
});

test("falls back for invalid or unavailable storage", () => {
  assert.equal(readBestScore(null), 0);
  assert.equal(readBestScore({ getItem: () => "not-a-score" }), 0);
  assert.equal(readBestScore({ getItem: () => "-10" }), 0);
  assert.equal(readBestScore({
    getItem: () => {
      throw new Error("blocked");
    }
  }), 0);
});

test("writes a valid best score safely", () => {
  let written = null;
  const storage = {
    setItem(key, value) {
      written = [key, value];
    }
  };
  writeBestScore(storage, 190);
  assert.deepEqual(written, [BEST_SCORE_KEY, "190"]);
  assert.doesNotThrow(() => writeBestScore({
    setItem() {
      throw new Error("quota");
    }
  }, 200));
});
