# Claude Code Opus 5.6 Free Desktop
<img width="627" height="306" alt="images1" src="https://github.com/user-attachments/assets/3b32da27-3f29-4073-b633-d595cff88956" />

An open JavaScript ESM desktop companion and terminal session runner tailored for **Anthropic Claude Opus 5.6** and **Claude Code** — featuring multi-hour autonomous repository refactors, **Model Context Protocol (MCP)** integration, deep spatial vision, and **Claude 3D Builds** artifact previews.
<img width="1536" height="1024" alt="images2" src="https://github.com/user-attachments/assets/8d3c2481-e41a-4a3f-9ca3-9c778d40621f" />

## Claude Code Autonomous Loops and Opus 5.6 3D Builds

Claude Opus 5.6 raises SWE-Bench Pro and FrontierCode coding reliability while keeping predictable token pricing ($4/M input, $20/M output) and native IDE/terminal hooks.

- **IDE & Terminal Native**: Drop directly into VS Code Claude Code sidebar or headless terminal sessions with approval gates before file writes.
- **Claude 3D Builds**: Plan, preview, and export spatial geometry scenes and interactive Three.js / WebGL prototypes inside the workspace.
- **MCP Server Registry**: Register local filesystem, SQLite, Git, and documentation MCP endpoints from one JSON manifest.
- **Checkpoint Rollbacks**: Snapshots every autonomous edit batch with deterministic diff summaries.

<img width="733" height="408" alt="images3" src="https://github.com/user-attachments/assets/8c9db886-2372-49a6-8467-7ed9bf7dc997" />
<img width="576" height="288" alt="images4" src="https://github.com/user-attachments/assets/de43b5f1-2823-4ffc-903d-1a110d90b12b" />

## JavaScript ESM CLI Runner and MCP Server Wiring

Run the bundled Node.js 20+ ESM launcher (`files/src/cli.mjs`) with zero external packages to inspect session budgets, generate an MCP workspace config, or validate a 3D Builds scene manifest.

<img width="631" height="312" alt="images5" src="https://github.com/user-attachments/assets/c34a1412-2d0a-4b10-ab6d-4f4a8a2bb756" />

### CLI Usage

```bash
node src/cli.mjs plan --repo ./my-app --hours 2 --budget-usd 8
node src/cli.mjs scene --title "Isometric Workbench" --primitives 12
```

### Session Defaults

| Parameter | Default Value | Description |
| :--- | :--- | :--- |
| Model ID | `claude-opus-5-6` | Anthropic flagship coding & vision tier |
| Input / Output Rate | `$4 / $20 per 1M` | Estimated token cost tracker in CLI |
| Approval Mode | `ask-before-edits` | Requires confirmation before mutating files |
| MCP Transport | `stdio` | Local Model Context Protocol server wiring |

### License

MIT License.
<img width="2400" height="1256" alt="images6" src="https://github.com/user-attachments/assets/802477c8-3880-49fa-863f-0ea86362b3d1" />

