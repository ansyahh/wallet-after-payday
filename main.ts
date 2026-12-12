import { mkdirSync, writeFileSync } from "node:fs";

// The wallet keeps a ledger of its own day: rich at nine in the morning,
// emptied by named culprits before midnight, and left guarding loose
// change with absurd dignity. The joke is the fall in status, told by
// the one witness who was there for every transaction.
type LedgerBeat = {
  when: string;
  what: string;
};

const beats: LedgerBeat[] = [
  { when: "At 9 a.m.", what: "I held a month's rent" },
  {
    when: "by midnight",
    what: "you'd fed me to the landlord, a $19.99 subscription you forgot for the third month",
  },
  { when: "now", what: "I guard 73 cents like a family heirloom" },
];

function renderLedger(entries: LedgerBeat[]): string {
  if (entries.length !== 3 || entries.some((beat) => !beat.when || !beat.what)) {
    throw new Error("the ledger needs exactly three complete beats");
  }
  const [morning, midnight, aftermath] = entries;
  return (
    `${morning.when} ${morning.what}; ${midnight.when} ${midnight.what}, ` +
    `and ${aftermath.when} ${aftermath.what}.`
  );
}

const line = renderLedger(beats);

if (line.length === 0 || line.length > 200) {
  throw new Error(`line is ${line.length} characters, outside the 1-200 gate`);
}
if (/[\r\n]/.test(line)) {
  throw new Error("the wallet gets exactly one line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line + "\n", "utf8");
console.log(`${line} (${line.length} chars)`);
