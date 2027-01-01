---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4e69ab4170b2e673687602343ea8205bf4dce862d498807295f7c1c35303e2fb
title: Creating Masking Filter Conditions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/data_mask_and_seed_creating_filter_conditions.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.data_mask_and_seed_creating_filter_conditions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a12a7b58489439db56e995d58a476fed285f8fa1f1e07a8f45c7f3e0749678b8
description: Add conditions to object record filters to narrow masking job results.
products:
  - Salesforce Platform
release: "264"
---
# Creating Masking Filter Conditions

Add conditions to object record filters to narrow masking job results.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Starter Suite</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Salesforce Data Mask add-on license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d18983e82">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18983e82 ">To create masking filter conditions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18983e82 ">Data Mask And Seed User permission set</td>

          </tr>
        </tbody>
      </table>

In the Filter Records dialog, when you select a filter condition field (Add a Filter field), a secondary dialog opens where you define the condition using the Field, Operator, and Value fields, as follows:

- Field: Select the object field to filter on, such as BillingState or AnnualRevenue
- Operator: Select a comparison operator, such as, Equals, Is NULL, or Greater or equal
- Value: Enter one or more values to compare against. For example, for operator Equals and the BillingState field, enter CA or for operator Greater or equal and the AnnualRevenue field, enter 1000000. For operators like Is NULL or Is not NULL, the Value field disappears because no value is needed. When entering multiple values, separate each of them with a comma.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-deploy_sandboxes-264-0-0-production-enus/365e2433-cc60-41ce-957f-6df6739855d2/images/icon_important.png)

Important Data Mask & Seed can filter encrypted object fields when the field's data (the field's Value) is protected with Shield Platform Encryption using deterministic encryption (and not Shield Platform Encryption's probabilistic encryption).

Select **Apply** to save the filter condition. The secondary dialog closes and the condition appears in the Filter Records dialog.

Select **Save** in the policy page, to save your updates. Unsaved changes are lost when you navigate away.

Filter Example: Filter Accounts in California with High Revenue

To mask only account records (policy object Account) that are located in the Canadian province of Ontario and that have an annual revenue greater than $3.5M:

1. Set Filter Logic to “All conditions are met (AND)”
2. Add the first condition:
    1. Field = "BillingState"
    2. Operator = "Equals"
    3. Value = "ON"
3. Add the second condition:
    1. Field = "AnnualRevenue"
    2. Operator = "Greater or equal"
    3. Value = "3500000"
4. Select **Apply** for each condition, then select **x** to close the dialog
5. In the policy page, select **Save** to save your added object filter

Edit Filter

To edit an existing filter, open the policy in Edit mode and select Edit Filters. In the Filter Records dialog, you can:

- Modify a filter condition - select the condition to open the secondary dialog. Change the Field, the Operator, or the Value, then select **Apply**
- Delete a filter condition - select the garbage can icon located to the right of the condition field
- Add a filter condition - select **\+ Add Filter** and define the new condition as described above in Add Filter Condition

Select **Save** in the policy page, to save your updates. Unsaved changes are lost when you navigate away.

#### See Also

- [Data Mask & Seed Policies Tab](https://help.salesforce.com/s/articleView?id=platform.data_mask_and_seed_policies_tab.htm&release=264.0.0&type=5 "Use the Policies tab to create, view, edit, and delete masking policies for your org.")
- [Create a Masking Policy](https://help.salesforce.com/s/articleView?id=platform.data_mask_and_seed_creating_masking_policy.htm&release=264.0.0&type=5 "Here’s how to create an initial masking policy to begin addressing your masking use case needs.")
- [Run a Masking Job](https://help.salesforce.com/s/articleView?id=platform.data_mask_and_seed_run_masking_policy.htm&release=264.0.0&type=5 "After creating a policy in your sandbox that addresses your masking use case needs, you can then manually run a masking job using that policy to mask your sandbox’s object data.")
- [Scheduled Masking Policies](https://help.salesforce.com/s/articleView?id=platform.data_mask_and_seed_scheduled_masking_policies.htm&release=264.0.0&type=5 "After creating a policy in your sandbox that addresses your masking use case needs, you can then schedule masking jobs to be automatically run using that policy to mask your sandbox’s object data.")
- [Filter Encrypted Data with Deterministic Encryption](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_deterministic.htm&type=5&language=en_US)