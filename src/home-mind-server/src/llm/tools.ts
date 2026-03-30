import { TOOL_DEFINITIONS, toAnthropicTools } from "./tool-definitions.js";

const haTools = toAnthropicTools(TOOL_DEFINITIONS);

const enableWebSearch = process.env.ENABLE_WEB_SEARCH === "true";

const webSearchToolDef = {
  name: "web_search",
  description: "Search the web for current information, news, weather, or anything not related to the smart home. Use this when the user asks about news, current events, general knowledge that requires up-to-date info, or anything you don't know.",
  input_schema: {
    type: "object" as const,
    properties: {
      query: {
        type: "string",
        description: "The search query",
      },
    },
    required: ["query"],
  },
};

export const HA_TOOLS = enableWebSearch ? [...haTools, webSearchToolDef] : haTools;
