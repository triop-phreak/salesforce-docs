---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b6f2d152935cec547b45621cd21dccf53f673b976feebd226db3b0aedf7c3a0d
title: Enable Task Notifications in Lightning Experience
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/tasks_enable_task_notifications.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.tasks_enable_task_notifications.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 022d7d5487884794cbdb673240d8e0b9310d285519bfce9a8eadfb39921f37d1
description: With task notifications, your reps remember the things on their to-do lists.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Enable Task Notifications in Lightning Experience

With task notifications, your reps remember the things on their to-do lists.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All</strong> editions except <strong>Essentials</strong>, <strong>Personal</strong>, and <strong>Professional</strong></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d102474e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d102474e71 ">To edit a page layout:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d102474e71 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d102474e71 ">To customize the fields that display on tasks:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d102474e71 ">Customize Application and Modify All Data</td>

          </tr>
        </tbody>
      </table>

For your reps to receive reminders, you must enable Universal Notification Service (UNS). UNS is used for notifications in the Lightning Experience notification bell and is enabled by default.

1. From Setup, select **Object Manager**.
2. Click **Task**.
3. Open an existing task layout or create one.
4. Add the **Reminder Set** field to your Task Detail section of our org’s Task page layouts.
5. Deselect **Show simpler New Task form on mobile** on the Activity Settings page. The simpler New Task form doesn’t include the options for creating task notifications.
    
    Push notifications and reminders in the notification tray aren’t supported in the Salesforce mobile app. While reps can set and change notification settings in the Salesforce mobile app, they don’t receive notifications in it.

#### See Also

- [Enable Simpler Task Form in the Salesforce Mobile App](https://help.salesforce.com/s/articleView?id=sales.tasks_enable_simple_task_form.htm&release=264.0.0&type=5 "Display a New Task page with key task fields shown first.")