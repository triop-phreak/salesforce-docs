---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e74b40f9b15f79f2157e20cd68095f4ddffc26622a5742e817e741ea3fdda3a2
title: Set Up Lightning Experience Event Reminders
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/events_enable_reminders.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.events_enable_reminders.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 56ab512374ba1a698b9677433b5c73f6b23e9258aeec78161d3062f3b70bf0b7
description: With event reminders, your reps remember to show up for their meetings.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Set Up Lightning Experience Event Reminders

With event reminders, your reps remember to show up for their meetings.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience only</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d21991e44">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d21991e44 ">To edit a page layout:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d21991e44 ">Customize Application</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d21991e44 ">To customize the fields that display on tasks:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d21991e44 ">Customize Application and Modify All Data</td>
          </tr>
        </tbody>
      </table>

Admins can follow these steps to set up event reminders in Lightning Experience. Remember that the New Event global action doesn’t support event reminders, even though you can add them to the global action layout.

1. [Confirm that activity reminders are enabled](https://help.salesforce.com/articleView?id=activities_enable_activity_reminders.htm&language=en_US).
    
    This setting lets reps see event reminders pop up on the top corners of their browsers.
2. Confirm that in-app notifications are enabled. From Setup, enter Salesforce Notifications in the Quick Find box, then select **Salesforce Notifications**. Select **Enable in-app notifications**.
    
    This setting lets reps see event reminders in the global navigation notification list.
3. [Add the **Reminder Set** field to Event page layouts](https://help.salesforce.com/articleView?id=customize_layoutcreate.htm&language=en_US).