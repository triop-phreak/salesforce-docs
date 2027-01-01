---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 22a19a32a291d57a81c78ccf41550ad1974171dea94567adf5d5d228dfbbeed4
title: Assign Users to Salesforce for Outlook (Retiring) Configurations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/outlookcrm_config_assign.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.outlookcrm_config_assign.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a18d4f0d015a542700dba8c86392065ad8923866219b10cc4409320f3927e2bf
description: After you define basic information for a Salesforce for Outlook configuration, you select the Salesforce for Outlook users that the configuration’s settings will apply to.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Assign Users to Salesforce for Outlook (Retiring) Configurations

After you define basic information for a Salesforce for Outlook configuration, you select the Salesforce for Outlook users that the configuration’s settings will apply to.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience, if <a href="https://help.salesforce.com/articleView?id=000351596&amp;type=1&amp;mode=1&amp;language=en_US" target="_blank">Salesforce Classic is available in your org</a>.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the purchase of Sales Cloud or Government Cloud in: <strong>Personal</strong>, <strong>Contact Manager</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d158674e92">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d158674e92 ">To view configurations:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d158674e92 ">View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d158674e92 ">To create, edit, or delete configurations:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d158674e92 ">Manage Email Client Configurations</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_important.png)

Important Full product retirement for Salesforce for Outlook is scheduled on January 30, 2027. See [Salesforce for Outlook Retirement](https://help.salesforce.com/s/articleView?id=000393445&type=1&mode=1&language=en_US). To keep integrating Microsoft Outlook with Salesforce, check out our next-generation products: the Outlook integration and Einstein Activity Capture. See [Move from Salesforce for Outlook (Retiring) to the Next-Generation Products](https://help.salesforce.com/articleView?id=outlookcrm_sfo_move_parent.htm&language=en_US).

1. From Setup, enter Outlook Configurations in the Quick Find box, then select **Outlook Configurations**.
2. If you're modifying an existing Outlook configuration, click **Edit** next to the one that you want to modify. Otherwise, click **New Outlook Configuration**, and then complete the required fields.
3. In the Assign Users and Profiles section, select either Profiles or Users in the Search dropdown list.
4. If you don't see the member you want to add, enter keywords in the search box and click **Find**.
5. Select members from the Available Members box, and click **Add** to add them to the group. If all available users are assigned to this configuration, the Users list is empty and you can only assign profiles.
6. To remove members, select those members and click **Remove**. If removed users are assigned to another active configuration through a profile, that other configuration is used the next time they open Outlook. Otherwise, removed users are unable to use Salesforce for Outlook.
7. Click **Save**. All changes take effect the next time data syncs for the users in this configuration. If you assign a user who is already assigned to a different configuration, that user is removed from the other configuration and assigned to this one. If an assigned user is also part of a profile assigned to another active configuration, the configuration that lists the user directly is used.

#### See Also

- [Create Salesforce for Outlook (Retiring) Configurations](https://help.salesforce.com/s/articleView?id=sales.outlookcrm_config_create.htm&release=264.0.0&type=5 "Before reps can start using Salesforce for Outlook, you define their experience by creating Outlook configurations. Outlook configurations define Salesforce for Outlook settings for reps, like which features reps have access to, and how reps’ records sync between Outlook and Salesforce. If you want to define unique settings for a subset of your sales team, create multiple Outlook configurations, and assign reps accordingly.")
- [Salesforce for Outlook (Retiring) Configurations and Email Application Publisher Layouts](https://help.salesforce.com/s/articleView?id=sales.outlookcrm_config_about.htm&release=264.0.0&type=5 "To set up your Salesforce for Outlook users with the settings they need, create Outlook configurations and email application publisher layouts.")
- [Set Up Email Options for Salesforce for Outlook (Retiring)](https://help.salesforce.com/s/articleView?id=sales.outlookcrm_config_email.htm&release=264.0.0&type=5 "Help your sales teams track important Microsoft® Outlook® emails related to Salesforce contacts and leads. And get those contacts and leads to appear directly in Outlook.")