import assert from "node:assert";
import { App } from "./app.js";
const r = App.findPlans(["wheelchair", "captions", "nutAllergy"], 120);
assert.equal(r.plans.length, 2);
assert.equal(App.savePlan({ planId: r.plans[0].id, expectedVersion: 0 }).ok, false);
assert.equal(App.savePlan({ planId: r.plans[0].id, expectedVersion: r.version }).ok, true);
assert.equal(App.findPlans(["wheelchair"], 10).plans.length, 0);
console.log("All checks passed");
