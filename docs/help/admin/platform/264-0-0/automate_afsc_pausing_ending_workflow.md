---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 65baa20cd0ad3dd50968fa5a771c567a7b7dc33a7af07e59573dd2ab2b96ee9f
title: Pause, Resume, or End a Workflow in Regrello
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_afsc_pausing_ending_workflow.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_afsc_pausing_ending_workflow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dc6e0d3c8f94c0b2d837430ca8c2b2d9a09c6a98be3f27b6ce86ce7f27ece040
description: Pause a workflow to temporarily stop the workflow from running. Then, resume the paused workflow when you’re ready for it to start running again. Or end a workflow to stop it permanently.
products:
  - Cross Cloud
release: "264"
---
# Pause, Resume, or End a Workflow in Regrello

Pause a workflow to temporarily stop the workflow from running. Then, resume the paused workflow when you’re ready for it to start running again. Or end a workflow to stop it permanently.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="1" style="text-align:left;vertical-align:top;" id="d27060e39">License Required</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="License Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d27060e39 ">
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d27060e73">Role or Access Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Role or Access Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d27060e73 ">To pause or end a workflow in Regrello:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d27060e73 ">Workflow owner, Admin role, or Edit Workflow Access</td>

          </tr>
        </tbody>
      </table>

## Pause a Workflow

Temporarily stop a workflow from running. During a paused state, users can still view and comment on tasks in the workflow. However, they can't complete tasks or raise a problem.

1. In the navigation sidebar, click **Home**.
2. Click the name of the workflow that you want to pause.
3. Click **Pause**.
4. Optionally, select whether to notify assignees on in-progress tasks by email of the workflow status change.
5. Click **Pause workflow**.
    
    The workflow pauses.

## Resume a Paused Workflow

1. In the navigation sidebar, click **Home**.
2. Click the name of the paused workflow.
3. In the Stages tab, click **Resume**.
4. Select whether to shift due dates after the pause.
5. If needed, enter how many days, weeks, or months later you want tasks to be due.
6. Click **Resume workflow**.

## End a Workflow

Permanently stop a workflow from running while preserving its data. If you end a workflow, you restrict any further data processing in the workflow. You can't restart an ended workflow.

1. In the navigation sidebar, click **Home**.
2. Click the name of the workflow that you want to end.
3. In the Stages tab, click **End**.
4. Optionally, select whether to notify assignees on in-progress tasks by email of the workflow status change.
5. Provide a reason for ending the workflow.
6. Click **End workflow**.
    
    The workflow ends.