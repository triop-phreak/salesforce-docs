---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a45e049f811dde23d8aa6bfe6f7d5defd0e3940a47bfbdf051d5d5c26aedab36
title: Add Flows and Steps for B2C Commerce Jobs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_add_job_flows_and_steps.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_add_job_flows_and_steps.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9b72f12462a2b546ad70f72b22682add0415c16af52a52b79f56db1e32ee412c
description: B2C Commerce jobs run steps that execute various tasks. A flow controls the sequence in which B2C Commerce executes job steps.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Add Flows and Steps for B2C Commerce Jobs

B2C Commerce jobs run steps that execute various tasks. A flow controls the sequence in which B2C Commerce executes job steps.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

Before you can add flows and steps, create the job. See [Create and Schedule a B2C Commerce Job](https://help.salesforce.com/s/articleView?id=cc.b2c_create_job.htm&release=264.0.0&type=5 "Create a B2C Commerce job to execute various tasks, and then choose when it runs.").

In B2C Commerce Business Manager, add at least one flow and the steps that flow runs.

1. Add at least one flow.
    1. From the App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), find and select **Administration** | **Operations** | **Jobs**, and then open the job.
    2. On the job page, click the **Job Steps** tab.
    3. To add sets of sibling flows, click ![Icon for adding a new sibling flow.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_jobs_add_flow.gif)
    4. For each set of sibling flows, specify either parallel or sequential processing. ![Icon for selecting parallel or sequential processing for a set of sibling flows.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_jobs_parallel.gif)
    5. To add another sequential flow, click ![Plus symbol icon for adding a new sequential flow.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_jobs_add_flow_after.gif) at the bottom of a flow.
    6. Select a scope for the flow.
        
        For what each scope option does, see [Where a B2C Commerce Job Flow Runs](https://help.salesforce.com/s/articleView?id=cc.b2c_scope.htm&release=264.0.0&type=5 "Each job flow has a scope: the organization, all storefront sites, specific storefront sites, or sites passed in when the job runs. Some job steps, such as CreateSitemap, can execute only in the context of a site. Other job steps, such as ExecuteDataReplication, can execute only in the context of the organization. If you try to assign a job step to a flow that has a scope the step doesn't support, the step shows an error.").
2. Add steps to the flows, and perform all of the following actions for each step.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)
    
    Note Some job steps, such as CreateSitemap, can execute only in the context of a site. Other job steps, such as ExecuteDataReplication, can execute only in the context of the organization. If you try to assign a job step to a flow that has a scope the step doesn't support, the step shows an error.
    
    1. On the **Job Steps** tab, select the flow where you want to add a step.
    2. Click **Configure a step**, and select a step.
    3. Configure the step parameters. Required parameters are marked with a red asterisk. For some parameters, hover over the parameter to see what to enter.
    4. If applicable, select **Always execute on restart**. The step runs when the job is restarted, even if the step was already completed.

#### See Also

- [B2C Commerce Job Flows](https://help.salesforce.com/s/articleView?id=cc.b2c_job_flows.htm&release=264.0.0&type=5 "A flow controls the sequence in which B2C Commerce executes job steps. Every job must contain at least one flow. Each flow must contain at least one step.")
- [Where a B2C Commerce Job Flow Runs](https://help.salesforce.com/s/articleView?id=cc.b2c_scope.htm&release=264.0.0&type=5 "Each job flow has a scope: the organization, all storefront sites, specific storefront sites, or sites passed in when the job runs. Some job steps, such as CreateSitemap, can execute only in the context of a site. Other job steps, such as ExecuteDataReplication, can execute only in the context of the organization. If you try to assign a job step to a flow that has a scope the step doesn't support, the step shows an error.")
- [Set Exit Status Rules for B2C Commerce Jobs](https://help.salesforce.com/s/articleView?id=cc.b2c_set_job_exit_status_rules.htm&release=264.0.0&type=5 "A B2C Commerce job runs steps that execute various tasks. Set what job steps do when they finish running.")
- [B2C Commerce Job Steps](https://salesforcecommercecloud.github.io/b2c-dev-doc/docs/current/jobstepapi/html/index.html)