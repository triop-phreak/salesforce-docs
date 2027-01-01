---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 43cdf6519c4d4a0ab33cc8333f88df4ef066515adb869977ede49046fe6970d7
title: Continuous Data Protection for Salesforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/backup_recover_o_cdp_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.backup_recover_o_cdp_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0db51cb5d237fa565fc63a36582381b5fa0268d29953ec99cb03fedf3b8eed74
description: Protect high-value or dynamic data and achieve near-zero Recovery Point Objectives (RPO) with Continuous Data Protection. Use minute-level backups to recover Salesforce data from a specific moment and visualize real-time changes with the Data Changes Tracker.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Continuous Data Protection for Salesforce

Protect high-value or dynamic data and achieve near-zero Recovery Point Objectives (RPO) with Continuous Data Protection. Use minute-level backups to recover Salesforce data from a specific moment and visualize real-time changes with the Data Changes Tracker.

## Why Use Continuous Data Protection?

Maintain compliance with company standards and recover data from any point in time with minute-level Recovery Point Objectives (RPOs). Continuous Data Protection helps you meet industry regulations in various sectors, including:

- Finance
- Healthcare
- Manufacturing
- Retail
- Insurance

## Continuous Data Protection: Key Differentiators

- Daily backups vs minute-level-backups
- Point in Time (PIT): New backup type
- PIT backup: Create a snapshot of an exact minute up to 30 days ago
- Data Changes Tracker (DCT): Visualize data changes captured in real time

## Limitations

- Continuous Data Protection requires objects that support Change Data Capture (CDC).
- Salesforce CDC limitations apply to the Continuous Data Protection service.

- **[Set Up Continuous Data Protection in Backup & Recover for Salesforce](https://help.salesforce.com/s/articleView?id=platform.backup_recover_o_setup_cdp.htm&release=264.0.0&type=5)**  
    Recover Salesforce data from a specific moment when you set up Continuous Data Protection with Change Data Capture.
- **[Data Changes Tracker in Backup & Recover for Salesforce](https://help.salesforce.com/s/articleView?id=platform.backup_recover_o_data_changes_tracker.htm&release=264.0.0&type=5)**  
    The Data Changes Tracker helps you monitor changes in high-activity Salesforce data. Investigate unexpected deletions quickly, and make sure that your automations and integrations aren't making erroneous bulk changes. The Data Changes Tracker helps you achieve near-zero Recovery Point Objectives (RPOs).

#### See Also

- [Objects That Support Change Events](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm)
- [Salesforce Change Data Capture Allocations](https://developer.salesforce.com/docs/atlas.en-us.change_data_capture.meta/change_data_capture/cdc_allocations.htm)