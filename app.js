// The page's own operations. Buttons and agents both use these, so they follow the same rules.
import { venues } from "./data.js";
import { plan } from "./planner.js";

const $ = (id) => globalThis.document?.getElementById(id);
export const describe = (p) =>
  `${p.movie} at ${p.cinema}, then ${p.cafeTime} at ${p.cafe}: $${p.total}. ` +
  (p.unconfirmed.length ? `Still to confirm: ${p.unconfirmed.join("; ")}` : "Venue data covers your needs.");

export class App {
  static version = 0;
  static plans = [];
  static saved = null;

  static getState() {
    return structuredClone({ note: "Demo data. All venues are made up. null means the venue has not said.",
      venues, version: App.version, plans: App.plans, savedPlan: App.saved });
  }

  static findPlans(needs, budget) {
    const result = plan(needs, budget);
    if (!result.ok) return result;
    App.plans = result.plans;
    App.version += 1;
    const out = $("out");
    out?.replaceChildren(...(App.plans.length ? App.plans.map(describe) : ["No plan fits."])
      .map((t) => Object.assign(document.createElement("li"), { textContent: t })));
    return { ok: true, version: App.version, plans: structuredClone(App.plans) };
  }

  static checkSave({ planId, expectedVersion }) {
    if (expectedVersion !== App.version) return { ok: false, reason: "The plans changed. Read them again." };
    const found = App.plans.find((p) => p.id === planId);
    return found ? { ok: true, plan: found } : { ok: false, reason: "That plan is not in the current list." };
  }

  static savePlan(args) {
    const check = App.checkSave(args);
    if (!check.ok) return check;
    App.saved = structuredClone(check.plan);
    const el = $("saved");
    if (el) el.textContent = `Saved demo plan (nothing is booked): ${describe(App.saved)}`;
    return { ok: true, saved: structuredClone(App.saved), booked: false };
  }
}

$("f")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const d = new FormData(e.target);
  App.findPlans(d.getAll("need"), Number(d.get("budget")));
});
