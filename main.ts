// One-Line Office Joke Laugh-Off — v2 entry.
//
// The entry is a single line. This program holds it, checks it against
// the brief (exactly one line, at most 200 characters), and prints it.
// Nothing is fetched, nothing is generated at run time: the line below
// is the whole entry, written by hand in this session.

export const THE_LINE =
  "CALENDAR: 'Team bonding' — 2 hours, 1 trust fall, 0 trust.";

const MAX_CHARS = 200;

function checkLine(line: string): string[] {
  const problems: string[] = [];
  if (line.trim().split("\n").length !== 1) problems.push("not one line");
  if (line.length === 0) problems.push("empty line");
  if (line.length > MAX_CHARS) problems.push(`too long: ${line.length} chars`);
  // Format-break guard: the joke must arrive as an office artifact
  // (a labelled calendar entry), not as a narrated sentence.
  if (!/^[A-Z]+: /.test(line)) problems.push("missing artifact label");
  // Twist guard: the payoff must sit in the final phrase.
  if (!/0 trust\.$/.test(line)) problems.push("twist is not the last phrase");
  return problems;
}

// The countdown inside the line — 2 hours, 1 trust fall, 0 trust —
// is what carries the joke: each number shrinks, and the last one
// cancels the event's whole premise (bonding that builds no trust).
function describeLine(line: string): string {
  const numbers = [...line.matchAll(/\d+/g)].map((m) => Number(m[0]));
  return `countdown ${numbers.join(" > ")}; words ${line.split(/\s+/).length}`;
}

const problems = checkLine(THE_LINE);
if (problems.length > 0) {
  console.error(`INVALID: ${problems.join("; ")}`);
  process.exit(1);
}

console.log(THE_LINE);
console.log(`(${THE_LINE.length} chars, one line, office joke — ${describeLine(THE_LINE)})`);
