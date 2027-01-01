---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b14cfb483a1d67825b30905c39f89aab78d728652f511bf3b9cc6fe75e2bd0a6
title: Trace What an Agent Did (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/headless_toolkit_app_trace_what_an_agent_did.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_trace_what_an_agent_did.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bbee6d3edee5bed8106e6f7a4e8df7e7b22ae11d034627e656d325b829ac6370
description: Open the activity dashboard to find an agent's interactions and trace the steps it took to arrive at its response. Review aggregate summary metrics, such as your overall trace error rate, or use the filters to see detailed information about specific traces and spans.
products:
  - Salesforce Platform
release: "264"
---
# Trace What an Agent Did (Beta)

Open the activity dashboard to find an agent's interactions and trace the steps it took to arrive at its response. Review aggregate summary metrics, such as your overall trace error rate, or use the filters to see detailed information about specific traces and spans.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Lightning Experience</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Starter Suite</strong>, <strong>Pro Suite</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, <strong>Core</strong>, <strong>Advanced</strong>, and <strong>Max</strong> Editions. Also available with an upgrade in <strong>Professional</strong> and <strong>Performance</strong> Editions.</td></tr></tbody></table>

## Open the Dashboard

1. Click the App Launcher and search for Headless Toolkit App.
2. Click the app to open the dashboard.
3. From the sidebar menu, select Agent Tracing (Beta).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-headless_toolkit_app-264-0-0-production-enus/28d5643e-d4f6-41fe-93dd-afc89dcd203f/images/icon_note.png)

Note Don't worry if agent interaction spans don't appear in your dashboard right away. A slight delay is expected, and collection can take up to 30 minutes.

## Get a Quick Health Check

Review the summary tiles at the top of the dashboard to spot system-wide anomalies before drilling into individual interactions.

  
| Tile | What It Shows | What to Look For |
| --- | --- | --- |
| Active Agents | The number of agents that sent traces in the last 30 days. | The number matches the agents that you expect. If an agent is missing, check its registration in **Agent Identity**. |
| Request Rate | The requests per minute your agents send. | A steady rate that fits how your team uses the agent. A sudden spike or drop needs a closer look. |
| P95 Latency | The time, in milliseconds, that 95% of requests finish within. | A stable time across days. A rising time suggests slower responses for your users. |
| Error Rate | The percentage of traces that ended with an error over the 30-day window. | A low, stable rate. A rising rate means that you should review the errors. |

Click the agent or service name to filter specific issues:

- **Service breakdown:** Shows which services your agents' traces ran in. A trace can run in more than one service, so the counts can add up to more than the total. Select a service to filter traces. Here are all available services:
    - APEX
    - API
    - Atlas Reasoning Engine
    - Atlas Service
    - Flow
    - Invocable Action
    - Prompt Template
    - Salesforce Hosted MCP Servers
- **Status breakdown:** Shows the share of traces that finished OK and the share that ended in an error. Select **Error** to see only the failed traces.
- **Top Agents and Users:** Lists the agents and users that generate the most traces. Select a name to filter. Look for an agent or user with far more traces than the others, or a name you don't expect.

## Agent Traces

The main area of the dashboard shows individual traces, each representing one agent turn. Click the Trace ID or View link to open the waterfall view for a specific trace. Use the filter bar to narrow traces by timeframe, user, agent, service, operation, errors, and much more. To find a single trace, search by trace ID or use a custom filter range.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-headless_toolkit_app-264-0-0-production-enus/28d5643e-d4f6-41fe-93dd-afc89dcd203f/images/icon_note.png)

Note By default, the User and Error Status filters are set for the Traces table.

## Trace the Steps an Agent Took

The waterfall view displays every span in the trace chronologically, with indentation that reflects parent-child nesting. In this view, you can see:

- Which steps triggered others.
- The duration of each step.
- Whether any step returned an error.

Select an individual span to open a detail panel showing that span's attributes—key-value metadata that describes the operation.

## The Spans of Agent Activity

The exact sequence of spans in a trace depends on the agent's actions.

 
| Agent Activity | Example Spans |
| --- | --- |
| Ran Apex | `run.invokeActions.APEX` |
| Ran a Flow | `run.invokeActions.FLOW` |
| Resolved a prompt template | `run.invokeActions.PROMPT_GENERATIONS` |
| Retrieved knowledge (RAG) | `run.invokeActions.STREAM_KNOWLEDGE_SEARCH` |
| Called a REST or SOAP API | `run.invokeActions.REST` |