---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f16ac129ad9093d7b05c6ae4fdb72aaa83b236110454819f8e13fa816c1bf04b
title: Run a B2C Commerce Job Manually
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_run_job_manually.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_run_job_manually.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 46d617f401c1866bbcc067035eb082c72eac8bfbc2545d7e388c154c068fc977
description: Execute a B2C Commerce job manually as needed.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Run a B2C Commerce Job Manually

Execute a B2C Commerce job manually as needed.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

To schedule the job to run automatically, see [Create and Schedule a B2C Commerce Job](https://help.salesforce.com/s/articleView?id=cc.b2c_create_job.htm&release=264.0.0&type=5 "Create a B2C Commerce job to execute various tasks, and then choose when it runs.").

1. To manually run a job created in the new job framework:
    1. From the App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), find and select **Administration** | **Operations** | **Jobs**.
    2. Select the job, and click **Run**. On the job page, click **Run Now**. If the job has parameters, click **Run with Parameters**, and then click **Run Now**.
2. To run a pipeline job manually:
    1. From the App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), find and select **Administration** | **Operations** | **Jobs (Deprecated)**.
    2. Select the job, and click **Run**.

#### See Also

- [Configure B2C Commerce Jobs](https://help.salesforce.com/s/articleView?id=cc.b2c_creating_jobs.htm&release=264.0.0&type=5 "Create B2C Commerce jobs with the new job framework. Pipeline jobs from the earlier framework remain in Business Manager.")
- [View B2C Commerce Job History](https://help.salesforce.com/s/articleView?id=cc.b2c_view_job_history.htm&release=264.0.0&type=5 "View the B2C Commerce job history page to see information about jobs, including status, end time, and duration.")
- [Legacy B2C Commerce Jobs](https://help.salesforce.com/s/articleView?id=cc.b2c_legacy_jobs.htm&release=264.0.0&type=5 "A legacy job runs a pipeline and is still available under Jobs (Deprecated). Use the new job framework to create and manage jobs.")