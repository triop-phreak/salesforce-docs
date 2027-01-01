---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: efcda92568b2f341aeafc1046bdfaa888bec83ea54811862adeab4fe06293fa1
title: Schedule, Run, and Monitor Data Sync
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sdp_schedule_run_monitor_replication.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sdp_schedule_run_monitor_replication.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3abe50281cd84f95bd3be4b11ab2a015f38b16a8e0a2b7110a732625b1a9690a
description: With Salesforce Data Pipelines, you can schedule sync to run automatically, manually run a sync, and monitor a sync's progress, all in the data manager.
products:
  - Cross Cloud
release: "264"
---
# Schedule, Run, and Monitor Data Sync

With Salesforce Data Pipelines, you can schedule sync to run automatically, manually run a sync, and monitor a sync's progress, all in the data manager.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/images/icon_note.png)

Note Datasets created for data from outside Salesforce are deleted automatically after no less than 30 days. If any other features depend on these datasets, schedule the connections to update at least every 30 days.

- **[Run Data Sync Manually](https://help.salesforce.com/s/articleView?id=xcloud.sdp_integrate_run_replication.htm&release=264.0.0&type=5)**  
    Run data sync manually the first time to make the data available in Salesforce Data Pipelines to build recipes. Schedule subsequent syncs to regularly update the data.
- **[Schedule Data Sync to Run Automatically](https://help.salesforce.com/s/articleView?id=xcloud.sdp_integrate_schedule_replication.htm&release=264.0.0&type=5)**  
    To ensure that the latest source data is loaded into datasets, schedule data syncs to pull data into Salesforce Data Pipelines before the corresponding recipes. You schedule data sync for each connection, where all objects under the connection sync at the specified time, and not individual objects. To sync objects from the same data source on different intervals, create multiple connections to the data source, and set a unique schedule for each connection.
- **[Monitor a Data Sync Job](https://help.salesforce.com/s/articleView?id=xcloud.sdp_integrate_monitor_replication.htm&release=264.0.0&type=5)**  
    Monitor the progress of Salesforce Data Pipelines data syncs in Data Manager.
- **[Set Data Sync Notifications](https://help.salesforce.com/s/articleView?id=xcloud.sdp_integrate_datasync_notifications.htm&release=264.0.0&type=5)**  
    Set Data Sync notifications to receive an email notification when a Salesforce Data Pipelines sync job has warnings, when sync fails, or every time the sync finishes.
- **[Why are my data sync and recipe runs getting canceled?](https://help.salesforce.com/s/articleView?id=xcloud.sdp_integrate_troubleshoot_cascade.htm&release=264.0.0&type=5)**  
    Tightly scheduled recipe or data sync jobs can result in canceled data sync and recipe runs because too many runs are queued. You can usually avoid this situation by extending the time between a recipe’s or data sync’s scheduled runs.