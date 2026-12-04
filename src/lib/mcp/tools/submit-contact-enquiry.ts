import { defineTool } from "@lovable.dev/mcp-js";
import { z } from "zod";

export default defineTool({
  name: "submit_contact_enquiry",
  title: "Submit contact enquiry",
  description:
    "Send a project enquiry to Piran's Web Co. Replies come within one working day with advice, a fixed price and a launch date.",
  inputSchema: {
    name: z.string().trim().min(1).max(100).describe("Full name of the person enquiring."),
    email: z.string().trim().email().max(255).describe("Reply-to email address."),
    industry: z.string().trim().max(100).optional().describe("Industry or type of business."),
    budget: z
      .enum(["Starter — £395", "Business — £795", "Shop & Booking — £1,495", "Custom Software — from £2,500", "Not sure yet"])
      .optional()
      .describe("Package the enquirer is interested in."),
    message: z
      .string()
      .trim()
      .max(1000)
      .optional()
      .describe("What you are building, timelines, and anything else that helps us quote."),
  },
  annotations: { readOnlyHint: false, destructiveHint: false, idempotentHint: false, openWorldHint: true },
  handler: async (input) => {
    const env = (globalThis as { Deno?: { env: { get(key: string): string | undefined } } }).Deno?.env;
    const supabaseUrl = env?.get("SUPABASE_URL");
    const anonKey = env?.get("SUPABASE_ANON_KEY") ?? env?.get("SUPABASE_PUBLISHABLE_KEY");
    if (!supabaseUrl || !anonKey) {
      return {
        content: [{ type: "text", text: "Contact form is not available right now." }],
        isError: true,
      };
    }
    try {
      const res = await fetch(`${supabaseUrl}/functions/v1/send-contact-email`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${anonKey}`,
          apikey: anonKey,
        },
        body: JSON.stringify(input),
      });
      if (!res.ok) {
        const text = await res.text();
        return {
          content: [{ type: "text", text: `Failed to submit enquiry: ${res.status} ${text}` }],
          isError: true,
        };
      }
      return {
        content: [
          {
            type: "text",
            text: `Enquiry submitted for ${input.name} <${input.email}>. Expect a reply within one working day.`,
          },
        ],
        structuredContent: { ok: true },
      };
    } catch (err) {
      return {
        content: [{ type: "text", text: `Failed to submit enquiry: ${(err as Error).message}` }],
        isError: true,
      };
    }
  },
});
