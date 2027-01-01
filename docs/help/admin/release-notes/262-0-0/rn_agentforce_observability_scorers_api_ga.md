---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 29df51925309f9bb6a32c8c89e705e8a679c0fa878a69e1d8d19c5446c12f35e
title: "Agentforce Observability: Create Scorers via API, Interaction-Level Metrics, SOMA and Voice Session Trace Additions, Changes to Billing and Consumption"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_agentforce_observability_scorers_api_ga.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_agentforce_observability_scorers_api_ga.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 05edb7feec743b4ee9180f1e9e3b4d72607ea8543e7affccda118b94d0a5c3c8
description: Custom scorers are now generally available (GA) via API. The Session & Intents view has new columns that showcase Scorers and Error data. Session Tracing includes more granular multi-agent and metrics' breakdown. This release also provides new service level metrics to better gauge your agent's interaction with customers and how they affect your credit usage and billing.
products:
  - Cross Cloud
release: "262"
---
# Agentforce Observability: Create Scorers via API, Interaction-Level Metrics, SOMA and Voice Session Trace Additions, Changes to Billing and Consumption

Custom scorers are now generally available (GA) via API. The Session & Intents view has new columns that showcase Scorers and Error data. Session Tracing includes more granular multi-agent and metrics' breakdown. This release also provides new service level metrics to better gauge your agent's interaction with customers and how they affect your credit usage and billing.

**Where:** This change applies to Agentforce Studio and via API.

**When:** This change is available starting the week of July 6, 2026.

**Who:** This change applies to Agentforce users using Salesforce Enterprise, Performance, and Unlimited editions.

**Why:** These enhancements provide comprehensive visibility into agent performance, enabling more effective quality control and more granularity into sessions flows.

- **Custom Scorers API (GA):** Create, edit, and activate custom scorers across multiple agents sessions [via API](https://developer.salesforce.com/docs/ai/agentforce/guide/testing-api-custom-scorers.html).
- **Consumption & Billing:** Queries processed through Analytics no longer consume Data Cloud credits. Additionally, the calculated field for total Flex Credits accurately tracks credit consumption for text-based sessions to ensure credit usage reflects actual agent consumption patterns.
- **Insights Page Retirement:** The Insights page is officially retired.
- **Interaction-Level Metrics:** A new tab including Trust and RAG metrics was added to the interaction level view.

![Interaction level view showing Trust and RAG metrics tab with Instruction Adherence Rate, Context Relevance Score, Toxicity Score, Answer Relevance Score, and Answer Faithfulness Score](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/analytics/agentforce_observability_interaction_level_metrics.png)

- **Multi-Agent View in Session Tracing (SOMA):** The session trace now includes visibility into which agents handled each intent, displaying the connected/sub-agent name and session ID for each intent, and the handover of actions from orchestrator agent to connected agents.
- **Sessions & Intents View:** Added columns to present error status and type (system problems, API failures, or agent logic), as well as custom scorers applied to sessions and their outputs. Simply filter and customize your view.
- **Agent Service-Level Metrics Added:** Response Time Tracking (agent responsiveness in less than 60 seconds) and Agent Response Latency, measured in milliseconds from the end of the user message until the first token of the agent response.
- **Voice Sessions:** Scope includes audio-text synchronization of audio playback to transcript and new metrics including **Agent Talk Ratio** (calculate the net speaking time of the agent versus customer, with silences excluded).
- **Task Resolution:** Calculated per conversation turn instead of only at session end. You'll see the most recent resolution status for each turn.

SEE ALSO | _Salesforce Help_: [Set Up Agent Optimization](https://help.salesforce.com/s/articleView?id=ai.generative_ai_optimize_setup.htm&language=en_US), [Scorers and Custom Scorers](https://help.salesforce.com/s/articleView?id=ai.generative_ai_optimize_scorers.htm&language=en_US), [Data Model and Calculated Fields for Agent Analytics](https://help.salesforce.com/s/articleView?id=ai.generative_ai_agent_analytics_data_model.htm&language=en_US) | _Salesforce Developers_: [Custom Scorers API](https://developer.salesforce.com/docs/ai/agentforce/guide/testing-api-custom-scorers.html)