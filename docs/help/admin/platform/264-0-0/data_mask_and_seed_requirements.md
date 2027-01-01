---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bdca849476319da24f9bd1c31edbdef9b1355df685506ff8919965202f977c1f
title: Data Mask & Seed Requirements and Limitations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/data_mask_and_seed_requirements.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.data_mask_and_seed_requirements.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b5c3bdc8ac21f01c2844b4d7be21a0350f46213140a3c498ee5238b6f5399910
description: This topic provides the requirements and limitations that govern working with Data Mask & Seed. Before working with Data Mask & Seed, review these requirements and limitations.
products:
  - Salesforce Platform
release: "264"
---
# Data Mask & Seed Requirements and Limitations

This topic provides the requirements and limitations that govern working with Data Mask & Seed. Before working with Data Mask & Seed, review these requirements and limitations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Starter Suite</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Salesforce Data Mask add-on license.</td></tr></tbody></table>

## Requirements and Limitations

Before working with Data Mask & Seed, review the following requirements and limitations:

- Permissions and access
- Object masking constraints
- Custom library limits
- Masking job record and job concurrency caps

## Permissions and Access

- To access and work with the Data Mask & Seed application, assign users the following Permission Set License and Permission Set. Make sure to assign the Permission Set License before assigning the Permission Set:
    - **_Data Mask And Seed User_** Permission Set License
    - **_Data Mask and Seed User_** Permission Set

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-deploy_sandboxes-264-0-0-production-enus/365e2433-cc60-41ce-957f-6df6739855d2/images/icon_note.png)

Note If a masking job generates errors about certain object record fields that it can't mask due to missing permissions, manually add the missing permissions to the **_DMS Internal Only_** permission set and rerun the masking job. If you can't find the **_DMS Internal Only_** permission set, search for it by its original name — **_Data Mask and Seed_** permission set.

- To use the _Create with Einstein_ option to generate custom library info entries, you must have Einstein enabled for your user, which requires your org to have an Einstein license. If your org has this license, either a Salesforce admin or you can enable Einstein for your user.

To enable Einstein for Data Mask & Seed:

- Verify that your org has an Einstein license.
- In the UI Setup menu, enter Data Mask in the Quick Find field.
- Select the Data Mask & Seed settings page.
- Enable Einstein for your user.

## Object Masking

When you include the User object in a masking policy, Data Mask & Seed masks only the following types of users:

- `PowerCustomerSuccess`
- `CustomerSuccess`
- `CspLitePortal`
- `PowerPartner`
- `Partner`

## Custom Libraries

When using Salesforce’s Einstein utility to generate info entries for custom libraries, each Einstein generation of info entries is limited to a maximum of 100 entries.

## Masking Job Processing

Record Limits

- When a masking job exceeds 20,000,000 records, Data Mask & Seed runs the job, however:
    - The app doesn't preserve existing data distributions in the sandbox. This means that the app doesn't analyze the distribution of field values within an object's records during a sandbox masking job. Therefore, masking doesn't preserve the original frequency and proportion of field values across the records of each object
    - The app doesn't apply consistent field masking across objects. This means that the app doesn't apply the same masking value to identical fields that are found across multiple objects in your masking policy
- Per masking job, Data Mask & Seed supports masking a maximum of 350,000,000 records. At a job's outset, Data Mask & Seed first counts the candidate records to be masked to determine whether or not the job exceeds the maximum record limit. If the job exceeds this limit, Data Mask & Seed cancels the job, doesn't perform any masking and records an error message in the Masking Job Report.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-deploy_sandboxes-264-0-0-production-enus/365e2433-cc60-41ce-957f-6df6739855d2/images/icon_note.png)

Note If your masking job exceeds the maximum record limit, reduce the job's total number of records by either removing objects from the masking policy, applying object record filters in the masking policy, or the combined use of both approaches.

Concurrency Limit

- Per sandbox, Data Mask & Seed supports running a maximum of 12 masking jobs during the current 24-hour rolling window. When a sandbox exceeds this limit, new jobs are cancelled and an error message is recorded in the Masking Job Report of each cancelled job.

Bypassing Automations Limitations

Data Mask and Seed doesn't bypass automations when deleting records in the following scenarios:

- When deleting the Feed Items and History records of masked sandbox objects, during a masking job
- When deleting records for each one of three different sandbox objects - Case Comments, Email Messages, and Chatter Comments, as initiated by the user from the Associated PII section of the Data Mask & Seed Home page

Also, Data Mask & Seed doesn't bypass the Duplicate Detection automation. Therefore, duplicates may be created, unless the user manually disables the automation before the masking job (and should re-enable the automation, after the masking job completes).

## Related Topics

After reviewing these Data Mask & Seed requirements and limitations, you can begin working with the app:

- To create and edit masking policies, see [Create a Masking Policy](https://help.salesforce.com/s/articleView?id=platform.data_mask_and_seed_creating_masking_policy.htm&release=264.0.0&type=5 "Here’s how to create an initial masking policy to begin addressing your masking use case needs.") and the [Policies Tab](https://help.salesforce.com/s/articleView?id=platform.data_mask_and_seed_policies_tab.htm&release=264.0.0&type=5 "Use the Policies tab to create, view, edit, and delete masking policies for your org.")
- To create and edit custom libraries, see [Custom Libraries Overview](https://help.salesforce.com/s/articleView?id=platform.data_mask_and_seed_custom_libraries_overview.htm&release=264.0.0&type=5 "Custom libraries are user-defined collections of values that you can use to mask text or email fields in a masking policy.")
- Once you have created a masking policy that suits your masking needs, do any of the following:
    - Manually run a masking job using that policy, see [Run a Masking Job](https://help.salesforce.com/s/articleView?id=platform.data_mask_and_seed_run_masking_policy.htm&release=264.0.0&type=5 "After creating a policy in your sandbox that addresses your masking use case needs, you can then manually run a masking job using that policy to mask your sandbox’s object data.")
    - Schedule masking jobs to be automatically run using that policy, see [Schedule a Masking Policy](https://help.salesforce.com/s/articleView?id=platform.data_mask_and_seed_scheduled_masking_policies.htm&release=264.0.0&type=5 "After creating a policy in your sandbox that addresses your masking use case needs, you can then schedule masking jobs to be automatically run using that policy to mask your sandbox’s object data.")
- While a masking job is in progress or after the job completes, you can view the job's current status or review the completed job's results, see the [Jobs Tab](https://help.salesforce.com/s/articleView?id=platform.data_mask_and_seed_jobs_tab.htm&release=264.0.0&type=5 "Access the Data Mask & Seed Jobs tab to monitor running and completed masking jobs, view job details, and cancel jobs in progress. The Jobs tab is only available in sandboxes.")