import { venues } from "./data.js";

export const NEEDS = {
  wheelchair: { cinema: ["stepFree", "accessibleWashroom", "wheelchairSeat"], cafe: ["stepFree", "accessibleWashroom"] },
  captions: { cinema: ["captions"], cafe: [] },
  nutAllergy: { cinema: [], cafe: ["nutFreeMenu"] },
};

// Missing information is never treated as yes.
function check(venue, facts, needs) {
  const keys = needs.flatMap((n) => NEEDS[n][venue.type]);
  return {
    no: keys.some((k) => facts[k] === false),
    unsure: keys.filter((k) => facts[k] !== true).map((k) => `${venue.name}: ${k}`),
  };
}

export function plan(needs, budget) {
  if (needs.some((n) => !Object.hasOwn(NEEDS, n))) return { ok: false, reason: "Unknown need." };
  if (!(budget >= 0)) return { ok: false, reason: "Enter a budget of 0 or more." };
  const cinema = venues.find((v) => v.type === "cinema");
  const plans = [];
  for (const show of cinema.shows)
    for (const cafe of venues.filter((v) => v.type === "cafe")) {
      const movie = check(cinema, { ...cinema.facts, ...show.facts }, needs);
      const food = check(cafe, cafe.facts, needs);
      const total = show.price + cafe.price;
      if (movie.no || food.no || total > budget || cafe.time < show.ends) continue;
      plans.push({ id: `${show.time}-${cafe.id}`, movie: show.time, cinema: cinema.name, cafe: cafe.name,
        cafeTime: cafe.time, total, unconfirmed: [...movie.unsure, ...food.unsure] });
    }
  plans.sort((a, b) => a.unconfirmed.length - b.unconfirmed.length || a.total - b.total);
  return { ok: true, plans };
}
