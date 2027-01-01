---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 849b20387d5cb26cea3b6f96a202b0f10f7e45798e61e1b0fb3d54429029fc0e
title: Daily Retention Store Cleanup Control
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shr_daily_retention_store_cleanup.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shr_daily_retention_store_cleanup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6667884a7aa37cf260d4f21edf0d37cf5fea9a486918fe90972f73904e54f751
description: Automatically purges expired records from the Retention Store daily, enforcing data minimization by removing data past its defined retention period from Privacy Center policies.
products:
  - Security
release: "264"
---
# Daily Retention Store Cleanup Control

Automatically purges expired records from the Retention Store daily, enforcing data minimization by removing data past its defined retention period from Privacy Center policies.

## Control Name

Daily Retention Store Cleanup (Select 'Enable retention store daily cleanup')

## Control Overview

Automatically purges expired records from the Retention Store daily, enforcing data minimization by removing data past its defined retention period from Privacy Center policies.

## Description

When enabled in Privacy Center settings, Salesforce scans Big Object-based retention stores nightly and permanently deletes records exceeding policy timelines (for example, 30 days post-consent withdrawal), freeing storage and reducing compliance scope.

## Recommended Configuration

Select 'Enable retention store daily cleanup' in Setup>Privacy Center>Retention Settings to automate expired data removal across all active retention policies.

## Security Impact

Reduces long-term storage of unnecessary PII or PHI, shrinks breach surface from aged data, and provides automated proof of retention policy enforcement for audits.

## Business Impact

Optimizes Big Object storage costs (critical for high-volume consent tracking), simplifies compliance reporting, and prevents storage bloat from inactive policies.

## Security Risk If Not Configured

Disabled daily cleanup for retention data stores allows indefinite accumulation of expired PII beyond policy limits, violating minimization principles.

## Threat Scenarios

Accumulated expired data in retention stores becomes a breach target; manual cleanup failures or forgotten policies expose historical consent/PHI data to unauthorized access or regulatory scrutiny.

## Estimated CVSS Score Range

Medium (4.0–6.9).

## Risk Impact Considerations

Storage impact grows with consent volume; legal holds may require policy exceptions before enabling auto-cleanup.

## Higher Risk When

High-frequency consent changes (for example, marketing opt-outs), unmonitored policy expiration dates, or shared orgs with delegated Privacy Center access.

## Low Risk When

Short retention policies (≤90 days), low data volumes, combined with Event Monitoring for cleanup audit trails.

## Business and Integration Considerations

Good to have. Test with sample policies first, monitor storage via Big Object reports post-enable. Integrates with Data Management Policies for comprehensive lifecycle control.

## Security Health Review Guidance

Specific Security Health Review guidance is not provided, though the control is mapped to the NIST-CF Domain: "Protect".

## Who Is Impacted

Privacy Center admins, data protection officers managing retention policies, storage capacity planners, and compliance teams verifying minimization controls.

#### See Also

- [Privacy Center Retention Considerations](https://help.salesforce.com/s/articleView?id=xcloud.privacy_center_retention_considerations.htm&type=5&language=en_US)