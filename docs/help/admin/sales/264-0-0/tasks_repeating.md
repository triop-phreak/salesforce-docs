---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 707ef76e49b7b899c16b0241139a78b2e5831593b0bf102411c4f959f4650d6f
title: Repeat a Task
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/tasks_repeating.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.tasks_repeating.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 48da6f3bf40f83c7c6b2743aa8c6c2d499dd3af9df0ea6fda0e89b86f39a6096
description: Use repeating tasks to make a task recur a specified number of days after a trigger that you choose. The next task in the series is created only when the current task is due or marked completed. Repeating tasks are a streamlined alternative to regularly recurring tasks when you don’t have to get a task done on a specific day.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Repeat a Task

Use repeating tasks to make a task recur a specified number of days after a trigger that you choose. The next task in the series is created only when the current task is due or marked completed. Repeating tasks are a streamlined alternative to regularly recurring tasks when you don’t have to get a task done on a specific day.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic, Lightning Experience, and all versions of the Salesforce mobile app</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All</strong> editions except <strong>Personal</strong></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d96854e65">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d96854e65 ">To create repeating tasks:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d96854e65 ">Edit Tasks</td>

          </tr>
        </tbody>
      </table>

1. View a new or existing task.
2. For Repeat This Task, select **After due date** or **After date completed**. If you don’t see the repeating tasks option, ask your Salesforce administrator to add repeating tasks to a page layout.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)
    
    Note When tasks in a series are set to repeat after their due date, Salesforce doesn’t create recurrences that would have been due in the past. Instead, Salesforce keeps adding the interval until a repeated task has a due date in the future.
    
    For example, suppose that someone sets a task to repeat three days after it’s due. But, that person doesn’t complete the task (mark it Closed) until five days after it’s due. Instead of creating a task that’s already overdue, Salesforce gives the new task a due date of tomorrow. This due date is equivalent to 6 days after the due date; two intervals of three days each.
    
    If that person completes the repeating task (marks it Closed) before the due date, the next task is still due three days after the due date.
3. For Recurrence Interval, enter the number of days after the task’s due date or completed date when you want the next task to be due.

If Repeat This Task on an existing task is set to **(Task closed)**, it indicates that the task was closed as part of a repeating series. You can use this information to distinguish repeating tasks from other tasks for reporting purposes.

If you use Salesforce for Outlook to sync tasks, individual tasks in a repeating series are synced as they’re created.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note Task attachments aren’t included on repeated tasks. Instead, use Salesforce Files or include a URL that links to a shared drive.

#### See Also

- [Share Files Via Link](https://help.salesforce.com/s/articleView?id=experience.collab_files_sharing_via_link.htm&type=5&language=en_US)
- [Enable Recurring Tasks in Lightning Experience and the Salesforce Mobile App](https://help.salesforce.com/s/articleView?id=sales.tasks_enable_recurring_tasks_lex.htm&release=264.0.0&type=5 "Use recurring tasks to create tasks that repeat at a specified interval.")