---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3e86fad4434cb8b2f91f393d38cc2a63dd187480e1fe4c46cf9fecb7403dfae6
title: Learn about Datasets for Salesforce for Outlook (Retiring)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/outlookcrm_learning_about_data_sets.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.outlookcrm_learning_about_data_sets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 47e66951e9d3b20e53d92420f768acd51bbfa4df1efe617343b73cbf3320b11e
description: Describes how datasets work in Salesforce for Outlook.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Learn about Datasets for Salesforce for Outlook (Retiring)

Describes how datasets work in Salesforce for Outlook.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience, if <a href="https://help.salesforce.com/articleView?id=000351596&amp;type=1&amp;mode=1&amp;language=en_US" target="_blank">Salesforce Classic is available in your org</a>.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the purchase of Sales Cloud or Government Cloud in: <strong>Personal</strong>, <strong>Contact Manager</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d26027e90">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26027e90 ">To view configurations:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26027e90 ">View Setup and Configuration</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26027e90 ">To create, edit, or delete configurations:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26027e90 ">Manage Email Client Configurations</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26027e90 ">
            <span id="outlookcrm_learning_about_data_sets__d721e479"><a name="outlookcrm_learning_about_data_sets__d721e479"><!-- --></a>To create, edit, or delete datasets:</span>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26027e90 ">
            <span id="outlookcrm_learning_about_data_sets__d721e485"><a name="outlookcrm_learning_about_data_sets__d721e485"><!-- --></a>Sync Direction can't be <kbd>Don't
                sync</kbd></span>
          </td>

        </tr>
      </tbody>
    </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_important.png)

Important Full product retirement for Salesforce for Outlook is scheduled on January 30, 2027. See [Salesforce for Outlook Retirement](https://help.salesforce.com/s/articleView?id=000393445&type=1&mode=1&language=en_US). To keep integrating Microsoft Outlook with Salesforce, check out our next-generation products: the Outlook integration and Einstein Activity Capture. See [Move from Salesforce for Outlook (Retiring) to the Next-Generation Products](https://help.salesforce.com/articleView?id=outlookcrm_sfo_move_parent.htm&language=en_US).

Datasets consist of filters that limit what records sync.

## Knowing What Syncs

Salesforce for Outlook syncs records based on definitions in data sets, along with records related to them.

## Understanding Limits to Datasets

When using data sets, users can sync up to 5,000 records per filter between Microsoft® Outlook® and Salesforce at a time. This means that if users have more than 5,000 records to sync based on the configuration of their data sets, Salesforce for Outlook don't sync some of them. In addition, users find that syncing these large quantities of records can slow down the sync process. You can, however, increase the limits for the number of records users can sync. Keep in mind that you can't reduce the likelihood of the sync process slowing down.

## Increasing Limits to Datasets

If your users are working with more than 5,000 records, you can configure their datasets so that they can sync larger quantities of records. Edit their datasets to include additional filters. For example, under Filter By Record Ownership in the Contact Filters section, choose **Selected Contacts**. Then, choose **User's Records** under Contacts, Contacts on Opportunities, and Contacts on Accounts. Because the dataset now has three filters, your users can now sync up to 15,000 contact records.

Keep in mind that these various filters you set up don't necessarily select records that are mutually exclusive. Therefore, the sync process doesn’t sync exactly 15,000 records. To avoid this situation, you can further refine the group of contacts you want to sync. Define additional parameters under Filter By Additional Objects and Fields.

After defining the filters, you can get a record count for your users in the Data Set Size section. To do so, enter a user, and then click **Get Record Count**. If your users still exceed sync limits for the filters you set up, your users can find that the sync process selects records in a random fashion.

## About Person Accounts

If your organization enabled person accounts and your users have more than 5,000 records in Salesforce, data sets work in a different way. Specifically, Salesforce runs a query first on person accounts that match filter criteria, and then on contacts assigned to these accounts. So it's possible for the sync process to reach the 5,000 record limit (including person accounts and contacts) and not include some of the contacts your users expect to sync.

#### See Also

- [Configure Contact Filters for Salesforce for Outlook (Retiring)](https://help.salesforce.com/s/articleView?id=sales.outlookcrm_config_contact_filters.htm&release=264.0.0&type=5 "Specify which contacts sync between Microsoft® Outlook® and Salesforce for your sales teams.")
- [Configure Event Filters for Lightning Sync and Salesforce for Outlook (Retiring)](https://help.salesforce.com/s/articleView?id=sales.outlookcrm_config_event_filters.htm&release=264.0.0&type=5 "Specify which events sync between Microsoft® Outlook® and Salesforce for your sales teams.")
- [Create Task Filters for Salesforce for Outlook (Retiring)](https://help.salesforce.com/s/articleView?id=sales.outlookcrm_config_task_filters.htm&release=264.0.0&type=5 "Specify which tasks sync between Microsoft® Outlook® and Salesforce for your sales teams.")
- [Check the Size of Salesforce for Outlook (Retiring) Datasets](https://help.salesforce.com/s/articleView?id=sales.outlookcrm_config_test_size.htm&release=264.0.0&type=5 "You can use the Get Record Count button to check how many records sync for a sample Salesforce for Outlook user based on the configuration's filters. If the numbers are too high or low, you can adjust the filters and check the size again. The maximum record count is 5000 per object.")