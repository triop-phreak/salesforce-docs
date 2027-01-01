---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 35b9192bae2ce2f85c57f106ebe0dfd76728ca1c6133182e1d03932169778ccd
title: Schedule, Run, and Monitor Data Sync
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_integrate_schedule_run_monitor_replication.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_schedule_run_monitor_replication.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a5170903b2a52c0601b1911476d29dba7300daa1e7876f46b0116c0abab47374
description: In CRM Analytics, you can schedule sync to run automatically, manually run a sync, and monitor a sync's progress, all in the data manager.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Schedule, Run, and Monitor Data Sync

In CRM Analytics, you can schedule sync to run automatically, manually run a sync, and monitor a sync's progress, all in the data manager.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_important.png)

Important If you manually enable Data Sync, run sync for your Salesforce objects, and make sure that it completes before your dataflow’s next run. Dataflows with sfdcDigest nodes fail until sync has run for the first time.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note Datasets created for data from outside Salesforce are deleted automatically after no less than 30 days. If any other features depend on these datasets, schedule the connections to update at least every 30 days.

- **[Run Data Sync Manually](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_run_replication.htm&release=264.0.0&type=5)**  
    Run data sync manually the first time to make the data available in CRM Analytics to build recipes. Schedule subsequent syncs to regularly update the data.
- **[Schedule Data Sync to Run Automatically](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_schedule_replication.htm&release=264.0.0&type=5)**  
    To ensure that the latest source data is loaded into datasets, schedule data syncs to pull data into CRM Analytics before the corresponding recipes. You schedule data sync for each connection, where all objects under the connection sync at the specified time, and not individual objects. To sync objects from the same data source on different intervals, create multiple connections to the data source, and set a unique schedule for each connection.
- **[Monitor a Data Sync Job](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_monitor_replication.htm&release=264.0.0&type=5)**  
    Monitor the progress of CRM Analytics data syncs in Data Manager.
- **[Set Data Sync Notifications](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_datasync_notifications.htm&release=264.0.0&type=5)**  
    Set Data Sync notifications to receive an email notification when a CRM Analytics sync job has warnings, when sync fails, or every time the sync finishes.