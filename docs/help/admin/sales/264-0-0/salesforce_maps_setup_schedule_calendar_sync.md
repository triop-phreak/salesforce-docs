---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0cccb56d908727cd8e3caf8e8b852cfc2da3c97acf622a31977979f3526fb438
title: Set Up Calendar Sync for Salesforce Maps Schedule
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/salesforce_maps_setup_schedule_calendar_sync.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_setup_schedule_calendar_sync.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 05620db63ab2fd08dd1f720b45b9ff14bcbf65418b1799ade9e383a68f137432
description: Integrate Maps Schedule with Outlook or Google Calendar to maintain consistent event data across platforms.
products:
  - Sales Cloud
  - Salesforce Maps
release: "264"
---
# Set Up Calendar Sync for Salesforce Maps Schedule

Integrate Maps Schedule with Outlook or Google Calendar to maintain consistent event data across platforms.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Lightning Experience</strong> and <strong>Salesforce Classic</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d18166e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18166e74 ">To configure calendar sync:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18166e74 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

1. From Setup, configure calendar sync at the Salesforce platform level by using Einstein Activity Capture (for Outlook) or the Google Workspace integration. For setup details, see the Einstein Activity Capture or Google Workspace integration documentation.
2. Verify that calendar events sync correctly to the Salesforce Calendar.
3. In Maps, open the **Schedule** tab and confirm that the events you synced now also appear in Maps Schedule.