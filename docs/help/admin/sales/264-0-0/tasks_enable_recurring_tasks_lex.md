---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d09ac6255e91a12e5d94e81a22b869570436910a9f052ae29993e328bb79b8f2
title: Enable Recurring Tasks in Lightning Experience and the Salesforce Mobile App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/tasks_enable_recurring_tasks_lex.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.tasks_enable_recurring_tasks_lex.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a9651c68c34ebcb3131fc55b27bee68a93696c36cc2f2202a9dbf7df86af6130
description: Use recurring tasks to create tasks that repeat at a specified interval.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Enable Recurring Tasks in Lightning Experience and the Salesforce Mobile App

Use recurring tasks to create tasks that repeat at a specified interval.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience and all versions of the Salesforce mobile app</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All</strong> editions except <strong>Personal</strong></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d43652e65">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d43652e65 ">To enable recurring tasks:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d43652e65 ">Customize Application and Modify All Data</td>

          </tr>
        </tbody>
      </table>

1. From Setup, enter Activity Settings in the Quick Find box, then select **Activity Settings**.
2. Select **Enable Creation of Recurring Tasks**.
3. Click **Submit**.
4. Add the **Create Recurring Series of Tasks** field to the Task Detail section of your org’s Task page layouts.
    
    If the Salesforce Mobile and Lightning Experience Actions section on a Task page layout has been overridden, include the Delete Series and View Series actions from the Mobile & Lightning Actions category in the section. Add these actions if they’re not already there.
    
    To create recurring tasks in the Salesforce mobile app, deselect **Show simpler New Task form on mobile** on the Activity Settings page. The simpler New Task form doesn’t include the options for creating recurring tasks.

#### See Also

- [Enable Simpler Task Form in the Salesforce Mobile App](https://help.salesforce.com/s/articleView?id=sales.tasks_enable_simple_task_form.htm&release=264.0.0&type=5 "Display a New Task page with key task fields shown first.")