---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1e452b696ee0d44dd4c6e9dd85abee405502291bd63f53984fd50bac6f0b0a02
title: Investigate Agents Faster with Streamed Session Trace Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_agentforce_observability_stdm_streaming.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_agentforce_observability_stdm_streaming.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 122ecb43d23115a26e210bdd51120d762008069f5e992ffa9a6dc2ff274f226e
description: Agentforce Session Tracing data now arrives in Data 360 through streaming ingestion. The result? Wait time reduced from 15–20 minutes to as little as 30 seconds to 2 minutes. Alert notifications for monitored metrics arrive much more quickly. Resolve emerging agent issues sooner, before they become customer-facing incidents.
products:
  - Cross Cloud
release: "262"
---
# Investigate Agents Faster with Streamed Session Trace Data

Agentforce Session Tracing data now arrives in Data 360 through streaming ingestion. The result? Wait time reduced from 15–20 minutes to as little as 30 seconds to 2 minutes. Alert notifications for monitored metrics arrive much more quickly. Resolve emerging agent issues sooner, before they become customer-facing incidents.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer Editions with Foundations or Agentforce 1 Editions.

**When:** This change rolls out to production orgs in phases starting the week of August 17, 2026.

**How:** There's no setup required. During the switch, your org's batch data stream pauses for 5–15 minutes, and then Agentforce Session Tracing data begins arriving through the streaming path. Custom reports built on Agentforce Session Tracing data model objects (DMOs) work as before. If you previously built custom reports that directly query data lake objects (DLOs), re-point them to the corresponding DMOs instead.

#### See Also

- [Investigate Notifications](https://help.salesforce.com/s/articleView?id=ai.agent_monitor_health_notification.htm&type=5&language=en_US)
- [Agentforce Session Tracing](https://help.salesforce.com/s/articleView?id=ai.generative_ai_session_trace.htm&type=5&language=en_US)