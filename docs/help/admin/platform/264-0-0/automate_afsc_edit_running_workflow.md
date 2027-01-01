---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b31be885b7c4c6327efc8539135c952d9722bc784deeddddf02f6766b76699b2
title: Edit a Running Workflow in Regrello
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_afsc_edit_running_workflow.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_afsc_edit_running_workflow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d64355204b40fe5275610562542c7a006523c2817067a9f881f00aef71ef618b
description: Reassign tasks, add tasks, and update task details in a workflow that's running in Regrello.
products:
  - Cross Cloud
release: "264"
---
# Edit a Running Workflow in Regrello

Reassign tasks, add tasks, and update task details in a workflow that's running in Regrello.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="1" style="text-align:left;vertical-align:top;" id="d14684e39">License Required</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="License Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d14684e39 ">
              <p>This feature is a workspace that’s external to your Salesforce org and requires
                a Regrello license. </p>
              <p style="margin-bottom:0;">To purchase a Regrello license, contact your Salesforce account
                executive.</p>
            </td>

          </tr>
        </tbody>
      </table>

You can change a workflow while it's running. You can add new tasks and update task details such as the due date, assignees, and description. Changes take effect immediately and are recorded in the task's activity history.

## Add a Task to a Running Workflow

Insert an ad hoc task into a workflow that is running in Regrello.

You can add a task to any stage in a running workflow. The new task is added as a standalone task and doesn’t affect the blueprint.

1. In the navigation sidebar, click **Home**.
2. Click the name of the workflow that you want to edit.
3. Click **Open workflow.**
4. In the stage where you want to add the task, click **\+ Task**.
5. Configure the task.
6. Click **Add**.
    
    The task is added to the workflow immediately. Assignees are notified.

## Update a Task in a Running Workflow

Edit task details such as due date, description, and CC recipients while a workflow is running in Regrello. You can only edit tasks that haven't run yet.

1. In the navigation sidebar, click **Home**.
2. Click the name of the workflow that you want to edit.
3. Click **Open workflow.**
4. Click the task that you want to edit.
5. Make your changes.
6. Click **Save**.
    
    Changes are saved immediately and recorded in the task's activity history. If you reassigned the task, Regrello notifies the previous assignee that the task has been reassigned. The new assignee receives a task assignment notification.