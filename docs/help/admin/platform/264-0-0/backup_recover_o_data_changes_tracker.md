---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9f332aecb967529f583cb1a778f352c58ece7842199cde5dae39f1ac2e5c4690
title: Data Changes Tracker in Backup & Recover for Salesforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/backup_recover_o_data_changes_tracker.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.backup_recover_o_data_changes_tracker.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a477a67ea0efe8ceab29608f16a4c0cf6d9eee6864d3f5f12438d920e9294558
description: The Data Changes Tracker helps you monitor changes in high-activity Salesforce data. Investigate unexpected deletions quickly, and make sure that your automations and integrations aren't making erroneous bulk changes. The Data Changes Tracker helps you achieve near-zero Recovery Point Objectives (RPOs).
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Data Changes Tracker in Backup & Recover for Salesforce

The Data Changes Tracker helps you monitor changes in high-activity Salesforce data. Investigate unexpected deletions quickly, and make sure that your automations and integrations aren't making erroneous bulk changes. The Data Changes Tracker helps you achieve near-zero Recovery Point Objectives (RPOs).

## When to Use the Data Changes Tracker

Use the Data Changes Tracker when you want to:

- Investigate unexpected or malicious record deletions: Quickly identify and review any deletions that seem out of place.
- Check for bulk changes caused by misconfigured automations or integrations: Make sure that your automations and integrations are working as intended by tracking any large-scale changes.
- Monitor data growth and activity trends over time: Gain insights into how your data is evolving and spot any unusual patterns.

- **[Track Data Changes in Backup & Recover for Salesforce](https://help.salesforce.com/s/articleView?id=platform.backup_recover_o_track_data_changes.htm&release=264.0.0&type=5)**  
    Start a Data Changes Tracker job to visualize Salesforce data changes captured in real time. See the number of record additions, changes, and deletions for all Salesforce objects or specific objects. Depending on the time range you specify, you can see how many changes occurred over minutes, hours, or days.