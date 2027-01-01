---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ef62b8363a76d3fce6cc6d03ba530ed60ab2f605137a20cec70b2636a7cc54b0
title: Run a Masking Job
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/data_mask_and_seed_run_masking_policy.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.data_mask_and_seed_run_masking_policy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 10449d2d6769273f3785df8affb06437fbbc659be0d82ed8ce8344ed7bd733c7
description: After creating a policy in your sandbox that addresses your masking use case needs, you can then manually run a masking job using that policy to mask your sandbox’s object data.
products:
  - Salesforce Platform
release: "264"
---
# Run a Masking Job

After creating a policy in your sandbox that addresses your masking use case needs, you can then manually run a masking job using that policy to mask your sandbox’s object data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Starter Suite</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Salesforce Data Mask add-on license.</td></tr></tbody></table>

Given that you created a policy in your sandbox addressing your masking use case needs, you can now manually run a masking job using that policy to mask your sandbox’s object data. To run a masking job, open a sandbox policy in view-only mode and in the displayed policy page, select the Run Now button. Selecting this button opens the Run Masking Job dialog.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-deploy_sandboxes-264-0-0-production-enus/365e2433-cc60-41ce-957f-6df6739855d2/images/icon_important.png)

Important You can only run masking jobs in sandboxes. The Run Now button is disabled in production org policies.

The Run Masking Job dialog displays the (view-only) policy name and the policy description (field is empty when description hasn’t been provided). Select the Run button to start the masking job.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-deploy_sandboxes-264-0-0-production-enus/365e2433-cc60-41ce-957f-6df6739855d2/images/icon_important.png)

Important At the start of a masking job, Data Mask & Seed automatically bypasses Salesforce automations enabled for the sandbox to prevent them from interfering with masking processing. The affected automations are any custom workflow rules, triggers, validation rules, and automations from installed managed packages. Although the affected automations are bypassed, they remain enabled for the sandbox.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-deploy_sandboxes-264-0-0-production-enus/365e2433-cc60-41ce-957f-6df6739855d2/images/icon_important.png)

Important After updating the records with the masked data, if History Tracking or Feed Tracking are enabled for the masked objects, Data Mask & Seed automatically deletes all the history records for these objects and all the feed records that contain field changes.

The UI closes the Run Masking Job dialog and immediately opens the Jobs tab and its currently pinned list view. The masking job that you just started appears as an entry in the presented table, where you monitor the job’s progress. For details about the Jobs tab, see [Monitor Masking Jobs from the Jobs Tab](https://help.salesforce.com/s/articleView?id=platform.data_mask_and_seed_jobs_tab.htm&release=264.0.0&type=5 "Access the Data Mask & Seed Jobs tab to monitor running and completed masking jobs, view job details, and cancel jobs in progress. The Jobs tab is only available in sandboxes.").

#### See Also

- [Monitor Masking Jobs from the Jobs Tab](https://help.salesforce.com/s/articleView?id=platform.data_mask_and_seed_jobs_tab.htm&release=264.0.0&type=5 "Access the Data Mask & Seed Jobs tab to monitor running and completed masking jobs, view job details, and cancel jobs in progress. The Jobs tab is only available in sandboxes.")
- [Data Mask & Seed Policies Tab](https://help.salesforce.com/s/articleView?id=platform.data_mask_and_seed_policies_tab.htm&release=264.0.0&type=5 "Use the Policies tab to create, view, edit, and delete masking policies for your org.")
- [Scheduled Masking Policies](https://help.salesforce.com/s/articleView?id=platform.data_mask_and_seed_scheduled_masking_policies.htm&release=264.0.0&type=5 "After creating a policy in your sandbox that addresses your masking use case needs, you can then schedule masking jobs to be automatically run using that policy to mask your sandbox’s object data.")