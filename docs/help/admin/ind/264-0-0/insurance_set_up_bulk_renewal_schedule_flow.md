---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 78d33afa2a88852d9519caa1fe0acbcaa03b40a897f3b417c11f0f5e798983fa
title: Schedule a Batch Job
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_set_up_bulk_renewal_schedule_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_set_up_bulk_renewal_schedule_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0853ebf4da272692e2323b3f5bbdc3a2444033cd3b25eeeeb0ada18e4f525357
description: Use a schedule-triggered flow to schedule your bulk policy renewal jobs to run automatically at a specified time and frequency. Make sure that each job run uses a unique identifier for easier monitoring of the policy renewal process. Schedule a custom Apex action by using the same approach.
products:
  - Insurance
release: "264"
---
# Schedule a Batch Job

Use a schedule-triggered flow to schedule your bulk policy renewal jobs to run automatically at a specified time and frequency. Make sure that each job run uses a unique identifier for easier monitoring of the policy renewal process. Schedule a custom Apex action by using the same approach.

1. In Setup, find and select **Flows**.
2. Click **New Flow**.
3. Select **Schedule-Triggered Flow**.
4. Set the start date, time, and frequency for the job.
5. Create a formula resource to generate a unique jobIdentifier for each run.
    1. Select **Formula** as the resource type.
    2. Enter an API name.
    3. Select **Text** as the data type.
    4. Consider these strategies based on how frequently jobs are triggered.
        
         
        | Format | Description |
        | --- | --- |
        | PolicyRenewal\_<unixtimestamp> | Unique if only one job is created per second. |
        | PolicyRenewal\_<unixtimestamp>\_<last 4 chars of Flow.InterviewGuid> | Unique for multiple jobs created per second. |
        | PolicyRenewal\_<Flow.InterviewGuid> | Unique for all jobs. |
        
        The last four characters of Flow.InterviewGuid isn't often unique, so they must not be used as a standalone identifier.
    5. Enter this formula.
        
        ```
        "PolicyRenewal_" & TEXT(UNIXTIMESTAMP(NOW())) & "_" & RIGHT({!$Flow.InterviewGuid}, 4)
        ```
        
        - Length of unixtimestamp is 10 characters.
        - Length of Flow.InterviewGuid is 43 characters.
6. Add the Action element to your flow.
7. In batch job actions, select your [batch job definition](https://help.salesforce.com/s/articleView?id=ind.insurance_set_up_bulk_renewal_batch_job_definition.htm&release=264.0.0&type=5 "Define a batch job that selects eligible insurance policies based on filter criteria and invokes a flow to process policies in bulk.").
    
    This batch job is used as an invocable action to be called when the scheduled flow runs.
8. Pass all the required batch job parameters to this action, including a unique jobIdentifier.
9. Save and activate the batch job.

#### See Also

- [Schedule a Batch Job](https://help.salesforce.com/s/articleView?id=ind.task_schedule_batch_flow.htm&type=5&language=en_US)