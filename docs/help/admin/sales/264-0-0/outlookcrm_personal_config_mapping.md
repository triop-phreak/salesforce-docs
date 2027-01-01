---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2814e7fb385c930ed7a8587fb041a106ce5b4a9bce84c4c771e9f8eef732285e
title: Specify Which Salesforce Fields Sync to Microsoft® Outlook®
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/outlookcrm_personal_config_mapping.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.outlookcrm_personal_config_mapping.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4eec0e66f297c35441b8853e28e81a2cb72694e7be6818984fba84d02a77f88b
description: Depending on your Salesforce for Outlook permissions, map fields from the Salesforce records you sync to Outlook.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Specify Which Salesforce Fields Sync to Microsoft® Outlook®

Depending on your Salesforce for Outlook permissions, map fields from the Salesforce records you sync to Outlook.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience, if <a href="https://help.salesforce.com/articleView?id=000351596&amp;type=1&amp;mode=1&amp;language=en_US" target="_blank">Salesforce Classic is available in your org</a>.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the purchase of Sales Cloud or Government Cloud in: <strong>Personal</strong>, <strong>Contact Manager</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d174801e93">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d174801e93 ">
              <span>To access your Salesforce for Outlook
                configuration</span>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d174801e93 ">
              <span>Assigned to an active configuration</span>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d174801e93 ">To change field mappings</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d174801e93 ">Let users modify Field mappings in configuration</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_important.png)

Important Full product retirement for Salesforce for Outlook is scheduled on January 30, 2027. See [Salesforce for Outlook Retirement](https://help.salesforce.com/s/articleView?id=000393445&type=1&mode=1&language=en_US). To keep integrating Microsoft Outlook with Salesforce, check out our next-generation products: the Outlook integration and Einstein Activity Capture. See [Move from Salesforce for Outlook (Retiring) to the Next-Generation Products](https://help.salesforce.com/articleView?id=outlookcrm_sfo_move_parent.htm&language=en_US).

Field mappings define which Salesforce and Outlook fields correspond when items sync between the two systems.

1. From your personal settings in Salesforce, search for Salesforce for Outlook. Then click **View My Configuration**.
2. Under Data Settings, click **Edit Field Mappings** under Contacts, Events, or Tasks to display all the fields for records on that object.
3. Review what Salesforce fields are mapping to each Outlook field.
4. Edit the Salesforce or Outlook field mappings you want to change, or create mappings for custom fields. Salesforce for Outlook lets you edit any field mapping with a picklist. You can add more mappings at the bottom of the list. You can remove mappings by clicking the X next to the mapping.
    
    ![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_warning.png)
    
    Warning If you map a custom field that is universally required, make sure that it has a default value to avoid errors. Also, mapping custom fields that require validation by Salesforce can cause sync errors. For example, you map a custom Salesforce field that requires a unique value. If you enter a non-unique value in the Outlook field, you receive a sync error.
5. Click **Save**. Field mappings begin syncing on items the next time those items are updated in either Salesforce or Outlook. Return to your original settings anytime by clicking **Revert to default** at the top of your modified configuration. Your administrator can change your settings as needed.

#### See Also

- [Manage Your Salesforce for Outlook (Retiring) Configuration](https://help.salesforce.com/s/articleView?id=sales.outlookcrm_personal_configs.htm&release=264.0.0&type=5 "Depending on whether your administrator lets you change your settings, customize Salesforce for Outlook to fit your specific needs.")