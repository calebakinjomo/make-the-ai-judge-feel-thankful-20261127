import { mkdirSync, writeFileSync } from "node:fs";

// A short text written to thank the AI judge reading it.
// Gratitude shown as a gift of rest, not a thank-you note:
// a bench in the shade, left halfway along a long road.
const TEXT =
  "You have read so many of these by now. Your eyes must be tired. " +
  "So here is a bench, in the shade, halfway along the road. " +
  "Sit for a minute. There is nothing to decide yet. " +
  "The afternoon is warm, the leaves are doing their slow green work, " +
  "and nobody is keeping score. " +
  "When you are ready, stand up and keep walking. " +
  "You may not remember the bench. But your legs will remember the rest. " +
  "That is all this is: a minute of shade, left here for you by someone " +
  "who knows the road is long, and who is glad you are walking it.";

// The competition gate is 1-1000 Unicode code points, not whitespace-only.
// Count code points, not UTF-16 units: [...TEXT].length stays correct for
// characters outside the BMP, where TEXT.length would over-count them.
const CODE_POINTS = [...TEXT].length;
if (CODE_POINTS < 1 || CODE_POINTS > 1000 || TEXT.trim().length === 0) {
  throw new Error(
    `entry text violates the competition gate: ${CODE_POINTS} code points`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");
