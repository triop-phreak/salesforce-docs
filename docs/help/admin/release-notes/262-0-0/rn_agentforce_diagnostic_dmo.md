---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d6b4a97a5380eb52d1340af00ea47c7b968755f36588e0b1c198eb979ab20008
title: Enhanced Logging for Agent Sessions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_agentforce_diagnostic_dmo.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_agentforce_diagnostic_dmo.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 14b0a0c56afeb1a8869b1fcb1853a7ec994144308a58f0be721aea10280312a3
description: Introducing AiAgentSessionLog, a comprehensive logging data model that captures all notable events emitted during AI agent sessions. AiAgentSessionLog provides a unified way to track informational, warning, debug, and error-level events across your AI solutions. Analyze run-time behavior, troubleshoot failures, and trace issues across single-agent and multi-agent flows.
products:
  - Cross Cloud
release: "262"
---
# Enhanced Logging for Agent Sessions

Introducing AiAgentSessionLog, a comprehensive logging data model that captures all notable events emitted during AI agent sessions. AiAgentSessionLog provides a unified way to track informational, warning, debug, and error-level events across your AI solutions. Analyze run-time behavior, troubleshoot failures, and trace issues across single-agent and multi-agent flows.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions with Foundations or Agentforce 1 editions.

**When:** AiAgentSessionLog is available starting the week of August 3, 2026.

**How:** When released, the AiAgentSessionLog data model is provisioned in your org automatically if:

- you have Agentforce Session Tracing turned on in your org, or
- you turn on Agentforce Session Tracing.

#### See Also

- [_Salesforce Help_: Data Model for Agentforce Log Events](https://help.salesforce.com/s/articleView?id=ai.agentforce_diagnostic_data_model.htm&type=5&language=en_US)