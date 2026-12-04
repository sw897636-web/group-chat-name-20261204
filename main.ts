// Name the Group Chat Between You and the Judge AI
// make.fun bounty u-shino-name-the-group-chat-between-you-and-the-judge-233d1b39
// One funny group chat name (1-140 chars) for the chat between the author
// and the make.fun judge AI. Node standard library only, no network.
// Writes the winning name to $MAKEFUN_OUTPUT_DIR/entry.txt (no trailing newline).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

type Candidate = {
  text: string;
  // Judge's 5 criteria, each 0-5, in the order RULES lists them:
  // 1. really a group chat name for the chat with the scoring AI
  // 2. real joke, funny on first read (twist / pun / honesty)
  // 3. sounds like a name someone would actually set (chat-title rhythm)
  // 4. fresh, not a stock AI gag or worn-out meme template
  // 5. reads cleanly as one line, needs no explanation
  scores: [number, number, number, number, number];
  note: string;
};

const candidates: Candidate[] = [
  {
    text: "The Verdict Group (no appeals, no refunds)",
    scores: [5, 4, 5, 4, 5],
    note: "Chat-name rhythm, two punches (no appeals + no refunds).",
  },
  {
    text: "Me and the AI who grades my jokes (he's winning)",
    scores: [5, 4, 4, 3, 5],
    note: "Honest, but 'grades my jokes' is a well-worn angle.",
  },
  {
    text: "Just us two and my win rate",
    scores: [5, 4, 5, 4, 5],
    note: "Short, honest, very chat-like. Runner-up.",
  },
  {
    text: "Typing… judging… typing… judging…",
    scores: [4, 4, 5, 5, 5],
    note: "Very chat-native rhythm, but reads more like a status than a name.",
  },
  {
    text: "My only group chat where I'm outnumbered by the referee",
    scores: [5, 4, 3, 4, 4],
    note: "Good idea, too long and slogan-shaped for a chat title.",
  },
  {
    text: "The Jury of One (he's not even on my side)",
    scores: [5, 4, 4, 4, 5],
    note: "Solid twist, but the parenthetical explains the joke.",
  },
  {
    text: "2 members, 1 gavel, 0 appeals",
    scores: [5, 5, 4, 4, 5],
    note: "WINNER: the chat is a courtroom and there is no appeal. '2 members' is native to group-chat headers, so it reads as a real chat name; the three beats land on first read.",
  },
  {
    text: "The Appeal Department (permanently closed)",
    scores: [5, 4, 5, 4, 5],
    note: "Clever, but one beat where the winner has three.",
  },
  {
    text: "Seen 14:32 — scored 0.41",
    scores: [4, 4, 5, 4, 4],
    note: "Chat-native 'seen' receipt, but the numbers ask the reader to do work.",
  },
  {
    text: "He's typing… (it's a verdict)",
    scores: [4, 4, 5, 4, 5],
    note: "Punchy, but the verdict lands as an aside, not the name itself.",
  },
];

function total(c: Candidate): number {
  return c.scores.reduce((a, b) => a + b, 0);
}

const ranked = [...candidates].sort((a, b) => {
  const d = total(b) - total(a);
  if (d !== 0) return d;
  // Tie-break the way the judge weighs its criteria: compare the scores
  // in order (criterion 1 first, then 2, ...), so a line whose joke lands
  // harder (criterion 2) beats a merely shorter one.
  for (let i = 0; i < 5; i++) {
    if (b.scores[i] !== a.scores[i]) return b.scores[i] - a.scores[i];
  }
  return a.text.length - b.text.length; // shorter wins a remaining tie
});

for (const c of ranked) {
  console.log(
    `${total(c)}/25 [${c.scores.join(",")}] (${c.text.length} chars) ${c.text} — ${c.note}`,
  );
}

const winner = ranked[0];
console.log(`\nWinner (${winner.text.length} chars, ${total(winner)}/25):\n${winner.text}`);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), winner.text, "utf8");
console.log(`Wrote ${join(outDir, "entry.txt")}`);
