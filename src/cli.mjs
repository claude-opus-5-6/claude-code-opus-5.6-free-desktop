#!/usr/bin/env node
import { buildSessionPlan } from "./sessionPlanner.mjs";
import { createThreeDBuildManifest } from "./artifact3d.mjs";

function parseFlags(args) {
  const flags = {};
  for (let i = 0; i < args.length; i++) {
    if (args[i].startsWith("--") && i + 1 < args.length) {
      flags[args[i].slice(2)] = args[++i];
    }
  }
  return flags;
}

const [cmd = "plan", ...rest] = process.argv.slice(2);
const flags = parseFlags(rest);

if (cmd === "plan") {
  const plan = buildSessionPlan({
    repo: flags.repo ?? ".",
    hours: flags.hours ? Number(flags.hours) : 2,
    budgetUsd: flags["budget-usd"] ? Number(flags["budget-usd"]) : 10,
    approval: flags.approval ?? "ask-before-edits",
  });
  console.log(JSON.stringify(plan, null, 2));
} else if (cmd === "scene") {
  const manifest = createThreeDBuildManifest(flags.title ?? "Studio Rig", flags.primitives ?? 6);
  console.log(JSON.stringify(manifest, null, 2));
} else {
  console.error(`Unknown command: ${cmd}. Use 'plan' or 'scene'.`);
  process.exit(1);
}
