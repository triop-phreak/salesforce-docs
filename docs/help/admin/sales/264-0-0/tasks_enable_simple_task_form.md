---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 639c2d66d66401b48c479ca658c06f381473a255bac1db354ebcc5b3b44e0555
title: Enable Simpler Task Form in the Salesforce Mobile App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/tasks_enable_simple_task_form.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.tasks_enable_simple_task_form.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 97376eb68daf284ed8ebd467d4df438e9b30daed28228e3c9b55651f58c7e8e6
description: Display a New Task page with key task fields shown first.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Enable Simpler Task Form in the Salesforce Mobile App

Display a New Task page with key task fields shown first.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience and all versions of the Salesforce mobile app</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All</strong> editions except <strong>Personal</strong></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d108306e65">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d108306e65 ">To enable simpler tasks in the Salesforce mobile app:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d108306e65 ">Customize Application and Modify All Data</td>

          </tr>
        </tbody>
      </table>

1. From Setup, enter Activity Settings in the Quick Find box, then select **Activity Settings**.
2. Select **Show simpler New Task form on mobile**.
3. Click **Submit**.
    
    This form doesn’t allow the creation of task reminders or recurring tasks, or the use of predefined subjects.

These hard-coded fields always appear in the Salesforce mobile app, no matter which fields are on the action page layout:

- Subject
- Comments
- Name
- Related To
- Due Date

If you use custom quick actions in publisher layouts used in the Salesforce mobile app, you must use the default Subject field, or the layout isn’t shown to mobile users.

#### See Also

- [Enable Recurring Tasks in Lightning Experience and the Salesforce Mobile App](https://help.salesforce.com/s/articleView?id=sales.tasks_enable_recurring_tasks_lex.htm&release=264.0.0&type=5 "Use recurring tasks to create tasks that repeat at a specified interval.")
- [Enable Task Notifications in Lightning Experience](https://help.salesforce.com/s/articleView?id=sales.tasks_enable_task_notifications.htm&release=264.0.0&type=5 "With task notifications, your reps remember the things on their to-do lists.")