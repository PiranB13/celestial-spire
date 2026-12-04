import { defineTool } from "@lovable.dev/mcp-js";

const steps = [
  { step: 1, name: "Free 15-minute call", description: "Talk through the business and what is needed; get honest advice." },
  { step: 2, name: "Fixed quote & plan", description: "Written scope, fixed price and launch date within one working day. 50% deposit books the slot." },
  { step: 3, name: "Design & build", description: "Design shared early for feedback, then built with regular previews. Usually 1–3 weeks." },
  { step: 4, name: "Launch & look after", description: "Tested on real devices, launched, connected to Google, with support included after launch." },
];

export default defineTool({
  name: "get_process",
  title: "Get delivery process",
  description: "Return the 4-step process Piran's Web Co. uses for every project.",
  inputSchema: {},
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: () => ({
    content: [{ type: "text", text: JSON.stringify(steps, null, 2) }],
    structuredContent: { steps },
  }),
});
