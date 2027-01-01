---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 75e716877d41351ff6eea1f7809a953db00a48669e1b8b5c88eb7e30bd81ac1d
title: Create and Schedule a B2C Commerce Job
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_create_job.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_create_job.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1b68eeb1acf5feb7c8e11487c3e94fb69472084a60d1b7b6ae991168688530dd
description: Create a B2C Commerce job to execute various tasks, and then choose when it runs.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Create and Schedule a B2C Commerce Job

Create a B2C Commerce job to execute various tasks, and then choose when it runs.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

1. From the App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), find and select **Administration** | **Operations** | **Jobs**.
2. Click **New Job**.
3. Enter an ID and description.
4. Click **Create**.
5. (Optional) Schedule the job to run on a specific date or on a recurring basis.
    
    If you are not scheduling the job, skip to Step 6.
    
    On a sandbox, automatic time-based execution of custom jobs is disabled.
    
    1. On the job page, click the **Schedule and History** tab.
    2. Select **Enabled**.
    3. Under **Active**, select **Once** or **Recurring Interval**. For **Recurring Interval**, enter **From** and **To**.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)
        
        Note The Business Manager job scheduler supports precision only to the minute. While seconds are visible and editable in the interface, modifying them has no effect on the actual schedule.
    4. For recurring jobs, on the job page under **Run Time**, for **Every**, enter an amount and select **Minutes**, **Hours**, **Days**, **Weeks**, or **Months**. The amount is the length of the interval, not the number of times the job runs.
    5. If necessary, select one or more days under **Run Only On These Days:**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)
    
    Note A job doesn't start if a previous execution of the same job is still running, so it's important to understand how long a job takes to execute before scheduling it. It's also important to schedule jobs so that multiple jobs don't try to acquire a lock on the same object at the same time. Run as many as 15 jobs at the same time.
6. (Optional) To prevent modifying a resource while the job is operating on it, on the job page, click the **Resources** tab, and then click **Select...**. In **Resource Locks**, select **System Resource** or **Custom Resource**, set **Value**, and then click **Select**.
    
    For information about which resource to lock, see [System Resource Locks for B2C Commerce Jobs](https://help.salesforce.com/s/articleView?id=cc.b2c_system_resources_per_entity.htm&release=264.0.0&type=5 "When you create a B2C Commerce job, prevent another job from modifying system resources while your job is executing.").

#### See Also

- [Add Flows and Steps for B2C Commerce Jobs](https://help.salesforce.com/s/articleView?id=cc.b2c_add_job_flows_and_steps.htm&release=264.0.0&type=5 "B2C Commerce jobs run steps that execute various tasks. A flow controls the sequence in which B2C Commerce executes job steps.")
- [Set Failure Handling and Notifications for B2C Commerce Jobs](https://help.salesforce.com/s/articleView?id=cc.b2c_set_job_failure_handling.htm&release=264.0.0&type=5 "A B2C Commerce job runs steps that execute various tasks. Choose what the job does when it fails, and who receives an email notification of the failure.")
- [System Resource Locks for B2C Commerce Jobs](https://help.salesforce.com/s/articleView?id=cc.b2c_system_resources_per_entity.htm&release=264.0.0&type=5 "When you create a B2C Commerce job, prevent another job from modifying system resources while your job is executing.")
- [Run a B2C Commerce Job Manually](https://help.salesforce.com/s/articleView?id=cc.b2c_run_job_manually.htm&release=264.0.0&type=5 "Execute a B2C Commerce job manually as needed.")