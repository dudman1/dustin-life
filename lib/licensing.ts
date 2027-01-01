// The states where Dustin McCormick holds an active producer license.
// Every licensing claim on the site reads from this list. Update it when a license is added or lapses.
export const LICENSED_STATES = [
  "Illinois",
  "Indiana",
  "Michigan",
  "North Carolina",
  "Ohio",
  "Pennsylvania",
  "Tennessee",
  "Utah",
];

export const LICENSED_STATE_COUNT = LICENSED_STATES.length;

export const LICENSED_STATES_TEXT = `${LICENSED_STATES.slice(0, -1).join(", ")}, and ${LICENSED_STATES[LICENSED_STATES.length - 1]}`;
