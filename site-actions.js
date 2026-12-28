import { App } from "./app.js";

export function registerActions(actions) {
  actions.register({
    name: "get_venues", effect: "read",
    description: "Read the demo venues, their access facts, the current plans, their version and the saved plan.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
    execute: () => App.getState(),
  });
  actions.register({
    name: "find_plans", effect: "write",
    description: "Find movie and cafe plans for the group's needs and budget, and show them on the page. Use only needs the visitor stated.",
    inputSchema: { type: "object", additionalProperties: false, required: ["needs", "budget"], properties: {
      needs: { type: "array", items: { type: "string", enum: ["wheelchair", "captions", "nutAllergy"] }, description: "Stated access needs." },
      budget: { type: "number", minimum: 0, description: "Whole group budget in dollars, from the visitor." },
    } },
    execute: (a) => App.findPlans(a.needs, a.budget),
  });
  actions.register({
    name: "save_plan", effect: "irreversible",
    description: "Save one plan on the page. It books nothing. Call find_plans first in this turn. The browser asks the visitor to confirm.",
    inputSchema: { type: "object", additionalProperties: false, required: ["planId", "expectedVersion"], properties: {
      planId: { type: "string", description: "A plan id from find_plans." },
      expectedVersion: { type: "integer", minimum: 0, description: "The version from find_plans." },
    } },
    execute: (a) => App.savePlan(a),
  });
}
