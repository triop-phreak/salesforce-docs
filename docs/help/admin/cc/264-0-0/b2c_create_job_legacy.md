---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9e6ee24a0003902c2846c2175fa882b5fb127c9d9fca952bf81788abbf1f995c
title: Create a Legacy B2C Commerce Job
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_create_job_legacy.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_create_job_legacy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c478b4116dba88bbb7b63a20b463c474eb3815276a05a839cd0bb8f2ef482fcc
description: Legacy B2C Commerce jobs use pipelines that a developer creates using the UX Studio plug-in to the Eclipse IDE. This functionality is available but is deprecated. Create jobs with the new job framework.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Create a Legacy B2C Commerce Job

Legacy B2C Commerce jobs use pipelines that a developer creates using the UX Studio plug-in to the Eclipse IDE. This functionality is available but is deprecated. Create jobs with the new job framework.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

In B2C Commerce, collect the pipeline details before you create a pipeline job.

To complete this procedure, collect:

- Pipeline and start node for the job.
- Parameters required for the pipeline.
- System objects updated during job execution.

Get the pipeline name, start node, and parameters from your developer.

**Add the Pipeline Cartridge**

Include the cartridge that contains the pipeline in the cartridge path for the Business Manager site. From the App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), find and select **Administration** | **Site** | **Manage Sites** | **Business Manager Site** | **Manage the Business Manager Site**. For a site job, include that cartridge in the site's cartridge path. From the App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), find and select **Administration** | **Site** | **Manage Sites** | **site** .

In B2C Commerce Business Manager, create the pipeline job.

1. From the App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), find and select **Administration** | **Operations** | **Jobs (Deprecated)**.
2. Click **New**.
3. Enter a name and description.
4. Specify the execution scope.
5. Enter the pipeline name and start node.
6. Enter a date for the job to run once, or specify a recurring interval. For **Run Once**, enter **At**. For **Recurring Interval**, enter **Active**, **To**, **Run Time**, and **Every**. For **Every**, select **Minutes**, **Hours**, **Days**, **Weeks**, or **Months**.
7. Click **Apply**.
8. For jobs with a site execution scope, click **Sites** and select one or more sites.
    
    Jobs with a scope of multiple sites are split into one job per site at run time. If one of the separate jobs fails, that job handles retries and failure notifications individually. The separate jobs also appear separately in the job history.
9. Click **Resources**.
10. Select the objects that the job changes or updates and then click **Assign**.
    
    Assigning a resource to the job prevents another job or user from changing that resource while this job operates on it. For example, while a job is updating the catalog, you don't want other jobs or users to change the catalog, categories, or products.
11. To send or receive email notifications about job status, click **Notification** and configure email addresses and notification settings.
12. If the job pipeline requires parameters, click **Parameters** and enter the name and value for each parameter.

#### See Also

- [Legacy B2C Commerce Jobs](https://help.salesforce.com/s/articleView?id=cc.b2c_legacy_jobs.htm&release=264.0.0&type=5 "A legacy job runs a pipeline and is still available under Jobs (Deprecated). Use the new job framework to create and manage jobs.")
- [Configure B2C Commerce Jobs](https://help.salesforce.com/s/articleView?id=cc.b2c_creating_jobs.htm&release=264.0.0&type=5 "Create B2C Commerce jobs with the new job framework. Pipeline jobs from the earlier framework remain in Business Manager.")