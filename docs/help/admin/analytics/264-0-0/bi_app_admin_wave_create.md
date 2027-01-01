---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b79337576f8aae2ae35b499a2b792a4aae1200c71333a9f1acd3deb563f7ca92
title: Create and Share the Event Monitoring Analytics App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_app_admin_wave_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_app_admin_wave_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 29eaf083d7610799876a1a4d7e2cc2e3b213e5c1286d821b8d03c72d67bee7bd
description: After you enable the correct permissions, set up the Event Monitoring Analytics app. You can create an Event Monitoring Analytics App in one of two configurations. The first configuration incrementally refreshes only new event log file data since the last dataset update. In the second configuration, the app fully refreshes all data with new event log file data.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Create and Share the Event Monitoring Analytics App

After you enable the correct permissions, set up the Event Monitoring Analytics app. You can create an Event Monitoring Analytics App in one of two configurations. The first configuration incrementally refreshes only new event log file data since the last dataset update. In the second configuration, the app fully refreshes all data with new event log file data.

- **[Create an Event Monitoring Analytics App That Incrementally Refreshes Data](https://help.salesforce.com/s/articleView?id=analytics.bi_app_admin_wave_create_append.htm&release=264.0.0&type=5)**  
    Create an Event Monitoring Analytics app and configure it to incrementally add new event log file data since the last dataset update. This configuration reduces the likelihood of reaching row count limits and your 24 hourly rolling upload limit. It also speeds up dataset refreshes for large datasets.
- **[Create an Event Monitoring Analytics App That Refreshes All Data](https://help.salesforce.com/s/articleView?id=analytics.bi_app_admin_wave_create_overwrite.htm&release=264.0.0&type=5)**  
    Set up an Event Monitoring Analytics app that fully refreshes your dataset with new daily event log file data. This configuration overwrites all dataset data daily.

#### See Also

- [_Tableau CRM External Data API Developer Guide:_ External Data API Limits](https://developer.salesforce.com/docs/analytics/bi-dev-guide-ext-data/guide/bi-ext-data-limits.html)