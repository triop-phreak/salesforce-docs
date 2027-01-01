---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 04251e7abbdd621479d96c100f1515be89052a1ba08e48fb73b5c22fbd7a71ab
title: Configure B2C Commerce Jobs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_creating_jobs.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_creating_jobs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 81f4133954ef98a3ae7ac7192f2ca28297f1f4a163c0c26e69065cd0ffb92d6d
description: Create B2C Commerce jobs with the new job framework. Pipeline jobs from the earlier framework remain in Business Manager.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Configure B2C Commerce Jobs

Create B2C Commerce jobs with the new job framework. Pipeline jobs from the earlier framework remain in Business Manager.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

See [Legacy Jobs](https://help.salesforce.com/s/articleView?id=cc.b2c_legacy_jobs.htm&release=264.0.0&type=5 "A legacy job runs a pipeline and is still available under Jobs (Deprecated). Use the new job framework to create and manage jobs.").

Read [Job Flows](https://help.salesforce.com/s/articleView?id=cc.b2c_job_flows.htm&release=264.0.0&type=5 "A flow controls the sequence in which B2C Commerce executes job steps. Every job must contain at least one flow. Each flow must contain at least one step.") and [Where a B2C Commerce Job Flow Runs](https://help.salesforce.com/s/articleView?id=cc.b2c_scope.htm&release=264.0.0&type=5 "Each job flow has a scope: the organization, all storefront sites, specific storefront sites, or sites passed in when the job runs. Some job steps, such as CreateSitemap, can execute only in the context of a site. Other job steps, such as ExecuteDataReplication, can execute only in the context of the organization. If you try to assign a job step to a flow that has a scope the step doesn't support, the step shows an error.") before you create a job. Then create the job, run it, and use [job history](https://help.salesforce.com/s/articleView?id=cc.b2c_view_job_history.htm&release=264.0.0&type=5 "View the B2C Commerce job history page to see information about jobs, including status, end time, and duration.") and [job statistics](https://help.salesforce.com/s/articleView?id=cc.b2c_monitor_job_stats.htm&release=264.0.0&type=5 "Monitor the duration and number of executions for B2C Commerce jobs. Filter and sort the statistics.") to see the result. Use a legacy job only when you still run a pipeline job.

When you create a job, configure at least one flow, and select which steps to execute in each flow. Use ready-made system job steps that don't require any coding. If there isn't a system job step available to do what you want, have a developer create a custom job step.

Schedule when the job executes, specify resources to lock while it runs, and configure email notifications and error handling.

Create the job and set its schedule first. See [Create and Schedule a B2C Commerce Job](https://help.salesforce.com/s/articleView?id=cc.b2c_create_job.htm&release=264.0.0&type=5 "Create a B2C Commerce job to execute various tasks, and then choose when it runs."). To change the job later, open it from the Jobs list. The other topics cover flows and steps, exit status rules, failure handling and notifications, resource locks, job alerts, and job parameters.

1. **[Create and Schedule a B2C Commerce Job](https://help.salesforce.com/s/articleView?id=cc.b2c_create_job.htm&release=264.0.0&type=5)**  
    Create a B2C Commerce job to execute various tasks, and then choose when it runs.
2. **[Add Flows and Steps for B2C Commerce Jobs](https://help.salesforce.com/s/articleView?id=cc.b2c_add_job_flows_and_steps.htm&release=264.0.0&type=5)**  
    B2C Commerce jobs run steps that execute various tasks. A flow controls the sequence in which B2C Commerce executes job steps.
3. **[Set Exit Status Rules for B2C Commerce Jobs](https://help.salesforce.com/s/articleView?id=cc.b2c_set_job_exit_status_rules.htm&release=264.0.0&type=5)**  
    A B2C Commerce job runs steps that execute various tasks. Set what job steps do when they finish running.
4. **[Set Failure Handling and Notifications for B2C Commerce Jobs](https://help.salesforce.com/s/articleView?id=cc.b2c_set_job_failure_handling.htm&release=264.0.0&type=5)**  
    A B2C Commerce job runs steps that execute various tasks. Choose what the job does when it fails, and who receives an email notification of the failure.
5. **[System Resource Locks for B2C Commerce Jobs](https://help.salesforce.com/s/articleView?id=cc.b2c_system_resources_per_entity.htm&release=264.0.0&type=5)**  
    When you create a B2C Commerce job, prevent another job from modifying system resources while your job is executing.
6. **[Job Alerts for B2C Commerce Custom Jobs](https://help.salesforce.com/s/articleView?id=cc.b2c_troubleshooting_custom_jobs.htm&release=264.0.0&type=5)**  
    Job alerts are Business Manager warnings that a custom job can slow the storefront or export orders out of sync. An alert applies to a job you create, not to one job step.
7. **[Create or Change a B2C Commerce Job Parameter](https://help.salesforce.com/s/articleView?id=cc.b2c_create_global_parameter_for_jobs.htm&release=264.0.0&type=5)**  
    A job parameter is a saved value that a B2C Commerce job reuses on more than one step.