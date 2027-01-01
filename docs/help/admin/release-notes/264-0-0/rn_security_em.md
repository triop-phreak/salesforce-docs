---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6d44cd02229af3eaf28d72bbf7a42b9248eb0bd8d92dbe0c18def8041a600e96
title: Event Monitoring
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_security_em.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_security_em.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6c6568f751a4521541cbda307cab716e21a00290df149cfcf2dd9e46a1c904b1
description: Pinpoint conflicting records and transactions with the RowLock event type.
products:
  - Cross Cloud
release: "264"
---
# Event Monitoring

Pinpoint conflicting records and transactions with the RowLock event type.

- **[LoginAnomalyEvent Upgraded Detection Model](https://help.salesforce.com/s/articleView?id=release-notes.rn_security_em_loginanomalyevent_upgraded_detect_model.htm&release=264.0.0&type=5)**  
    The LoginAnomaly real-time event now uses an upgraded detection model that produces more concise results. Detected anomalies return a more compact JSON payload and use a wider scoring scale.
- **[Manage Transaction Security Policies Conversationally with Headless 360](https://help.salesforce.com/s/articleView?id=release-notes.rn_security_em_manage_tsp_headless_skill.htm&release=264.0.0&type=5)**  
    Bring Transaction Security Policies (TSPs) into the agentic era with a new Headless 360 skill that transforms how admins configure and manage real-time security controls. Instead of navigating Setup and manually configuring rules, admins can use natural language to discover existing policies, create Condition Builder policies alongside existing Apex-based policies, and edit, enable, and validate them—all through a conversational experience.
- **[Detect Unusual Data Access Patterns with Query Anomaly (Beta)](https://help.salesforce.com/s/articleView?id=release-notes.rn_security_em_query_anomaly.htm&release=264.0.0&type=5)**  
    Universal Anomaly Event now includes a Query Anomaly subtype. The event captures when data is accessed in a way that departs from typical behavior, such as querying from an unfamiliar network, or reaching objects they don’t normally touch. Each capture includes who was involved, where the access came from, what was accessed, and a plain-language summary of why it was flagged.
- **[Find and Fix Record Lock Contention with the RowLock Event Type](https://help.salesforce.com/s/articleView?id=release-notes.rn_security_em_rowlock_event_type.htm&release=264.0.0&type=5)**  
    Event Monitoring now logs a RowLock event every time a transaction fails with an `UNABLE_TO_LOCK_ROW` error, captured in full, with no sampling or aggregation. Use it to pinpoint records and see exactly which objects and transactions are colliding, so you can resolve lock contention faster.
- **[Track Automated Defense Actions with SecurityDefenseActionEvent](https://help.salesforce.com/s/articleView?id=release-notes.rn_security_em_securitydefense_event.htm&release=264.0.0&type=5)**  
    A new platform event and storage object capture each automated containment action that triggers in response to a security anomaly. SecurityDefenseActionEvent and SecurityDefenseActionEventStore are available in API version 69.0 and later.
- **[Track Agent Activity with Unified Observability](https://help.salesforce.com/s/articleView?id=release-notes.rn_security_em_unified_observability.htm&release=264.0.0&type=5)**  
    Centralize agent trace data collection and review by using the new Agent Observability Setup page. Instead of configuring each service individually, admins can select a Data Cloud data space for trace storage and turn on observability across the org with a single toggle.
- **[See More of What Your Agents Do with Four Newly Traced Services](https://help.salesforce.com/s/articleView?id=release-notes.rn_security_em_unified_observability_services.htm&release=264.0.0&type=5)**  
    Gain deeper visibility into agent interactions by tracking spans across four newly supported services: additional Apex entry points, record-triggered flows, Metadata API calls, and Tooling API calls. Spans from these services appear alongside the rest of an agent's trace, allowing you to follow an entire interaction from start to finish.
- **[Update Your Queries for New Span Attribute Names](https://help.salesforce.com/s/articleView?id=release-notes.rn_security_em_unified_observability_spans.htm&release=264.0.0&type=5)**  
    Unified Observability aligns span attribute names with new OpenTelemetry-inspired naming standards. To maintain uninterrupted tracking of agent trace data, review and update your existing Data Cloud queries and reports.