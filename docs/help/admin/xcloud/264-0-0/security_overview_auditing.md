---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 74ea4bb2a3f81bd2b709027a2f5fc746fa604a49dc5b8f0fbf97712882ca6fbf
title: Auditing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_overview_auditing.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_overview_auditing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 52b920d781bbc18ce30f4d2e726dca8271b279f1a4cd5aeba83a1656e673daab
description: Auditing provides information about use of the system, which can be critical in diagnosing potential or real security issues. Salesforce auditing features don't secure your org by themselves. Have someone from your org perform regular audits to detect potential abuse.
products:
  - Security
release: "264"
---
# Auditing

Auditing provides information about use of the system, which can be critical in diagnosing potential or real security issues. Salesforce auditing features don't secure your org by themselves. Have someone from your org perform regular audits to detect potential abuse.

To verify that your system is secure, monitor for unexpected changes or usage trends.

 
| Auditing Feature | Description |
| --- | --- |
| Record Modification Fields | All objects include fields to store the name of the user who created the record and who last modified the record. These fields provide basic auditing information. |
| Login History | Review a list of successful and failed login attempts to your org for the past 6 months. |
| Field History Tracking | You can enable auditing for individual fields, which automatically track any changes in the values of selected fields. Although auditing is available for all custom objects, only some standard objects allow field-level auditing. |
| Setup Audit Trail | Salesforce admins can view the Setup Audit Trail, which logs modifications made to your Salesforce configuration. |

To monitor your org in real time, retain audit data longer, and enforce security policies automatically, add [Salesforce Shield](https://help.salesforce.com/s/articleView?id=xcloud.shield.htm&type=5&language=en_US), an add-on subscription. Shield includes these auditing and monitoring features.

 
| Salesforce Shield Feature | Description |
| --- | --- |
| [Event Monitoring](https://help.salesforce.com/s/articleView?id=xcloud.real_time_event_monitoring_overview.htm&type=5&language=en_US) | Track detailed performance, security, and usage data across your Salesforce apps, including who accessed data, when, and from where. |
| [Real-Time Events](https://help.salesforce.com/s/articleView?id=xcloud.real_time_event_monitoring_events.htm&type=5&language=en_US) | Subscribe to events published by Salesforce to monitor activity in your org as it happens, and store the event data for auditing or reporting. |
| [Transaction Security](https://help.salesforce.com/s/articleView?id=xcloud.enhanced_transaction_security_policy_types.htm&type=5&language=en_US) | Enforce security policies in real time. When a request meets a policy's conditions, the policy can block the action, require multi-factor authentication (MFA), or send a notification. |
| [Field Audit Trail](https://help.salesforce.com/s/articleView?id=xcloud.field_audit_trail.htm&type=5&language=en_US) | Extend Field History Tracking so that you can retain archived field history data indefinitely, rather than for the standard 18–24 months. |