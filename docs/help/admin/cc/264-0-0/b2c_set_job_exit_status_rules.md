---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c4115c733a7a519a6cd0d8bec9e05219930d85915fc985acf335c1e16002f0f1
title: Set Exit Status Rules for B2C Commerce Jobs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_set_job_exit_status_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_set_job_exit_status_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6be2951992f92b45ce6e99262a1a1501535deb1da8f1fab4663606221d890969
description: A B2C Commerce job runs steps that execute various tasks. Set what job steps do when they finish running.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Set Exit Status Rules for B2C Commerce Jobs

A B2C Commerce job runs steps that execute various tasks. Set what job steps do when they finish running.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

Before you can set exit status rules, create the job and add its flows and steps. See [Create and Schedule a B2C Commerce Job](https://help.salesforce.com/s/articleView?id=cc.b2c_create_job.htm&release=264.0.0&type=5 "Create a B2C Commerce job to execute various tasks, and then choose when it runs.") and [Add Flows and Steps for B2C Commerce Jobs](https://help.salesforce.com/s/articleView?id=cc.b2c_add_job_flows_and_steps.htm&release=264.0.0&type=5 "B2C Commerce jobs run steps that execute various tasks. A flow controls the sequence in which B2C Commerce executes job steps.").

From the App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), find and select **Administration** | **Operations** | **Jobs**, and then open the job.

On the job page, click the **Job Steps** tab and open the step.

Job step exit status codes indicate whether a job step has executed successfully.

1. In **Exit Status Rules**, click **Add Rule** for each exit status, and select the action for that status.
    
    Typically, exit code ERROR indicates that the job step has failed. Exit code OK indicates success. By default, the exit code ERROR maps to the **Stop Job** action. All other exit codes map to the **Continue** action by default. Under **Continue With**, **Next Step** is selected.
2. For each exit status code and \* in the **On** field, select an **Action**.
    
    \* is a wildcard that indicates any exit status code without a rule.
    
    - **Stop Job**: No more job steps are executed. The entire job execution has failed. If the step is part of a parallel flow and other steps are still executing in parallel to the failed step, the job execution fails when the parallel steps finish executing.
    - **Stop Flow**: Subsequent job steps in the same flow are skipped and execution continues with the next flow.
    - **Continue**: If there are more steps in the same flow, execution continues with the next step in the flow. If there aren't any more steps in the same flow, execution continues with the next step of the next flow.
    - **Continue With**: Select a step in the same flow. **Next Step** runs the following step.
3. Click **Add Rule** to add another exit status rule.
4. Click **Assign**.

#### See Also

- [Configure B2C Commerce Jobs](https://help.salesforce.com/s/articleView?id=cc.b2c_creating_jobs.htm&release=264.0.0&type=5 "Create B2C Commerce jobs with the new job framework. Pipeline jobs from the earlier framework remain in Business Manager.")
- [Add Flows and Steps for B2C Commerce Jobs](https://help.salesforce.com/s/articleView?id=cc.b2c_add_job_flows_and_steps.htm&release=264.0.0&type=5 "B2C Commerce jobs run steps that execute various tasks. A flow controls the sequence in which B2C Commerce executes job steps.")
- [Set Failure Handling and Notifications for B2C Commerce Jobs](https://help.salesforce.com/s/articleView?id=cc.b2c_set_job_failure_handling.htm&release=264.0.0&type=5 "A B2C Commerce job runs steps that execute various tasks. Choose what the job does when it fails, and who receives an email notification of the failure.")