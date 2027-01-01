---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 13d6167fd93d3400c3e1d032a729522b86c65d0c94df589d09e500bc5c82fdc8
title: Track a Linked Child Workflow in Regrello
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_afsc_blueprints_linked_track_workflows.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_afsc_blueprints_linked_track_workflows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a1f91dc172cb6d7a13a7fa1a84ea3b974140eff13b88531a9783a57e32d2c8ec
description: When a linked child workflow task starts, Regrello creates the child workflow. Track child workflows from the Home page or through the parent workflow.
products:
  - Cross Cloud
release: "264"
---
# Track a Linked Child Workflow in Regrello

When a linked child workflow task starts, Regrello creates the child workflow. Track child workflows from the Home page or through the parent workflow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="1" style="text-align:left;vertical-align:top;" id="d15868e39">License Required</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="License Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d15868e39 ">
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d15868e73">Role or Access Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Role or Access Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d15868e73 ">To edit a blueprint in Regrello:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d15868e73 ">Admin role, Creator role, or a user with Edit access for the blueprint</td>

          </tr>
        </tbody>
      </table>

## Track a Child Workflow from the Home Page

View child workflows from the Home page along with all other workflows in your workspace.

Both parent and child workflows appear in your Home page workflow list. The parent workflow appears when you start it. The child workflow appears after the linked child workflow task in the parent starts and Regrello creates the child workflow.

Parent and child workflows share the same Top Workflow ID. For example, if the parent workflow ID is 6181, all child workflows linked to that parent also have a Top Workflow ID of 6181. Sort by Top Workflow ID to group all linked workflows with the same ID.

1. In the navigation sidebar, click **Home**.
2. To group and sort linked parent and child workflows together, add the **Top Workflow ID** column to your Home page view.
3. Locate the child workflow in the workflows list.
4. To view the child workflow details, click the workflow's name and then click **Open workflow**.

## Track a Child Workflow from the Parent Workflow

Open a child workflow directly from its task in the parent workflow to view details and track progress.

The task in the parent shows the child workflow's completion percentage as it progresses. To see basic information about the child workflow: when it started, fields passed, and when it completed, go to the parent workflow's Work Log tab. If the child workflow has a problem, a problem icon appears on the task, but the task shows only "Problem" without details. To see the problem details, open the child workflow.

1. In the navigation sidebar, click **Home**.
2. Open the parent workflow.
3. View the child's completion percentage.
4. To view basic information about the child workflow in the context of the parent workflow, click the **Work Log** tab in the parent workflow.
5. To view task details or problem details for the child workflow, on the parent workflow's task, click **Open workflow**.
6. To navigate back to the parent workflow, click the parent workflow link in the child workflow's header.