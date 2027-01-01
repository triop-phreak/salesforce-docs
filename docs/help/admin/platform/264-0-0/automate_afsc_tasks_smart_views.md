---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c4c6f672fe7f3bcfdc3bde7508dcf95571b2f86ed5aefc7a11775eaf97796106
title: Complete Multiple Tasks at a Time in Regrello
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_afsc_tasks_smart_views.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_afsc_tasks_smart_views.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a322ee819db7b22a686bede0b222e5d894375cf5db60f07a1e4d4e180946dec9
description: When you have 5 or more tasks of the same name and type from the same blueprint, Regrello creates a smart view. From the smart view, you can enter information and complete multiple tasks at a time.
products:
  - Cross Cloud
release: "264"
---
# Complete Multiple Tasks at a Time in Regrello

When you have 5 or more tasks of the same name and type from the same blueprint, Regrello creates a smart view. From the smart view, you can enter information and complete multiple tasks at a time.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="1" style="text-align:left;vertical-align:top;" id="d29722e39">License Required</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="License Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d29722e39 ">
              <p>This feature is a workspace that’s external to your Salesforce org and requires
                a Regrello license. </p>
              <p style="margin-bottom:0;">To purchase a Regrello license, contact your Salesforce account
                executive.</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d29722e73">Role or Access Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Role or Access Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d29722e73 ">To complete tasks in Regrello:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d29722e73 ">Log in access</td>

          </tr>
        </tbody>
      </table>

A smart view shows on your Tasks page when you're assigned 5 or more tasks that share the same name and type from the same blueprint. Instead of opening each task individually, you can enter information and complete all matching tasks directly in the table. Smart views are useful for high-volume, repetitive tasks such as approving a batch of purchase orders or submitting the same data for multiple suppliers.

Each smart view includes the following columns:

- Selection checkbox to select tasks for bulk action.
- Status, which indicates whether a task has a problem, is overdue, on track, completed, expired, paused, or ended.
- Task name, which opens the task drawer so you can view the task individually.
- Assignee, which lists all people and teams assigned to the task.
- Due date.
- Workflow name, which shows the workflow the task belongs to.
- Shared fields, which appear as separate columns for each piece of information shared on the task. Shared fields have a gray background.
- Requested fields, which appear as separate columns for each piece of information requested on the task. Requested fields have a white background.

To reassign tasks, update CC recipients, or change due dates in bulk, see [Bulk Edit Tasks in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_bulk_edit_tasks.htm&release=264.0.0&type=5 "Update assignees, CC recipients, or due dates on multiple tasks at a time from the Tasks page or from a user's profile in Regrello.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-agentforce_operations-264-0-0-production-enus/5deff087-c30e-4bac-914d-a5e32d5960a8/images/icon_note.png)

Note Column resizing, reordering, and sort order changes aren't saved. Your changes are lost when you refresh the page.

You can enter requested information directly in the table for checkbox, currency, data source, date, document, email, multi-select, number, people, phone, select, text, and role fields. Signature fields require opening the individual task. The table supports drag-and-fill and copy and paste for quick entry, except for document, data source, and signature fields.

1. In the navigation sidebar, click **Tasks**.
2. If needed, click the view dropdown and select the smart view you want to work in.
    
    The Tasks page automatically opens the first smart view that has open tasks.
3. Select the checkboxes for the tasks that you want to act on.
    
    You can select up to 50 tasks at a time.
4. If needed, provide information directly in the table for each task.
    
    1. On the cell in the table that you want to edit, double click the cell, or press the enter key.
    2. Enter or select a value.
    
    To populate cells quickly, copy and paste values. To resize a column to fit its content, double-click the edge of the column header.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-agentforce_operations-264-0-0-production-enus/5deff087-c30e-4bac-914d-a5e32d5960a8/images/icon_note.png)
    
    Note Drag and fill and copy and paste aren't supported for document, data source, or signature fields. To complete a signature field, open the individual task.
5. Act on the selected tasks.
    - For standard tasks, click **Complete**, **Report a problem**, or **Resolve problem**.
    - For approval tasks, click **Approve** or **Reject**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-agentforce_operations-264-0-0-production-enus/5deff087-c30e-4bac-914d-a5e32d5960a8/images/icon_note.png)

Note If a task fails to submit, it's listed in the confirmation with a reason. You can open any failed task in a new tab to review and resubmit it.