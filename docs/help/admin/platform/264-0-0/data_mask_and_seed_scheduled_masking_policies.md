---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8c0c55b0430b137cc10350a48584f8a02a61638662060786ecc5f379020ecd60
title: Scheduled Masking Policies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/data_mask_and_seed_scheduled_masking_policies.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.data_mask_and_seed_scheduled_masking_policies.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0f094dc8c2d148189d9f4a41f443b2563cb8153e2c46ba77ecf5a9b9cb4510c8
description: After creating a policy in your sandbox that addresses your masking use case needs, you can then schedule masking jobs to be automatically run using that policy to mask your sandbox’s object data.
products:
  - Salesforce Platform
release: "264"
---
# Scheduled Masking Policies

After creating a policy in your sandbox that addresses your masking use case needs, you can then schedule masking jobs to be automatically run using that policy to mask your sandbox’s object data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Starter Suite</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Salesforce Data Mask add-on license.</td></tr></tbody></table>

Given that you created a policy in your sandbox addressing your masking use case needs, you can now schedule masking jobs to be automatically run, either on a recurring or a one time basis, using that policy to mask your sandbox’s object data. The option to schedule a policy to be automatically run in masking jobs is in addition to the option of manually running an individual masking job using that policy. Scheduling is useful for routine masking jobs, such as masking sandbox data every weekend.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-deploy_sandboxes-264-0-0-production-enus/365e2433-cc60-41ce-957f-6df6739855d2/images/icon_important.png)

Important At the start of a masking job, Data Mask & Seed automatically bypasses Salesforce automations enabled for the sandbox to prevent them from interfering with masking processing. The affected automations are any custom workflow rules, triggers, validation rules, and automations from installed managed packages. Although the affected automations are bypassed, they remain enabled for the sandbox.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-deploy_sandboxes-264-0-0-production-enus/365e2433-cc60-41ce-957f-6df6739855d2/images/icon_important.png)

Important After updating the records with the masked data, if History Tracking or Feed Tracking are enabled for the masked objects, Data Mask & Seed automatically deletes all the history records for these objects and all the feed records that contain field changes.

To schedule a policy, open a sandbox policy in view-only mode and in the displayed policy page, select the Schedule button. Selecting this button opens the Schedule Policy dialog. Use this dialog to perform any of the following tasks:

- Define a masking job schedule for the sandbox policy
- Modify the existing schedule for the sandbox policy, if defined
- Delete the existing schedule for the sandbox policy, if defined

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-deploy_sandboxes-264-0-0-production-enus/365e2433-cc60-41ce-957f-6df6739855d2/images/icon_important.png)

Important You can only run masking jobs in sandboxes. The Schedule button is disabled in production org policies.

- **[Define Masking Policy Schedules](https://help.salesforce.com/s/articleView?id=platform.data_mask_and_seed_edit_policy_schedules.htm&release=264.0.0&type=5)**  
    Create, edit, or delete masking policy schedules to control automated data masking.

#### See Also

- [Monitor Masking Jobs from the Jobs Tab](https://help.salesforce.com/s/articleView?id=platform.data_mask_and_seed_jobs_tab.htm&release=264.0.0&type=5 "Access the Data Mask & Seed Jobs tab to monitor running and completed masking jobs, view job details, and cancel jobs in progress. The Jobs tab is only available in sandboxes.")
- [Run a Masking Job](https://help.salesforce.com/s/articleView?id=platform.data_mask_and_seed_run_masking_policy.htm&release=264.0.0&type=5 "After creating a policy in your sandbox that addresses your masking use case needs, you can then manually run a masking job using that policy to mask your sandbox’s object data.")
- [Data Mask & Seed Policies Tab](https://help.salesforce.com/s/articleView?id=platform.data_mask_and_seed_policies_tab.htm&release=264.0.0&type=5 "Use the Policies tab to create, view, edit, and delete masking policies for your org.")