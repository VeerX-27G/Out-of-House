// DEMO DATA: every venue here is made up. null = the venue has not said.
export const venues = [
  { id: "cinema", type: "cinema", name: "Lantern Cinema (demo)",
    shows: [
      { time: "16:00", ends: "17:50", price: 45, facts: { wheelchairSeat: true, captions: true } },
      { time: "19:00", ends: "20:50", price: 55, facts: { wheelchairSeat: false, captions: true } },
    ],
    facts: { stepFree: true, accessibleWashroom: true } },
  { id: "maple", type: "cafe", name: "Maple Table (demo)", time: "18:15", price: 60,
    facts: { stepFree: true, accessibleWashroom: true, nutFreeMenu: null } },
  { id: "juniper", type: "cafe", name: "Juniper Cafe (demo)", time: "18:15", price: 65,
    facts: { stepFree: true, accessibleWashroom: null, nutFreeMenu: true } },
];
