import { defineTool } from "@lovable.dev/mcp-js";

const services = [
  {
    title: "New websites",
    from: "£395",
    description:
      "Custom-designed websites planned around the business, built to load fast and rank on Google, and easy for the owner to update.",
    features: ["Custom design, never a template", "Edit it yourself afterwards", "Google-ready from day one", "Working contact forms"],
  },
  {
    title: "Website redesigns",
    from: "£395",
    description:
      "Rebuilds of dated, slow or under-performing sites, with content migrated and redirects set up so existing Google rankings are kept.",
    features: ["Free review of the current site", "Content moved over", "Redirects to protect rankings", "Faster, clearer, more enquiries"],
  },
  {
    title: "Custom software",
    from: "£1,495",
    description:
      "Booking systems, online shops, client portals, directories, review platforms, dashboards and internal tools built around how the business works.",
    features: ["Logins, roles and secure data", "Card payments and bookings", "Integrations with existing tools", "No per-user platform fees"],
  },
];

export default defineTool({
  name: "get_services",
  title: "Get services",
  description: "List the website, redesign and custom software services offered by Piran's Web Co.",
  inputSchema: {},
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: () => ({
    content: [{ type: "text", text: JSON.stringify(services, null, 2) }],
    structuredContent: { services },
  }),
});
