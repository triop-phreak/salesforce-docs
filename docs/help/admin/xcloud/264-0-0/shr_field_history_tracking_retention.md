---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 13b8f6bef998ee1f23b2a75f1a06932fc3c072662b6acaa49fc283af86a8a26f
title: Field History Tracking Retention Control
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shr_field_history_tracking_retention.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shr_field_history_tracking_retention.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d3b2c16ffef1d3e1e33d29d38eaef2d11b83249d2becbaab266789d574e32609
description: Extends standard 18-month Field History Tracking retention through external archiving or Field Audit Trail upgrade, to support long-term auditability of critical data changes for compliance requirements.
products:
  - Security
release: "264"
---
# Field History Tracking Retention Control

Extends standard 18-month Field History Tracking retention through external archiving or Field Audit Trail upgrade, to support long-term auditability of critical data changes for compliance requirements.

## Control Name

Field History Tracking Retention

## Control Overview

Extends standard 18-month Field History Tracking retention through external archiving or Field Audit Trail upgrade, to support long-term auditability of critical data changes for compliance requirements.

## Description

Native Field History Tracking automatically purges data after 18 months; companies must implement export-to-S3/SIEM processes or purchase Field Audit Trail add-on for 10-year retention on up to 60 fields across key objects.

## Recommended Configuration

Define Archival Retention policy in Field History Tracking - at least 1 year; schedule weekly CSV exports via Data Loader or implement Field Audit Trail for automatic 10-year Big Object storage.

## Security Impact

Preserves complete data modification history for forensic analysis, regulatory audits, and insider threat investigations beyond Salesforce's native 18-month limitation.

## Business Impact

Meets long-term retention mandates (HIPAA 6yr, SOX 7yr, GDPR 2yr+), eliminates manual archiving processes, and provides defensible audit evidence without third-party tools.

## Security Risk If Not Configured

Insufficient retention for field history tracking data creates gaps in audit trails after 18 months, violating compliance requirements and hindering historical incident investigations.

## Threat Scenarios

Auditors discover missing field history beyond 18 months during compliance reviews; historical insider tampering or data manipulation cannot be reconstructed; regulators issue findings for inadequate retention controls.

## Estimated CVSS Score Range

High (7.0–8.9).

## Risk Impact Considerations

Retention needs vary by regulation (1–10 years); Field Audit Trail storage costs scale with field count and change frequency; exports require secure external storage.

## Higher Risk When

Regulated industries (financial, healthcare), high-value transactional data, frequent field changes on PII-containing objects, or external audit requirements exceeding 18 months.

## Low Risk When

Non-regulated environments, read-only data, infrequent updates, or comprehensive Event Monitoring providing alternative audit trail coverage.

## Business and Integration Considerations

Field Audit Trail preferred over manual exports for automation and tamper-proof storage; test restore processes annually.

## Security Health Review Guidance

Strongly recommended.

## Who Is Impacted

Compliance managers, internal/external auditors, legal teams managing retention schedules, Salesforce admins implementing archival processes.

#### See Also

- [Field History Tracking Overview](https://help.salesforce.com/s/articleView?id=xcloud.tracking_field_history.htm&release=264.0.0&type=5 "Select certain fields to track and show field history in an object history list. When Field Audit Trail is turned off, Salesforce retains field history data for up to 18 months, and up to 24 months via the API. If Field Audit Trail is turned on, Salesforce retains field history data until you manually delete it. The retention values serve as reminders and field history data can be deleted at any time. Field history tracking data does not count against storage limits.")