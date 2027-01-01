---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2db65c47a33fb783ed948d774d90ceb4146b968c71c988b87bf497cd65817b42
title: Run Jobs to Create and Refresh Datasets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sdp_integrate_run_schedule_jobs.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sdp_integrate_run_schedule_jobs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fb0a931398597caa5e2f94baa759be1f0cda56860dc7d4632520c6ed75c0b6e5
description: Whether you use local Salesforce data or pull data from an external source, you must set up Salesforce Data Pipelines to load the data, make it available to Salesforce Data Pipelines, and keep it up to date.
products:
  - Cross Cloud
release: "264"
---
# Run Jobs to Create and Refresh Datasets

Whether you use local Salesforce data or pull data from an external source, you must set up Salesforce Data Pipelines to load the data, make it available to Salesforce Data Pipelines, and keep it up to date.

To get the latest data, always run a data sync job to synchronize your data with the source before you run your recipe to load data into the dataset. To run these jobs on an ongoing basis, schedule syncs and recipes to run automatically and as frequently as needed. As you plan your strategy for loading and keeping data up to date, consider the Salesforce Data Pipelines limits on your datasets and jobs.

- **[Schedule, Run, and Monitor Data Sync](https://help.salesforce.com/s/articleView?id=xcloud.sdp_schedule_run_monitor_replication.htm&release=264.0.0&type=5)**  
    With Salesforce Data Pipelines, you can schedule sync to run automatically, manually run a sync, and monitor a sync's progress, all in the data manager.
- **[Run a Recipe](https://help.salesforce.com/s/articleView?id=xcloud.sdp_integrate_data_prep_recipe_run.htm&release=264.0.0&type=5)**  
    Run a Salesforce Data Pipelines recipe for the first time to create the dataset it defines. Run a recipe again to update the dataset with the latest synced data. You can run a recipe manually or on a schedule.
- **[Schedule Smarter with Priority Scheduling](https://help.salesforce.com/s/articleView?id=xcloud.sdp_integrate_priority_schedule.htm&release=264.0.0&type=5)**  
    Priority scheduling for Salesforce Data Pipelines recipes automatically manages your run queue. It prioritizes smaller and faster runs while ensuring that larger and longer runs are completed on time. Priority is automatically calculated based on factors such as historic runtime, dataset input size, and CSV file size. Priority scheduling is most helpful to smooth out occasional queue-time spikes. If you never or frequently see long queue times, then priority scheduling isn’t as helpful. Activate the feature in advance to manage your queue, not during a problem when your queue is already overloaded. This feature doesn’t increase your maximum number of concurrent runs.