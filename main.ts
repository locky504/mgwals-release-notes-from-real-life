// Release Notes From Real Life — one changelog line for the nightly
// "one more episode" habit, written to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const NIGHTLY_PATCH = {
  version: "7.3.0",
  habit: "One more episode",
  episodesLater: 4,
  endsAt: "1:47 a.m.",
} as const;

function composeReleaseLine(): string {
  return (
    `v${NIGHTLY_PATCH.version}: '${NIGHTLY_PATCH.habit}' now ends ` +
    `${NIGHTLY_PATCH.episodesLater} episodes later, at ${NIGHTLY_PATCH.endsAt} ` +
    `Sleep deprecated; will not be restored.`
  );
}

function shipReleaseNote(): void {
  const line = composeReleaseLine();
  if (line.length < 1 || line.length > 160 || line.includes("\n")) {
    throw new Error(`release line out of spec: ${line.length} chars`);
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line, "utf8");
}

shipReleaseNote();
