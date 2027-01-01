---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ed2ab00a459d3f619022e38ada97b47bc9aabb56d2d646e2a761b5253073b3dd
title: Understand Agentforce Observability KPIs and Tools
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agentforce_understand_observability_kpis_and_tools.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agentforce_understand_observability_kpis_and_tools.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 42d305c79f3f2b54343ca5703809488b06aceb8a22f0d1e597e8df6ba3fdc54a
description: Observability isn't a single tool. It's a layered toolchain that includes infrastructure that captures agent activity, development tools to test your agent pre-deployment, and monitoring tools that surface trends and session-level details after deployment.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Understand Agentforce Observability KPIs and Tools

Observability isn't a single tool. It's a layered toolchain that includes infrastructure that captures agent activity, development tools to test your agent pre-deployment, and monitoring tools that surface trends and session-level details after deployment.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;release=264.0.0&amp;type=5" title="Learn about agent types and default templates for specific clouds and common use cases.">Required add-on licenses vary by agent type.</a></td></tr></tbody></table>

Knowing which layer does what is what keeps your agent observable from build through production. This article maps the full toolchain, and each section links to more detail.

## Infrastructure

Before any observability tool can show or process data, they need the underlying agent telemetry infrastructure. Enable these tools so that the rest of the toolchain has data to work with.

  
| Tool | Where it appears | Description |
| --- | --- | --- |
| [Agentforce Session Tracing](https://help.salesforce.com/s/articleView?id=ai.agentforce_session_tracing.htm&type=5&language=en_US) | Setup → Agentforce → Agentforce Session Tracing | Captures every turn, reasoning step, action, and message for every agent session. This must be enabled before any other observability tool has data. |
| [Agent Platform Tracing](https://help.salesforce.com/s/articleView?id=ai.generative_ai_platform_trace.htm&type=5&language=en_US) | Setup → Quick Find → Einstein Generative AI → Einstein Audit, Analytics, and Monitoring Setup → Agent Platform Tracing toggle | Captures service-level telemetry across Atlas reasoning engine, Apex, Flows, Prompt Builder, Invocable Actions, AI Gateway, LLM Gateway, and DC Query Federator. |
| [Audit and Feedback](https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback_enable.htm&type=5&language=en_US) | Setup → Quick Find → Einstein Audit → Einstein Audit, Analytics, and Monitoring Setup | Captures LLM inputs/outputs, retrieval quality data, trust evaluations, guardrail outputs, and user feedback signals. Powers the Quality Scores and Trust in Agent Analytics. |
| [Knowledge/RAG Quality Data and Metrics](https://help.salesforce.com/s/articleView?id=ai.generative_ai_monitor_retrieval_setup.htm&type=5&language=en_US) | Setup → Quick Find → Einstein Audit → Einstein Audit, Analytics, and Monitoring Setup → Knowledge/RAG Quality Data and Metrics | Scores retrieval quality like Answer Faithfulness, Answer Relevance, Context Relevance, processed via the Audit and Feedback pipeline. Powers the retrieval metrics in the Quality Scores. |
| [Trust Layer](https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_setup.htm&type=5&language=en_US) | Setup → Quick Find → Einstein → Einstein Trust Layer | Scores instruction adherence and toxicity derived from LLM Gateway outputs, processed via the Audit and Feedback pipeline. Powers the Trust metrics in Agent Analytics. |

Drill down into each of these tools in [Agentforce Observability Infrastructure](https://help.salesforce.com/s/articleView?id=ai.agentforce_observability_infrastructure.htm&release=264.0.0&type=5 "Before any observability tool can show or process data, the underlying agent telemetry infrastructure must be enabled and collecting activity data in Data 360.").

## Build & Test

Build & Test tools let you observe agent behavior during development, before production traffic exists.

  
| Tool | Where it appears | Description |
| --- | --- | --- |
| [Agentforce Builder](https://help.salesforce.com/s/articleView?id=ai.agent_preview_and_test.htm&type=5&language=en_US) | Agentforce Studio → Builder | The primary workspace for iterative agent development and testing. Run conversations in Simulate mode without writing data, or Live Test mode against real data end-to-end. |
| [Interaction Summary](https://help.salesforce.com/s/articleView?id=ai.agent_test_in_builder.htm&type=5&language=en_US) | Agentforce Studio → Builder → Preview panel | Shows subagent selection, action execution, and reasoning for a test conversation. Drill into any item for step-by-step timing and subagent transitions. |
| [Testing Center](https://help.salesforce.com/s/articleView?id=ai.agent_studio_testing_center_setup_tests.htm&type=5&language=en_US) | Agentforce Studio → Agentforce Testing Center | Batch evaluation of knowledge retrieval, subagent and action selection, and task resolution, before deployment. Generates and scores utterances in a test suite using default, quality, and custom scorers. Custom scorers surface post-deployment in Agent Analytics. |

Drill down into each of these tools in [Build and Test Observability Tools](https://help.salesforce.com/s/articleView?id=ai.agentforce_observability_build_test_tools.htm&release=264.0.0&type=5 "Build and Test tools let you observe agent behavior during development, before production traffic exists. Testing in Agentforce Builder enables you to iterate quickly on individual conversations, while Testing Center automates testing at scale.").

## Observe

Once your agent is deployed, the Observe phase tools track trends across all sessions, so you can investigate specific conversations and drill into step-level detail.

  
| Tool | Where it appears | Description |
| --- | --- | --- |
| [Agent Analytics](https://help.salesforce.com/s/articleView?id=ai.generative_ai_agent_analytics_setup.htm&type=5&language=en_US) | Agentforce Studio → Observe & Optimize → Analytics | Aggregates performance data across all sessions and surfaces trends by outcome area in Tableau Next dashboards. Tabs vary by agent type and cover effectiveness, usage, quality, health, trust, and voice. |
| [Sessions & Intents](https://help.salesforce.com/s/articleView?id=ai.generative_ai_optimize_use.htm&type=5&language=en_US) | Agentforce Studio → Observe & Optimize → Sessions & Intents | Individual session view with filtering by intent, outcome, and quality score. Processed Sessions include intent clustering and quality scores; Unprocessed Sessions are available immediately. |
| Interaction Summary | Agentforce Studio → Observe & Optimize → Sessions & Intents session detail | Structured breakdown of a selected intent showing subagents triggered, actions triggered, quality score, and LLM-generated quality score reasoning. |
| Trace | Agentforce Studio → Observe & Optimize → Sessions & Intents session detail | Time-ordered record of every processing step with per-step timing and error text. Available immediately, including for sessions still being processed. |
| [Agent Health](https://help.salesforce.com/s/articleView?id=ai.agent_monitor_health.htm&type=5&language=en_US) | Agentforce Studio → Alerts | Create alerts and set thresholds so that you’re notified when agent activity breaches acceptable levels. |
| [Monitor Agent Guardrails](https://help.salesforce.com/s/articleView?id=ai.agent_guardrails_monitor.htm&type=5&language=en_US) | Agentforce Studio → Observe & Optimize | Dedicated view for instruction adherence and task resolution trends, separate from the broader Analytics view. |
| [Monitor Your Voice Enabled Agent](https://help.salesforce.com/s/articleView?id=ai.monitor_voice_enabled_agents.htm&type=5&language=en_US) | Agentforce tab in Omni Supervisor (Service Cloud console) | Near real-time supervisor view of active voice calls with live transcripts. |
| [Data 360 Query Editor](https://help.salesforce.com/s/articleView?id=data.c360_a_query_data_in_dc.htm&type=5&language=en_US) | Data 360 → Queries | Direct SQL access to all four underlying data layers for custom aggregations, cross-object joins, and analysis that the product UI doesn't surface. |

Drill down into each of these tools in [Observe Phase Observability Tools](https://help.salesforce.com/s/articleView?id=ai.agentforce_observability_observe_phase_tools.htm&release=264.0.0&type=5 "Once your agent is deployed, observability shifts from controlled evaluation to live monitoring. This phase focuses on identifying and tracking trends across all sessions, investigating specific conversations, and drill into exactly what happened at the step level.").

The toolchain works best in sequence. Start with Infrastructure to ensure data is flowing, use Build & Test to catch issues before deployment, and use Observe to track performance and investigate after deployment.