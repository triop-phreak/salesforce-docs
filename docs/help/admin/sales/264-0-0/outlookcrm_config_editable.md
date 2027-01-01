---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5aeb7ad25d35525e173a21e20cce0a62b44fee45eae36ae64da12ce54815527e
title: Let Users Modify Salesforce for Outlook (Retiring) Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/outlookcrm_config_editable.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.outlookcrm_config_editable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 96c9607d24951bd3ef9f487b481a23ee3db48e3fd32b5445875f6fdf3904dde4
description: Let users modify their own Salesforce for Outlook settings by editing users’ Outlook configurations in Setup. After you do, users can modify their settings from their Personal Settings in Salesforce.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Let Users Modify Salesforce for Outlook (Retiring) Settings

Let users modify their own Salesforce for Outlook settings by editing users’ Outlook configurations in Setup. After you do, users can modify their settings from their Personal Settings in Salesforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience, if <a href="https://help.salesforce.com/articleView?id=000351596&amp;type=1&amp;mode=1&amp;language=en_US" target="_blank">Salesforce Classic is available in your org</a>.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the purchase of Sales Cloud or Government Cloud in: <strong>Personal</strong>, <strong>Contact Manager</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d158950e92">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d158950e92 ">To view configurations:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d158950e92 ">View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d158950e92 ">To create, edit, or delete configurations:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d158950e92 ">Manage Email Client Configurations</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_important.png)

Important Full product retirement for Salesforce for Outlook is scheduled on January 30, 2027. See [Salesforce for Outlook Retirement](https://help.salesforce.com/s/articleView?id=000393445&type=1&mode=1&language=en_US). To keep integrating Microsoft Outlook with Salesforce, check out our next-generation products: the Outlook integration and Einstein Activity Capture. See [Move from Salesforce for Outlook (Retiring) to the Next-Generation Products](https://help.salesforce.com/articleView?id=outlookcrm_sfo_move_parent.htm&language=en_US).

You can overwrite users' modifications anytime by selecting Overwrite configuration changes made by users in a configuration. After you save the updated configuration, the new settings replace the existing settings for users of the configuration the next time their data syncs.

1. From Setup, enter Outlook Configurations in the Quick Find box, then select **Outlook Configurations**.
2. Edit a configuration, and select any of the following options under Data Settings for each object being synced. You can allow users to modify:
    - Whether object is synced
    - Sync direction
    - Conflict behavior
    - Field mappings
    - Outlook folder for syncing
3. Click **Save**. All changes take effect the next time data syncs for the users in this configuration.