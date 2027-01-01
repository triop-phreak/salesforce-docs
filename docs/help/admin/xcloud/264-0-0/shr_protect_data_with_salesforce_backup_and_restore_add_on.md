---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f50cdb96c042412884e0447768d3b7f76ef4060aca2803e99b655a792272a360
title: Protect Data with Salesforce Backup and Restore Control (Add-On)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shr_protect_data_with_salesforce_backup_and_restore_add_on.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shr_protect_data_with_salesforce_backup_and_restore_add_on.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ad6e8a5c9fc4f0ad9e15ed3ed1932566c90819637b47dfcac04c87911e97b13f
description: The Salesforce Backup & Restore feature primarily addresses the security risk of data and metadata loss resulting from the "Shared Responsibility Model," where Salesforce secures the infrastructure but the customer remains responsible for the integrity of their own records.
products:
  - Security
release: "264"
---
# Protect Data with Salesforce Backup and Restore Control (Add-On)

The Salesforce Backup & Restore feature primarily addresses the security risk of data and metadata loss resulting from the "Shared Responsibility Model," where Salesforce secures the infrastructure but the customer remains responsible for the integrity of their own records.

## Control Name

Salesforce Backup and Restore (Add-On) - Service

## Recommended Configuration

Configure, and enable Backup for Production and Sandbox Data and Metadata, with scheduled periodic backup and alerting setup.

## Control Overview

Configure Salesforce Backup and Restore for the following areas:

- Production Data and Metadata
- Sandbox Data and Metadata
- Backup schedule is defined at least annually
- Backup failure alert is enabled

Own Backup Account>New Service>Salesforce>Choose Service Types>Turn On Continuous Data Protection.

Smart Alert: Select the backup service>smart alert tab>Add Alert.

## Security Risk If Not Configured

The primary risk of not enabling Salesforce Backup and Restore is the permanent loss of business-critical data and metadata due to the Shared Responsibility Model, where Salesforce maintains the platform's infrastructure but the customer is responsible for the data within it. Without a dedicated automated solution, companies are vulnerable to data corruption from faulty integrations, accidental bulk deletions by admins, or malicious automations that can wipe out customer history.

## Threat Scenarios

Without a periodic backup in place, a catastrophic threat scenario involves a "cascading data corruption" triggered by a buggy third-party integration or an accidental "Hard Delete" via a Bulk API job resulting in data loss.

## Estimated CVSS Score Range

High (7.0–8.9).

## Risk Impact Considerations

Risk increases for orgs with sensitive data with frequent changes to data through integration, and batch jobs.

## Higher Risk When

Sensitive Data is stored in Salesforce with no backup.

## Low or No Risk When

This control can be considered low risk when one or more of the following are implemented:

- No sensitive data is stored in Salesforce that requires backup per company policy
- Use of external backup service

## Business and Integration Considerations

Customers should evaluate what data to backup to align with their internal compliance and policies, and make sure that sensitive data in the backup system is protected.

## Recommended Remediation

Perform periodic backup of production and sandbox data in an external backup service.

## Security Health Review Guidance

N/A - Currently not inspected by the Security Health Review tool.

#### See Also

- [Setup Your Backup & Recover Account](https://help.salesforce.com/s/articleView?id=platform.backup_recover_o_set_up.htm&type=5&language=en_US)
- [Backup & Recover for Salesforce FAQs](https://help.salesforce.com/s/articleView?id=platform.backup_recover_o_faqs.htm&type=5&language=en_US)
- [Protect Your Data with Backup Services for Salesforce](https://help.salesforce.com/s/articleView?id=platform.backup_recover_o_add_services.htm&type=5&language=en_US)
- [Enable Smart Alert](https://help.salesforce.com/s/articleView?id=platform.backup_recover_o_setup_smart_alerts.htm&type=5&language=en_US)