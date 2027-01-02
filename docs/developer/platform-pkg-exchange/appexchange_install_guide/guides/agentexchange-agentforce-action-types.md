---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0ce42a3def28bf68892f3b9ac1ee8a927dc632beb1207ab4fa1c3ab164b8a680
title: Agentforce Action Types on AgentExchange
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/appexchange_install_guide/guides/agentexchange-agentforce-action-types.md
canonical_url: https://developer.salesforce.com/docs/platform/appexchange-install-guide/guide/agentexchange-agentforce-action-types.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5f31bace44fc12898eebb9de341b404885029dd78055771147d02c55c73d5735
products:
  - AppExchange
---

# Agentforce Action Types on AgentExchange

Review the action types that appear on AgentExchange asset details pages and what each type does.

Each action in an AgentExchange subagent or app has a type. The type appears as a tab on a subagent's details page, such as Flows (3) or Apex (2), and as a label next to the action's name on the action's details page. The **Action Type** field in the **Action Contents Summary** shows the same label.

| Action type                       | What it does                                                                              |
| --------------------------------- | ----------------------------------------------------------------------------------------- |
| Apex                              | Runs custom Apex code for logic that's too complex for clicks.                            |
| API                               | Calls an external or internal API to exchange data.                                       |
| Aura Component                    | Runs Aura framework-based custom client-side logic to complete a task.                    |
| Commerce Action                   | Runs a storefront action, such as adding items to a cart.                                 |
| Customer Data Platform Prediction | Applies a Data 360 model to predict an outcome.                                           |
| Decision Table                    | Applies business rules to return a decision.                                              |
| Expression Set                    | Evaluates expressions to calculate a result.                                              |
| External Connector                | Connects to an external system through a connector.                                       |
| External Service                  | Calls an external service that's registered through an OpenAPI specification.             |
| Flow                              | Runs a visually built automation without writing code.                                    |
| Integration Procedure             | Runs an OmniStudio procedure to integrate data.                                           |
| MCP Tool Action                   | Exposes external tools and data to AI models.                                             |
| Platform MCP Tool                 | Exposes native platform tools to AI models.                                               |
| Predefined Query                  | Runs a predefined, reusable query to retrieve records.                                    |
| Prompt Template                   | Feeds context into a large language model to produce text, summaries, or recommendations. |
| Quick Action                      | Runs a standard or custom quick action.                                                   |
| Retriever                         | Searches indexed data to ground AI responses.                                             |
| Service Process                   | Runs a guided service catalog process.                                                    |
| Slack                             | Works with Slack channels and users without leaving Salesforce.                           |
| Standard Action                   | Runs a built-in Salesforce platform action.                                               |
