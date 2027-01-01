---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2d1b9a1110cae7059cd88a891a6168e50dd1c6d4be8590e4a56f7853a99141db
title: View Event Log Data in Analytics Apps Control
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shr_view_event_log_data_in_analytics_apps.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shr_view_event_log_data_in_analytics_apps.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e8188d49a775a5012a10d1266a854b625cb88fef297f63c92f1cb98c2aa6f4dd
description: Enables Event Log Files (ELFs) and real-time event data to be queried and visualized directly within Salesforce Analytics (CRM Analytics/Einstein Analytics).
products:
  - Security
release: "264"
---
# View Event Log Data in Analytics Apps Control

Enables Event Log Files (ELFs) and real-time event data to be queried and visualized directly within Salesforce Analytics (CRM Analytics/Einstein Analytics).

## Control Name

Event Monitoring Settings (Enable 'View event log data in analytics apps').

## Control Overview

Enables Event Log Files (ELFs) and real-time event data to be queried and visualized directly within Salesforce Analytics (CRM Analytics/Einstein Analytics), providing native dashboards for security monitoring without external exports.

## Description

When enabled, permitted users can create lenses, dashboards, and datasets from event data (login events, report exports, API calls) stored in Big Objects. Supports real-time streaming events for anomaly detection and historical analysis up to 1-24 months depending on retention.

## Recommended Configuration

Enable 'View event log data in analytics apps' in Setup>Event Monitoring Settings; assign "View Event Log Files in Analytics" permission to security analysts and integrate with Shield Platform Event Log files for full coverage.

## Security Impact

Provides centralized visibility into user behaviors, login patterns, and data access without leaving Salesforce, enabling proactive threat hunting and compliance reporting through native BI tools.

## Business Impact

Accelerates security investigations with point-and-click analytics, reduces SIEM integration costs, and empowers analysts without deep SQL/Event Log expertise to monitor org health.

## Security Risk If Not Configured

Disabled analytics for event log data for security monitoring leaves critical user activity data siloed in raw files, inaccessible for real-time analysis or visualization.

## Threat Scenarios

Misconfigured or disabled event monitoring fails to capture user activity, preventing detection of suspicious behavior and security incidents like unusual data exports, privilege escalations, or brute-force login attempts.

## Estimated CVSS Score Range

High (7.0–8.9).

## Risk Impact Considerations

Value scales with user count and data sensitivity; storage costs for long-term retention must be balanced against monitoring needs.

## Higher Risk When

Large user bases, external sharing enabled, frequent API integrations, or regulated industries requiring continuous user activity monitoring.

## Low Risk When

Small internal teams, minimal external access, supplemented by native Login History and robust MFA enforcement.

## Business and Integration Considerations

Requires CRM Analytics license and Event Monitoring add-on; test with sample datasets before production dashboards.

## Security Health Review Guidance

Strongly recommended.

## Who Is Impacted

SecOps analysts, compliance officers, Salesforce admins building security dashboards, and auditors requiring user activity reports.

#### See Also

- [View Event Log Data in Analytics Apps](https://help.salesforce.com/s/articleView?id=xcloud.real_time_em_elo_analytics.htm&type=5&language=en_US)