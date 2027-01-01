---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 89f4c3f8c0135ddfb9c4197e8ec5509800a6215375e5bac181099cd1cee3dcd4
title: Event Manager Control
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shr_event_manager.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shr_event_manager.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 87786dafd367eb855d504cc7b000d5222b8ef4185987d294bdcefdcea0fb5cee
description: Central console to activate real-time storage and streaming for 50+ event types, enabling both historical analysis via Big Objects and immediate external consumption via Pub/Sub API for SIEM/security platforms.
products:
  - Security
release: "264"
---
# Event Manager Control

Central console to activate real-time storage and streaming for 50+ event types, enabling both historical analysis via Big Objects and immediate external consumption via Pub/Sub API for SIEM/security platforms.

## Control Name

Event Manager (Select 'Enable Storing' and/or 'Enable Streaming' to capture event data in Real-Time Event Monitoring).

## Control Overview

Central console to activate real-time storage and streaming for 50+ event types, enabling both historical analysis via Big Objects and immediate external consumption via Pub/Sub API for SIEM/security platforms.

## Description

Per-event toggle in Setup>Event Manager controls whether LoginEvent, ReportEvent, URIEvent, etc. populate Event Log Files (storing) or publish to streaming channels. Supports dual-mode for comprehensive coverage.

## Recommended Configuration

Select 'Event Manager' ->Select 'Enable Storing' and/or 'Enable Streaming' to capture event data in Real-Time Event Monitoring; enable both for critical events (Login, Report, API), streaming only for high-volume/low-retention needs.

## Security Impact

Delivers complete user activity telemetry to security tools in real time while preserving 1–24 months historical data for forensics; foundational for UEBA, threat hunting, and compliance.

## Business Impact

Eliminates polling/sync delays for external systems, enables live dashboards, and supports cost-optimized retention (stream high-volume, store selectively).

## Security Risk If Not Configured

Disabled streaming of real-time event data for monitoring creates detection gaps for time-sensitive threats like account compromise or data exfiltration in progress.

## Threat Scenarios

Disabled real-time monitoring prevents timely detection of security incidents and delays incident response; attackers complete bulk exports or privilege escalation before detection.

## Estimated CVSS Score Range

High (7.0–8.9).

## Risk Impact Considerations

Streaming adds minimal cost but high value; storage scales with activity volume; prioritize high-risk events first based on threat model.

## Higher Risk When

External/partner access enabled, API-heavy integrations, regulated data (PHI/PII), or existing SIEM expecting Salesforce RTEM feeds.

## Low Risk When

Internal users only, simple workflows, native Login History sufficient, no real-time external monitoring requirements.

## Business and Integration Considerations

Test streaming endpoints before production enablement; plan Big Object storage budgets for storing option.

## Security Health Review Guidance

Strongly recommended.

## Who Is Impacted

Security engineers configuring SIEM streams, analysts building dashboards, compliance teams requiring complete audit trails, integration architects.

#### See Also

- [Real-Time Event Monitoring Overview](https://help.salesforce.com/s/articleView?id=xcloud.real_time_event_monitoring_overview.htm&type=5&language=en_US)