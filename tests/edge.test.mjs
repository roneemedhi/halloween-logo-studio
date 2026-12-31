import assert from "node:assert";
import { clampNumber, clampScore, compositeScore, sanitizeScores, sanitizeForm } from "../src/logic.js";
assert.equal(clampNumber(-50), 0); assert.equal(clampNumber(2000000), 1000000);
assert.equal(clampNumber(NaN), 0); assert.equal(clampNumber(Infinity), 0);
assert.equal(clampScore(-50), 0); assert.equal(clampScore(0), 0);
assert.equal(clampScore(2000000), 100); assert.equal(clampScore("x"), 0);
assert.deepEqual(sanitizeScores({execution:2000000,creativity:-5,polish:NaN,social:50}),
  {execution:100,creativity:0,polish:0,social:50});
assert.equal(compositeScore({execution:0,creativity:0,polish:0,social:0}), 0);
assert.equal(compositeScore(null), 0);
const f = sanitizeForm({projectTitle:5,description:"x".repeat(2000000),coverImagePreview:"https://evil.example/x.png"},
  {projectTitle:"T",projectUrl:"",description:"D"});
assert.equal(f.projectTitle, "T"); assert.equal(f.description.length, 1000000);
assert.equal(f.coverImagePreview, null);
console.log("halloween-logo-studio edge tests passed");
