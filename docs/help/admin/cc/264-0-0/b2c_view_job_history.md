---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 935f3e0da41668a7daef015d160febf7e19e2837f8fe701e1b9bb5dbe271053b
title: View B2C Commerce Job History
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_view_job_history.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_view_job_history.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2c96ff052279abbbe1950d9278b3f63385e7f770631f9f51c77293b5c85595ef
description: View the B2C Commerce job history page to see information about jobs, including status, end time, and duration.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# View B2C Commerce Job History

View the B2C Commerce job history page to see information about jobs, including status, end time, and duration.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note Successful job executions are automatically removed from the job history page after 5 days, and failed job executions are removed after 25 days.

- For jobs created in the new job framework, from the App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), find and select **Administration** | **Operations** | **Job History**.
- For legacy jobs, from the App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), find and select **Administration** | **Operations** | **Job History (Deprecated)**.

Jobs for multiple sites are split into one job per site at run time. Each job appears separately in the job history. Jobs for disabled sites or sites that are being deleted don't appear in the job history.

#### See Also

- [Monitor B2C Commerce Job Statistics](https://help.salesforce.com/s/articleView?id=cc.b2c_monitor_job_stats.htm&release=264.0.0&type=5 "Monitor the duration and number of executions for B2C Commerce jobs. Filter and sort the statistics.")
- [Run a B2C Commerce Job Manually](https://help.salesforce.com/s/articleView?id=cc.b2c_run_job_manually.htm&release=264.0.0&type=5 "Execute a B2C Commerce job manually as needed.")
- [Configure B2C Commerce Jobs](https://help.salesforce.com/s/articleView?id=cc.b2c_creating_jobs.htm&release=264.0.0&type=5 "Create B2C Commerce jobs with the new job framework. Pipeline jobs from the earlier framework remain in Business Manager.")