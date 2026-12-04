import { defineMcp } from "@lovable.dev/mcp-js";
import getServices from "./tools/get-services";
import getPricing from "./tools/get-pricing";
import getProcess from "./tools/get-process";
import submitContactEnquiry from "./tools/submit-contact-enquiry";

export default defineMcp({
  name: "pirans-web-co-mcp",
  title: "Piran's Web Co.",
  version: "0.2.0",
  instructions:
    "Public MCP server for Piran's Web Co., a UK studio that designs new websites, redesigns existing ones and builds custom software for small businesses. Use `get_services`, `get_pricing`, and `get_process` to describe what the studio offers, and `submit_contact_enquiry` to send a project enquiry, which gets a reply within one working day.",
  tools: [getServices, getPricing, getProcess, submitContactEnquiry],
});
