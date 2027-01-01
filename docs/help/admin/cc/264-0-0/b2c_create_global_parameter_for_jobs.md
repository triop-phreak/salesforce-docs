---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6875a2ea0cb4bfe5d2360a4e1d0c19664cc4783a860eb12b5da24a0f56667779
title: Create or Change a B2C Commerce Job Parameter
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_create_global_parameter_for_jobs.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_create_global_parameter_for_jobs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ac68184c355a0cbb745e43b5f8569c401fc0e5fe528dd66c498b0f659d5fb381
description: A job parameter is a saved value that a B2C Commerce job reuses on more than one step.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Create or Change a B2C Commerce Job Parameter

A job parameter is a saved value that a B2C Commerce job reuses on more than one step.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

If you change the value of a parameter, every step that uses it updates, so you don't edit each step. For example, create a parameter for ReplicationProcessID and set it to the ID of a specific replication process. If you change the value of ReplicationProcessID, B2C Commerce updates all steps that include that parameter.

Before you can create or change a job parameter, create the job and add its flows and steps. See [Create and Schedule a B2C Commerce Job](https://help.salesforce.com/s/articleView?id=cc.b2c_create_job.htm&release=264.0.0&type=5 "Create a B2C Commerce job to execute various tasks, and then choose when it runs.") and [Add Flows and Steps for B2C Commerce Jobs](https://help.salesforce.com/s/articleView?id=cc.b2c_add_job_flows_and_steps.htm&release=264.0.0&type=5 "B2C Commerce jobs run steps that execute various tasks. A flow controls the sequence in which B2C Commerce executes job steps.").

Create a job parameter from a field on a job step. Use it only for fields of the same type. When you open Job Parameters for a field, the list shows only parameters of that type. For example, a parameter created for a true or false field does not appear for a text field. You can change a parameter later, after you create it.

In B2C Commerce, from the App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), find and select **Administration** | **Operations** | **Jobs**, and then open the job.

1. Create a job step or select an existing one.
2. On the job page, click the **Job Steps** tab, and then click the job step for which you want to create a parameter.
3. In the Select and Configure Step window, click **Job Parameters** for the applicable job step.
4. In the Job Parameters window, click **Add Job Parameter**.
5. Enter a unique name for the parameter.
    
    Don't name the parameter SiteScope. That name is reserved for flows with scope of Site Parameter.
6. Enter a value for the parameter.
7. Click **Save**.
8. Click **Assign**.
9. To use the parameter in another job step:
    1. Click the step that you want to use the parameter for.
    2. Click **Job Parameters**.
    3. Select the parameter to use.
    4. Click **Assign**.
10. Change a job parameter.
    
    When you change a job parameter value, B2C Commerce updates every step that includes the parameter.
    
    1. On the **Job Steps** tab, select **Job Parameters**.
    2. Select the parameter you want to change and enter the new value.
    3. Click **Save**.

#### See Also

- [Configure B2C Commerce Jobs](https://help.salesforce.com/s/articleView?id=cc.b2c_creating_jobs.htm&release=264.0.0&type=5 "Create B2C Commerce jobs with the new job framework. Pipeline jobs from the earlier framework remain in Business Manager.")
- [Add Flows and Steps for B2C Commerce Jobs](https://help.salesforce.com/s/articleView?id=cc.b2c_add_job_flows_and_steps.htm&release=264.0.0&type=5 "B2C Commerce jobs run steps that execute various tasks. A flow controls the sequence in which B2C Commerce executes job steps.")