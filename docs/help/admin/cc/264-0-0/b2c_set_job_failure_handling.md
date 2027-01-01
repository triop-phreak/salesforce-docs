---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 52c022df443b2746f988a47ba03df1de70990a16e487d175cb1ca29ce7efa10c
title: Set Failure Handling and Notifications for B2C Commerce Jobs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_set_job_failure_handling.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_set_job_failure_handling.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a2b32b317594a4e540abc940ed9693a0c304235194b57e21307ecd2b4b9aeb61
description: A B2C Commerce job runs steps that execute various tasks. Choose what the job does when it fails, and who receives an email notification of the failure.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Set Failure Handling and Notifications for B2C Commerce Jobs

A B2C Commerce job runs steps that execute various tasks. Choose what the job does when it fails, and who receives an email notification of the failure.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

Before you can set failure handling and notifications, create the job and add its flows and steps. See [Create and Schedule a B2C Commerce Job](https://help.salesforce.com/s/articleView?id=cc.b2c_create_job.htm&release=264.0.0&type=5 "Create a B2C Commerce job to execute various tasks, and then choose when it runs.") and [Add Flows and Steps for B2C Commerce Jobs](https://help.salesforce.com/s/articleView?id=cc.b2c_add_job_flows_and_steps.htm&release=264.0.0&type=5 "B2C Commerce jobs run steps that execute various tasks. A flow controls the sequence in which B2C Commerce executes job steps.").

In B2C Commerce Business Manager, choose what the job does on failure and who receives a status email.

1. To configure error handling for the job:
    1. From the App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), find and select **Administration** | **Operations** | **Jobs**, and then open the job.
    2. On the job page, click the **Failure Handling** tab.
    3. Select a failure rule. The failure rule is invoked after a job finishes with an ERROR status.
        
        - **Continue As Scheduled**: The job runs at the next scheduled time.
        - **Stop On Error**: The schedule turns off, so the job doesn't run again.
        - **Retry**: The job restarts. Set how many times it retries and how long it waits between tries.
2. To send email notifications about the job status:
    1. On the job page, click the **Notification** tab.
    2. Select **Enabled**.
    3. Under **Select Events to Receive Notifications About:**, select at least one event that triggers a notification: **Ok**, **Error**, **Long Runtime**, or **Retry**.
    4. Enter the email addresses in **From**, **To**, **CC**, and **BCC**. **From** and **To** are required.
    5. (Optional) Select **Enabled** in **Long Runtime Detection** and specify the run time.

#### See Also

- [Configure B2C Commerce Jobs](https://help.salesforce.com/s/articleView?id=cc.b2c_creating_jobs.htm&release=264.0.0&type=5 "Create B2C Commerce jobs with the new job framework. Pipeline jobs from the earlier framework remain in Business Manager.")
- [Add Flows and Steps for B2C Commerce Jobs](https://help.salesforce.com/s/articleView?id=cc.b2c_add_job_flows_and_steps.htm&release=264.0.0&type=5 "B2C Commerce jobs run steps that execute various tasks. A flow controls the sequence in which B2C Commerce executes job steps.")
- [Run a B2C Commerce Job Manually](https://help.salesforce.com/s/articleView?id=cc.b2c_run_job_manually.htm&release=264.0.0&type=5 "Execute a B2C Commerce job manually as needed.")
- [View B2C Commerce Job History](https://help.salesforce.com/s/articleView?id=cc.b2c_view_job_history.htm&release=264.0.0&type=5 "View the B2C Commerce job history page to see information about jobs, including status, end time, and duration.")