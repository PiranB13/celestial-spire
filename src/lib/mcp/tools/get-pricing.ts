import { defineTool } from "@lovable.dev/mcp-js";
import { tiers, carePlans, addOns } from "../../../config/site";

export default defineTool({
  name: "get_pricing",
  title: "Get pricing",
  description:
    "List Piran's Web Co. packages with fixed prices in GBP, plus optional monthly care plans and add-ons. Every project gets a written fixed quote before work starts.",
  inputSchema: {},
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: () => {
    const data = {
      currency: "GBP",
      packages: tiers.map((t) => ({
        name: t.name,
        priceGBP: t.price,
        priceIsStartingPoint: Boolean(t.from),
        summary: t.summary,
        bestFor: t.bestFor,
        timeline: t.timeline,
        features: t.features,
        mostPopular: Boolean(t.popular),
      })),
      carePlansMonthly: carePlans.map((c) => ({ name: c.name, priceGBPPerMonth: c.price, features: c.features })),
      addOns: addOns.map((a) => ({ name: a.name, priceGBP: a.price, description: a.description })),
      paymentTerms: "50% deposit to book, 50% at launch.",
    };
    return {
      content: [{ type: "text", text: JSON.stringify(data, null, 2) }],
      structuredContent: data,
    };
  },
});
