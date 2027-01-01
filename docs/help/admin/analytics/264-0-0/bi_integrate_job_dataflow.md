---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9572f47cccaef1254d23662864653f465ad6c16b749cb08f2b6c70a6e30f691d
title: Run a Dataflow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_integrate_job_dataflow.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_job_dataflow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ce19a2000a1d257c5b1eec6bd7d13950b375efac51769655f4708b4ef1e8a454
description: Like recipes, you can run dataflows manually or schedule them to run automatically at regular intervals to create your datasets and keep the data up to date. You can also stop a dataflow while it’s running.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Run a Dataflow

Like recipes, you can run dataflows manually or schedule them to run automatically at regular intervals to create your datasets and keep the data up to date. You can also stop a dataflow while it’s running.

- **[Run a Dataflow Manually](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_dataflow_run.htm&release=264.0.0&type=5)**  
    Run a dataflow for the first time to create the datasets it defines. Run it again to update the dataset with the latest synced data.
- **[Schedule a Dataflow to Run Automatically](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_dataflowjob_reschedule.htm&release=264.0.0&type=5)**  
    You can schedule a dataflow to run after an event, such as when a sync job completes. Or you can schedule it to run hourly, weekly, monthly, or on specific days of the week or dates.
- **[Monitor a Dataflow Job](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_dataflowjob_monitoring.htm&release=264.0.0&type=5)**  
    In Data Manager, the Monitor's Dataflows tab shows status, start time, and duration of the last 10 dataflow jobs. It retains the last 7 days of job history. You can view error messages about each job, view the run-time details about every transformation that is processed, monitor the number of jobs remaining from your org’s 24-hour limit, and download error logs.
- **[Restore a Previous Version of a Dataflow](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_dataflowjob_restore_delete.htm&release=264.0.0&type=5)**  
    CRM Analytics uses version history to create copies of dataflows when you edit them so you can restore a previous version.
- **[Set Dataflow Notifications](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_dataflowjob_notifications.htm&release=264.0.0&type=5)**  
    Set dataflow notifications to receive an email notification when a dataflow job finishes. You can be notified only when there are warnings, only when the dataflow fails, or every time the dataflow finishes. You can also set an elapsed time notification to notify you when a dataflow is still running after a specified length of time.