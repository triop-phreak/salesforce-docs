---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cc649b2a3fbd54d6b0a5eff30633c008560750300ae4d15eeca0d5e793a8f4d1
title: Run Data Sync to Synchronize Source Data in CRM Analytics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_integrate_job_sync_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_job_sync_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8d7d392d6a572b0625bccd5c7c75867c9cd2fc239f5e07882196fd3b0bb12f56
description: Make sure that the data available to CRM Analytics matches the data in your source, whether its Salesforce or an external data source. You can manually run or schedule each sync.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Run Data Sync to Synchronize Source Data in CRM Analytics

Make sure that the data available to CRM Analytics matches the data in your source, whether its Salesforce or an external data source. You can manually run or schedule each sync.

- **[Run Data Sync Manually](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_run_replication.htm&release=264.0.0&type=5)**  
    Run data sync manually the first time to make the data available in CRM Analytics to build recipes. Schedule subsequent syncs to regularly update the data.
- **[Schedule Data Sync to Run Automatically](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_schedule_replication.htm&release=264.0.0&type=5)**  
    To ensure that the latest source data is loaded into datasets, schedule data syncs to pull data into CRM Analytics before the corresponding recipes. You schedule data sync for each connection, where all objects under the connection sync at the specified time, and not individual objects. To sync objects from the same data source on different intervals, create multiple connections to the data source, and set a unique schedule for each connection.
- **[Monitor a Data Sync Job](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_monitor_replication.htm&release=264.0.0&type=5)**  
    Monitor the progress of CRM Analytics data syncs in Data Manager.

#### See Also

- [Connect and Sync Your Data to CRM Analytics](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_connectors.htm&release=264.0.0&type=5 "Use the CRM Analytics connectors to connect data inside and outside of Salesforce. You can access data in your local org and external Salesforce orgs, apps, data warehouses, and database services.")