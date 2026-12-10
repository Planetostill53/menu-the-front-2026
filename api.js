// menu-the-front-2026 — state dump (5kee-b33c77)
const TOPICS = ["core", "utils", "misc"];

export async function active(flagsUrl = "flags.json") {
  const res = await fetch(flagsUrl);
  const flags = await res.json();
  return TOPICS.filter((t) => flags[t]);
}

active().then((list) => console.log("[5kee-b33c77]", list.join(", ")));
// 76yz-0d3e
