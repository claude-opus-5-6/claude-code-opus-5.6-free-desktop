export const OPUS_56_RATES = Object.freeze({
  model: "claude-opus-5-6",
  inputUsdPerMillion: 4.0,
  outputUsdPerMillion: 20.0,
  contextWindow: 1_000_000,
});

export function buildSessionPlan({ repo = ".", hours = 2, budgetUsd = 10, approval = "ask-before-edits" }) {
  const safeHours = Math.max(0.25, Number(hours) || 1);
  const safeBudget = Math.max(1, Number(budgetUsd) || 10);
  const maxTurns = Math.round(safeHours * 45);
  const estimatedInputTokens = Math.round((safeBudget * 0.65 / OPUS_56_RATES.inputUsdPerMillion) * 1_000_000);
  const estimatedOutputTokens = Math.round((safeBudget * 0.35 / OPUS_56_RATES.outputUsdPerMillion) * 1_000_000);

  return {
    model: OPUS_56_RATES.model,
    repoPath: repo,
    durationHours: safeHours,
    maxAutonomousTurns: maxTurns,
    approvalPolicy: approval,
    budgetCapUsd: safeBudget,
    tokenEnvelope: {
      inputTokens: estimatedInputTokens,
      outputTokens: estimatedOutputTokens,
    },
    mcpServers: [
      { name: "filesystem", transport: "stdio", readOnly: false },
      { name: "git-diff", transport: "stdio", readOnly: true },
    ],
  };
}
