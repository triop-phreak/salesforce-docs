---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0dfa77a864f0b8377a4cea106617c6b3396ddf7c2e5a17ccba55f3e853a0fa8f
title: Configure Event Filters for Lightning Sync and Salesforce for Outlook (Retiring)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/outlookcrm_config_event_filters.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.outlookcrm_config_event_filters.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bfec7d56b3ed83fa97ad336e2305014c767f7353300f65ce3e0c0179fec859fe
description: Specify which events sync between Microsoft® Outlook® and Salesforce for your sales teams.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Configure Event Filters for Lightning Sync and Salesforce for Outlook (Retiring)

Specify which events sync between Microsoft® Outlook® and Salesforce for your sales teams.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience, if <a href="https://help.salesforce.com/articleView?id=000351596&amp;type=1&amp;mode=1&amp;language=en_US" target="_blank">Salesforce Classic is available in your org</a>.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the purchase of Sales Cloud or Government Cloud in: <strong>Personal</strong>, <strong>Contact Manager</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d82171e92">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d82171e92 ">To view configurations:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d82171e92 ">View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d82171e92 ">To create, edit, or delete configurations:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d82171e92 ">Manage Email Client Configurations</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d82171e92 ">
              <span id="outlookcrm_config_event_filters__d1210e479"><a name="outlookcrm_config_event_filters__d1210e479"><!-- --></a>To create, edit, or delete datasets:</span>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d82171e92 ">
              <span id="outlookcrm_config_event_filters__d1210e485"><a name="outlookcrm_config_event_filters__d1210e485"><!-- --></a>Sync Direction can't be <kbd>Don't
                  sync</kbd></span>
            </td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_important.png)

Important Full product retirement for Salesforce for Outlook is scheduled on January 30, 2027. See [Salesforce for Outlook Retirement](https://help.salesforce.com/s/articleView?id=000393445&type=1&mode=1&language=en_US). To keep integrating Microsoft Outlook with Salesforce, check out our next-generation products: the Outlook integration and Einstein Activity Capture. See [Move from Salesforce for Outlook (Retiring) to the Next-Generation Products](https://help.salesforce.com/articleView?id=outlookcrm_sfo_move_parent.htm&language=en_US).

Datasets consist of filters that limit what records sync. For example, most users sync only current and future events, while some users need to also sync past events. Salesforce for Outlook syncs events based on their end dates rather than their start dates. For example, if you're syncing current and future events only, a two-day event that started yesterday still syncs.

The Data Sets section of the Outlook Configuration detail page shows a summary of the configuration's current event filters.

1. [Define a data set](https://help.salesforce.com/s/articleView?id=sales.outlookcrm_config_def_data_sets.htm&release=264.0.0&type=5 "Datasets consist of filters that limit what records sync. Each configuration must have a dataset in order for users to sync with Outlook.") for a configuration.
2. Under Events, enter one of these filters in the Greater or equal to field.
    
    - TODAY—Syncs events that end on or after today. The start time is 12:00 a.m.
    - LAST MONTH—Syncs events that ended on or after the first day of last month.
    - LAST N DAYS—Syncs events that ended on or after a specified number of days ago, such as LAST 30 DAYS.
3. You can use the **Get Record Count** button to check how many records sync for a sample Salesforce for Outlook user based on the configuration's filters.
4. Save the dataset.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note The following items don't sync: all-day events beginning on the first day you're configured to sync, event attendees, events that have occurred in the past (unless those events fall within an event filter that you’ve set), and recurring events that are created in Lightning Experience or the Salesforce mobile app (referred to as event series). Multiday events sync as single events in either direction. Multi-day events do sync.

#### See Also

- [Sample Lightning Sync and Salesforce for Outlook (Retiring) Datasets](https://help.salesforce.com/s/articleView?id=sales.outlookcrm_sample_data_sets.htm&release=264.0.0&type=5 "Because users with the same role usually have similar data sync requirements, many administrators create sync configurations based on the positions in their organization. The following sample datasets are for common Salesforce groups. Your Salesforce for Outlook and Lightning Sync users have unique needs, but you can use these examples as a reference to help you get started creating Outlook configurations (for Salesforce for Outlook users) and Lightning Sync configurations (for Lightning Sync users).")
- [Check the Size of Salesforce for Outlook (Retiring) Datasets](https://help.salesforce.com/s/articleView?id=sales.outlookcrm_config_test_size.htm&release=264.0.0&type=5 "You can use the Get Record Count button to check how many records sync for a sample Salesforce for Outlook user based on the configuration's filters. If the numbers are too high or low, you can adjust the filters and check the size again. The maximum record count is 5000 per object.")
- [How Events Sync with Salesforce for Outlook (Retiring)](https://help.salesforce.com/s/articleView?id=sales.outlookcrm_sync_events.htm&release=264.0.0&type=5 "You can keep your Outlook and Salesforce events in sync using Salesforce for Outlook. After an event is in Salesforce, you can assign it to related records, such as contacts, accounts, opportunities, and so on. Syncing events also lets you maintain an accurate view of your availability when you create events and request meetings from your Salesforce calendar.")