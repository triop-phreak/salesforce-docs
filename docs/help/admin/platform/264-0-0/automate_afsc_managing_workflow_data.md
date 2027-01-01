---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: de1170eb5a898dcc3585e229755a5cf5a4365172adcb73d94b1e18d6e628ce97
title: Manage Workflow Data in Regrello
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_afsc_managing_workflow_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_afsc_managing_workflow_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b9d9df5f7d9fce09e16bdd785120b056d263c5f42f22241146fd71705974160a
description: View, delete, and export workflow data in Regrello.
products:
  - Cross Cloud
release: "264"
---
# Manage Workflow Data in Regrello

View, delete, and export workflow data in Regrello.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="1" style="text-align:left;vertical-align:top;" id="d31010e39">License Required</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="License Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d31010e39 ">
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d31010e73">Role or Access Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Role or Access Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d31010e73 ">To view workflow data in Regrello:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d31010e73 ">Workflow owner, Admin role, or View, Comment, or Edit Workflow Access</td>

          </tr>

          <tr class="">
            <td data-label="Role or Access Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d31010e73 ">To delete an unlocked workflow in Regrello:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d31010e73 ">Workflow owner, Admin role, or Edit Workflow Access</td>

          </tr>
          <tr class="">
            <td data-label="Role or Access Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d31010e73 ">To delete a locked workflow in Regrello:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d31010e73 ">Admin role</td>

          </tr>
          <tr class="">
            <td data-label="Role or Access Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d31010e73 ">To export workflow data in Regrello:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d31010e73 ">Workflow owner, Admin role, or internal users with View, Comment, or Edit
              Workflow Access</td>

          </tr>
        </tbody>
      </table>

## View a Workflow's Data

View detailed workflow data.

1. In the navigation side bar, click **Home**.
2. Optionally, create a filter to find the workflow.
    1. Click **Filters** and then click **Add Filter**.
    2. Add your filter conditions and then click **Apply**.
3. Click the name of the workflow and then click the **Data** tab.

## Delete a Workflow

Delete a workflow. When the workflow is deleted, the workflow's data is deleted, too.

1. In the navigation side bar, click **Home**.
2. Click the name of the workflow you want to delete.
3. Click **Open workflow**.
4. Click the **About** tab.
5. Click **Delete workflow**.
6. Confirm the deletion.
    
    The workflow and its data are deleted.

## Delete Multiple Workflows

Delete multiple workflows, including their data, as a group.

1. In the navigation side bar, click **Home**.
2. Click the boxes next to the workflows that you want to delete.
3. Click **Delete**.
4. Confirm the deletion.
    
    All workflows and their data are deleted.

## Export Workflow List View Data

Export workflow data shown in the workflow list view to a CSV file.

1. In the navigation side bar, click **Home**.
2. Click **Export**.
3. Click **Workflows**.
    
    A CSV file is created for you.

## Export Workflow Task Details

Export detailed task information for a workflow, such as who completed the task and data collected from the task.

1. In the navigation side bar, click **Home**.
2. Optionally, create a filter to find the workflow.
    1. Click **Filters** and then click **Add Filter**.
    2. Add your filter conditions and then click **Apply**.
3. Click the box next to the workflow that you want the details for.
4. Click **Export**.
5. Click **Task Details**.
    
    A CSV file is created for you with detailed task information.