---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e2dc497567849b97b65cb9699c0a77e0c6ca07a1be23473e05ecedcdf8b6cb10
title: Batch Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/concept_batch_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.concept_batch_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8f24e66b12f0da5d172f7ec77c06501dceb55597c05bca66108e4f2636f29097
description: Batch Management helps companies optimize business processes that handle a high volume of standard and custom object records. Batch jobs run business processes configured in Salesforce Flow and business processes shipped or supported by other Salesforce products. Instead of handling all records at once, batch jobs execute processes in parts by using record subsets. Use scheduled flows to automate batch job runs and track their status in Monitor Workflow Services.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Batch Management

Batch Management helps companies optimize business processes that handle a high volume of standard and custom object records. Batch jobs run business processes configured in Salesforce Flow and business processes shipped or supported by other Salesforce products. Instead of handling all records at once, batch jobs execute processes in parts by using record subsets. Use scheduled flows to automate batch job runs and track their status in Monitor Workflow Services.

- **[Supported Editions and Permissions for Batch Management](https://help.salesforce.com/s/articleView?id=ind.concept_batch_management_editions.htm&release=264.0.0&type=5)**  
    Review the supported editions and availability for Batch Management. Then learn about how your product handles permissions and how to assign them.
- **[What's the Difference Between Batch Management and Batch Apex?](https://help.salesforce.com/s/articleView?id=ind.concept_batch_apex_diff.htm&release=264.0.0&type=5)**  
    Batch Apex requires admins or developers in your Salesforce org to write lines of code to automate the processing of large volumes of records. Conversely, Batch Management doesn't require a single line of code. It can be set up and maintained with only a few clicks in your org's user interface. Batch Management also helps you to monitor the batch jobs. Batch Management allows you to run multiple batch jobs as part of one scheduled flow.
- **[Choose Between File-Based and Condition-Based Processing for Batch Jobs](https://help.salesforce.com/s/articleView?id=ind.concept_batch_processing_types.htm&release=264.0.0&type=5)**  
    When creating a batch job, you can select records for processing by either uploading a file with specific record IDs, or by defining conditions that filter records.
- **[Batch Management Workflows](https://help.salesforce.com/s/articleView?id=ind.concept_workflow.htm&release=264.0.0&type=5)**  
    Batch Management has two distinct workflows: configuring a batch job for a business process and the automated workflow of batch job runs. Review the steps involved in each workflow for an overview of how to work with Batch Management.
- **[Key Batch Management Terms](https://help.salesforce.com/s/articleView?id=ind.concept_batch_key_terms.htm&release=264.0.0&type=5)**  
    Review the key terms that you come across while working with Batch Management.
- **[Create a Batch Job](https://help.salesforce.com/s/articleView?id=ind.task_create_batch_job.htm&release=264.0.0&type=5)**  
    Use a batch job to automate the processing of large volumes of records for a business process configured in Salesforce Flow.
- **[Run a Batch Job](https://help.salesforce.com/s/articleView?id=ind.task_schedule_batch_flow.htm&release=264.0.0&type=5)**  
    A flow is used to run batch jobs. After a batch job is activated, it appears as an action in the Flow Builder. Use the Batch Job action to schedule your batch job's runs.
- **[Monitor Your Batch Jobs](https://help.salesforce.com/s/articleView?id=ind.task_monitor_batches.htm&release=264.0.0&type=5)**  
    Monitor the status and health of your batch jobs using Monitor Workflow Services. You can monitor each instance of a batch job run and drill down to view details about each batch job part.
- **[Cancel a Batch Job Run](https://help.salesforce.com/s/articleView?id=ind.task_cancel_batch_job_run.htm&release=264.0.0&type=5)**  
    Cancel Batch Management jobs runs that are in progress, including ones running for a long time and using up your Salesforce org’s resources, and ones started by mistake.
- **[Submit Failed Records](https://help.salesforce.com/s/articleView?id=ind.task_submit_failed_records.htm&release=264.0.0&type=5)**  
    You can submit records that a Batch Management job run failed to process for processing again. You can resubmit all the records that failed or specific failed records.
- **[Delete a Batch Job Run](https://help.salesforce.com/s/articleView?id=ind.task_batch_job_run_delete.htm&release=264.0.0&type=5)**  
    You can delete batch job runs that are either completed or have failed. When you delete a run, its associated batch job parts and batch job part failed records are also deleted.
- **[Can I Share a Batch Job?](https://help.salesforce.com/s/articleView?id=ind.reference_batch_packaging.htm&release=264.0.0&type=5)**  
    You can share a batch job with other Salesforce orgs. Use change sets, managed packages, and unmanaged packages to share a batch job. Partner and independent software vendors (ISV) can also create and share batch jobs.
- **[Things to Keep in Mind While Using Batch Management](https://help.salesforce.com/s/articleView?id=ind.concept_batch_management_limits.htm&release=264.0.0&type=5)**  
    Here are a few things to keep in mind while using Batch Management.
- **[Batch Management Developer Resources](https://help.salesforce.com/s/articleView?id=ind.reference_batch_management_developer_resources.htm&release=264.0.0&type=5)**  
    Developers in your Salesforce org can use developer resources to create, activate, and run batch jobs.
- **[Delete Closed Cases Using Batch Management (Example)](https://help.salesforce.com/s/articleView?id=ind.concept_batch_job_example.htm&release=264.0.0&type=5)**  
    Thousands of cases get resolved and closed each week. Many admins want to automatically delete cases weekly based on case priority. In this example, we design a flow that automatically deletes closed cases. A batch job is created to select the case records and drive the business flow. Another flow is created to schedule the batch job to run each week.