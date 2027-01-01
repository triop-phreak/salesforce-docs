---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1528e415fa7161f2dece2ba0623c9437fe6a2dad6f24f795500327c1ce088439
title: Synchronize User Data from Microsoft Entra ID to Salesforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_msteams_sync_microsoftrntraidtosalesforce.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_msteams_sync_microsoftrntraidtosalesforce.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ae4b1e4db1c01ba9d42cc9532d7d2c953c5485c92ba16f4f8ee69baf3275823e
description: Synchronize employee information from directory providers such as Azure AD with Salesforce to keep employee records current. Employee Sync uses a unique identifier mapping between Azure AD and Salesforce to determine whether to create a new employee record or update an existing one during each sync cycle. The sync job runs automatically on the configured schedule, either at the default time or with a customer-defined CRON expression, and syncs new users and profile changes from Azure AD. This automation helps ensure Salesforce reflects employee lifecycle changes, including when employees join, change roles, or leave.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Synchronize User Data from Microsoft Entra ID to Salesforce

Synchronize employee information from directory providers such as Azure AD with Salesforce to keep employee records current. Employee Sync uses a unique identifier mapping between Azure AD and Salesforce to determine whether to create a new employee record or update an existing one during each sync cycle. The sync job runs automatically on the configured schedule, either at the default time or with a customer-defined CRON expression, and syncs new users and profile changes from Azure AD. This automation helps ensure Salesforce reflects employee lifecycle changes, including when employees join, change roles, or leave.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT &amp; HR Service Cloud.</td></tr></tbody></table>

**Example:**

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_example.png)

Example

Anaya, an IT administrator at Pinnacle Financial Group, manages user access for service teams in Salesforce. The company uses Microsoft Entra ID as the source of truth for employee lifecycle events.

Northern Trail Outfitters enables scheduled user synchronization from Microsoft Entra ID to Salesforce for customer community plus (CCP) and unified employee license (UEL) users. The sync job runs every 2 hours and doesn't require flow connectors or additional connector licensing.

During a weekly org update, these changes occur in Microsoft Entra ID:

- New hires added to the Support Operations group
- Role changes for several existing analysts
- Departed employees removed from the directory

After the next scheduled run, Salesforce applies the same lifecycle updates:

- Creates corresponding Salesforce users for new Microsoft Entra ID users, including CCP/UEL setup
- Updates existing Salesforce users when Microsoft Entra ID attributes change
- Deactivates or removes user access based on Microsoft Entra ID deletion events, while preserving historical record ownership references for past incidents and transactions

By using scheduled synchronization, field mapping, and consolidated admin reporting, Pinnacle Financial Group keeps user access accurate without manual provisioning and maintains data persistence for historical records.