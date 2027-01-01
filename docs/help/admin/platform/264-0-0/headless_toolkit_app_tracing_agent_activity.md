---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 32356d8e5f3ba862baea47c1bf18a89db6dbd170e4dcb7154d3a658f6f09b382
title: Tracing Agent Activity (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/headless_toolkit_app_tracing_agent_activity.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_tracing_agent_activity.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c4a7233926cc9d94826b8d99af007ac15454f55ea6ad21e4861c17016c239a92
description: Agent Tracing (Beta), part of the Headless Toolkit app, gives admins and developers detailed, OpenTelemetry-based trace data for Agentforce agents and registered third-party agents. Every time one of these agents invokes an action or an MCP tool in Salesforce, the system records the full sequence of steps and groups them into a single trace that you can review.
products:
  - Salesforce Platform
release: "264"
---
# Tracing Agent Activity (Beta)

Agent Tracing (Beta), part of the Headless Toolkit app, gives admins and developers detailed, OpenTelemetry-based trace data for Agentforce agents and registered third-party agents. Every time one of these agents invokes an action or an MCP tool in Salesforce, the system records the full sequence of steps and groups them into a single trace that you can review.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Lightning Experience</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Starter Suite</strong>, <strong>Pro Suite</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, <strong>Core</strong>, <strong>Advanced</strong>, and <strong>Max</strong> Editions. Also available with an upgrade in <strong>Professional</strong> and <strong>Performance</strong> Editions.</td></tr></tbody></table>

Each trace shows the order of operations, the duration, and originating service of each step, and any errors that the agent encountered. Use traces to diagnose why an agent responded slowly, returned an unexpected answer, or failed silently—without guesswork or manual instrumentation across multiple tools.

_Agent Tracing is a beta service that is subject to the Beta Services Terms at Agreements - Salesforce.com, if executed by Customer, and the Non-GA Credit Consumption terms in the Product Terms Directory. Use of this beta service consumes credits and is at the Customer’s sole discretion. By turning on this feature, you agree to the aforementioned terms._

## What's Included

Agent Tracing is built on two core concepts:

- **Trace:** One complete agentic transaction, representing a single turn in a conversation with an agent, an action, or an MCP invocation. Every trace has a unique trace ID that ties all related records together.
- **Span:** A single step within a trace, captured as its own record. Spans link to a parent span so you can reconstruct the full tree of operations and see which steps triggered others. For example, when an agent invokes an MCP tool, it can make several API requests, run Apex or a flow, or retrieve context from Agent Memory or the Agentic Context Engine.

Two more concepts appear throughout trace data:

- **Service name:** The system that produced a given span, such as Apex, Flow, Salesforce Hosted MCP, or the Atlas Reasoning Engine.
- **Operation name:** The specific action or tool invoked within that service.

Together, these fields help you quickly filter and interpret what an agent did.

## Use Cases

Use Agent Tracing to:

- Diagnose errors and understand why an agent interaction failed.
- Understand unexpected agent behavior or responses.
- Pinpoint performance bottlenecks, such as a slow step in a longer interaction.
- Verify that an agent stayed within its approved scope of access.
- Verify which user or agent accessed or modified specific data.