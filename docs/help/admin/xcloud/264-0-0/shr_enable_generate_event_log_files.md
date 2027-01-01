---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e30a77f034855c024d826b2f3d3e624de48b82e47027c2ebc20c54448103999e
title: Enable Generate Event Log Files Control
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shr_enable_generate_event_log_files.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shr_enable_generate_event_log_files.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fe0e7775c8cac124e0c0e5d820f5552f5aab2268e9b7a36039dce514e3118714
description: Foundational setting that activates generation of detailed Event Log Files (ELFs) capturing comprehensive user and system activity across the org for security monitoring, compliance, and forensic analysis.
products:
  - Security
release: "264"
---
# Enable Generate Event Log Files Control

Foundational setting that activates generation of detailed Event Log Files (ELFs) capturing comprehensive user and system activity across the org for security monitoring, compliance, and forensic analysis.

## Control Name

Event Monitoring Settings (Enable 'Generate event log files')

## Control Overview

Foundational setting that activates generation of detailed Event Log Files (ELFs) capturing comprehensive user and system activity across the org for security monitoring, compliance, and forensic analysis.

## Description

When **Generate event log files** is turned on in the Event Monitoring Settings Setup page, Salesforce begins logging 50+ event types (URI, API, LoginGeo, ReportEvent, BulkDataServicesEvent, and so on) to Big Objects with retention up to 1-24 months; prerequisite for analytics, streaming, and external SIEM integration.

## Recommended Configuration

Turn on **Generate event log files** as the first step in any Event Monitoring deployment (requires Shield/Event Monitoring add-on license).

## Security Impact

Provides complete visibility into all user actions, data access patterns, and system events, enabling detection of insider threats, brute force attacks, anomalous exports, and configuration abuse.

## Business Impact

Establishes org-wide security telemetry foundation supporting SIEM integration, UEBA, compliance reporting, and operational analytics without third-party data exports.

## Security Risk If Not Configured

Disabled generation of security event logs for the org eliminates the primary detection capability for user behavior monitoring and incident response.

## Threat Scenarios

Complete blind spot to malicious insider activity, privilege abuse, data exfiltration via reports/APIs, account compromise indicators, and reconnaissance patterns; attackers operate undetected.

## Estimated CVSS Score Range

Critical (9.0–10.0).

## Risk Impact Considerations

No mitigation substitutes for ELFs. Impact scales exponentially with user count, external access, and regulated data; storage costs manageable vs. breach and compliance failure costs.

## Higher Risk When

External users and portals are enabled, high-value data (PHI, PII, financial), API-heavy integrations, or history of security incidents requiring forensic reconstruction.

## Low Risk When

Single small internal admin team with no external access and simple configuration; even then, recommended for baseline visibility.

## Business and Integration Considerations

Enable immediately upon acquiring an Event Monitoring license. Plan Big Object storage and downstream consumer permissions before activation.

## Security Health Review Guidance

Must have.

## Who Is Impacted

All Salesforce users (internal and external), security operations, compliance teams, auditors, and any systems consuming event data via API/export.

#### See Also

- [Generate Event Log Files](https://help.salesforce.com/s/articleView?id=release-notes.rn_security_em_generate_event_log_files.htm&release=244&type=5&language=en_US)