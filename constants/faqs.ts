export const faqs = [
  {
    question: "What makes CodeModo different from traditional tool calling?",
    answer:
      "Traditional tool calling (OpenAI functions, Anthropic tools, MCP) sends 2–4K tokens of schema bloat in every prompt and limits you to one tool call per LLM round-trip. CodeModo executes real TypeScript in a secure sandbox, giving you 75–98% token reduction, native loops/conditionals, and true composability. Use all your MCP servers without context rot.",
  },
  {
    question: "Do I need to modify my existing MCP servers?",
    answer:
      "No. CodeModo has zero modifications required for existing MCP servers. We query listTools() and auto-generate TypeScript wrappers on-demand. It's plug-and-play with any MCP server from the official registry or your custom implementations.",
  },
  {
    question: "How does the token reduction actually work?",
    answer:
      "Instead of sending tool schemas in every prompt (traditional approach), CodeModo loads schemas on-demand via import statements. Your agent writes TypeScript that executes in a sandbox, performs multiple tool calls locally, filters/processes data, and only returns the final result. 50 GitHub issues: 450K tokens → 8K tokens (98.2% reduction).",
  },
  {
    question: "What is the context rot problem and how does CodeModo fix it?",
    answer:
      "Context rot happens when tool schemas bloat your prompt, crowding out actual task context and degrading agent performance. CodeModo's progressive disclosure means schemas are loaded only when imported, not sent every time. Use dozens of MCP servers without polluting your prompt context.",
  },
  {
    question: "How does the LSP integration work?",
    answer:
      "CodeModo provides real Language Server Protocol integration: lsp.getDefinition(), lsp.findReferences(), lsp.getHover(), lsp.getDiagnostics(), and more. Get precise symbol information with tiny payloads instead of reading entire files. 95%+ token reduction on navigation and refactoring tasks.",
  },
  {
    question: "Can I really write loops and conditionals in my agent code?",
    answer:
      "Yes. Since CodeModo executes real TypeScript, you have native programming constructs: for loops, while loops, if/else conditions, try/catch error handling, and persistent state across turns via globalThis.cache. Complex multi-step workflows that required 10–100+ LLM round-trips now happen in one sandbox execution.",
  },
  {
    question: "What's the security model?",
    answer:
      "Code executes in E2B Firecracker microVMs—secure, isolated sandboxes with no network or filesystem escape. File-based IPC ensures tool calls go through secure channels. Plus, you maintain full control over what data your agents access. Agents only interact with tools you explicitly authorize.",
  },
  {
    question: "How does Git worktree orchestration work?",
    answer:
      "Spawn isolated sub-agents in separate git worktrees for parallel development. Each agent works on its own branch (feature/auth, feature/payment, bugfix/crash), then merge cleanly. Cursor-style orchestration enables large refactors and multi-feature development without stepping on toes.",
  },
  {
    question: "Is CodeModo a fork of Continue.dev?",
    answer:
      "Yes. CodeModo is a production-ready fork of Continue.dev that adds code execution mode, LSP integration, and git worktree orchestration. You get all the benefits of Continue (great UX, IDE integration) plus the power of real TypeScript execution.",
  },
];
