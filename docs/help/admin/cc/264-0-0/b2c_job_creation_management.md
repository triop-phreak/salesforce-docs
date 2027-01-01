---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d40a8bda1d10cc792a017408e8e2de427876b49d1a1d0ed7544bf00073ad5d8f
title: Jobs for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_job_creation_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_job_creation_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f16778307c606b95d6842f7f178a9a4a11da73143eb8470fe9bd3c01cad6681b
description: Jobs automate routine tasks or long-running processes, such as importing and exporting data, replicating data or code, or building a search index. Jobs can use ready-made system steps, or a developer can create custom job steps. Run jobs manually as needed or schedule them to run at a specific time or on a recurring basis.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Jobs for B2C Commerce

Jobs automate routine tasks or long-running processes, such as importing and exporting data, replicating data or code, or building a search index. Jobs can use ready-made system steps, or a developer can create custom job steps. Run jobs manually as needed or schedule them to run at a specific time or on a recurring basis.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

The jobs you create are custom jobs. B2C Commerce provides system jobs. A system job ID starts with sfcc-, and those jobs do not appear in the Jobs list.

A job step tells the job what to do. Ready-made system steps cover common processes and need no coding. For the list, see [B2C Commerce Job Steps](https://salesforcecommercecloud.github.io/b2c-dev-doc/docs/current/jobstepapi/html/index.html).

A custom job can use system steps, custom steps, or both. If no system step does what you need, have a developer create a custom job step. In the step list, a custom step's type ID starts with custom. See [Create Custom Job Steps](https://developer.salesforce.com/docs/commerce/b2c-commerce/guide/b2c-custom-job-steps.html).

- **[B2C Commerce Job Flows](https://help.salesforce.com/s/articleView?id=cc.b2c_job_flows.htm&release=264.0.0&type=5)**  
    A flow controls the sequence in which B2C Commerce executes job steps. Every job must contain at least one flow. Each flow must contain at least one step.
- **[Where a B2C Commerce Job Flow Runs](https://help.salesforce.com/s/articleView?id=cc.b2c_scope.htm&release=264.0.0&type=5)**  
    Each job flow has a scope: the organization, all storefront sites, specific storefront sites, or sites passed in when the job runs. Some job steps, such as CreateSitemap, can execute only in the context of a site. Other job steps, such as ExecuteDataReplication, can execute only in the context of the organization. If you try to assign a job step to a flow that has a scope the step doesn't support, the step shows an error.
- **[Configure B2C Commerce Jobs](https://help.salesforce.com/s/articleView?id=cc.b2c_creating_jobs.htm&release=264.0.0&type=5)**  
    Create B2C Commerce jobs with the new job framework. Pipeline jobs from the earlier framework remain in Business Manager.
- **[Run a B2C Commerce Job Manually](https://help.salesforce.com/s/articleView?id=cc.b2c_run_job_manually.htm&release=264.0.0&type=5)**  
    Execute a B2C Commerce job manually as needed.
- **[Enable, Disable, or Delete a Job in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_enable_disable_delete_job.htm&release=264.0.0&type=5)**  
    Turn a B2C Commerce job schedule on or off, or delete the job. Turning the schedule off stops automatic runs, and you can still run the job manually.
- **[View B2C Commerce Job History](https://help.salesforce.com/s/articleView?id=cc.b2c_view_job_history.htm&release=264.0.0&type=5)**  
    View the B2C Commerce job history page to see information about jobs, including status, end time, and duration.
- **[Monitor B2C Commerce Job Statistics](https://help.salesforce.com/s/articleView?id=cc.b2c_monitor_job_stats.htm&release=264.0.0&type=5)**  
    Monitor the duration and number of executions for B2C Commerce jobs. Filter and sort the statistics.
- **[Legacy B2C Commerce Jobs](https://help.salesforce.com/s/articleView?id=cc.b2c_legacy_jobs.htm&release=264.0.0&type=5)**  
    A legacy job runs a pipeline and is still available under Jobs (Deprecated). Use the new job framework to create and manage jobs.