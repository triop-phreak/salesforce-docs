---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fc3afbc645d76ce575861f9d3d610a1e6dcc3dfc973e563f72d84da537c5aeb2
title: Manage Home Workflow List Views in Regrello
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_afsc_workflows_list_views.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_afsc_workflows_list_views.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eb62475886e753e24b8127cee0baa06004f7435179164f0d0c39e2edd02b0baa
description: Create, edit, sort, share, and set a default list view to organize workflows in Regrello.
products:
  - Cross Cloud
release: "264"
---
# Manage Home Workflow List Views in Regrello

Create, edit, sort, share, and set a default list view to organize workflows in Regrello.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="1" style="text-align:left;vertical-align:top;" id="d8108e39">License Required</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="License Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d8108e39 ">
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d8108e73">Role or Access Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Role or Access Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8108e73 ">To manage list views in Regrello:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8108e73 ">Log in access</td>

          </tr>
        </tbody>
      </table>

With custom list views you can save filter and column configurations for the Home page, making it easy to access the workflow information most relevant to you.

Only columns visible in the list view are available as filter options. To filter by a column that's not shown, add that column to the list view, and then add the filter.

#### See Also

- [Tracking Workflows in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_tracking_workflows.htm&release=264.0.0&type=5 "Track workflow status, task progress, due dates, and ownership so you can keep work on schedule in Regrello.")
- [Workflow Statuses in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_workflows_statuses.htm&release=264.0.0&type=5 "Understand workflow status values for stages and their color indicators in Regrello.")

## Manage List View Columns

Add, remove, or move columns in the Home workflows list view.

1. From the Home page, click **Columns**.
2. To add a column, add a field.
    1. Search for a field or blueprint.
        
        Fields are grouped by blueprints where they're used.
    2. Click the field to add as a column.
        
        The column is added to the Selected list.
3. To remove a column, click **x** next to the column.
4. To move a column, drag the column within the Selected list.
5. To move multiple columns, press the Shift or CMD key, and then click the columns you want to move. Drag them to their new location.

## Create a Custom List View

Create a custom workflow list view in Regrello.

1. From the Home page, configure the filters and columns you want to include in your view.
2. Click the **Save as** button.
3. Enter a name for your list view.
4. Optionally share your custom list view.
5. Click **Save**.
    
    Your list view now shows in the list views dropdown.

### Rename a List View

Rename a custom workflow list view in Regrello.

1. From the Home page, in the list view dropdown, hover on the view you want to rename.
2. Click **Rename**.
3. Enter a new name for your list view.
4. Click **Save**.

## Edit a List View

Edit a custom workflow list view in Regrello.

1. From the Home page, in the list views dropdown, select the view you want to edit.
2. Change the filters or columns.
3. Click the **Apply** button.
    
    The list view now shows your changes.

## Share a List View

Share a custom workflow list view in Regrello.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-agentforce_operations-264-0-0-production-enus/5deff087-c30e-4bac-914d-a5e32d5960a8/images/icon_note.png)

Note Sharing a list view doesn't grant access to the underlying workflows. Recipients see a filtered list of only the workflows they have access to.

1. From the Home page, in the list view dropdown, hover on the view you want to share.
2. Click **Share**.
3. Select people, teams, or roles to share the list view with.
4. Click **Share**.
    
    The selected users now have access to the list view.

## Reorder Columns on the Home Page

Rearrange columns on the Home page to customize the workflow list view layout in Regrello.

1. On the Home page, locate the column header you want to move.
2. Drag the column header to its new position and release.
    
    The column moves to the new position and the layout updates in real time.

## Group Sorted Workflows

Sort workflows by multiple columns at a time to group and organize the list in Regrello.

Use multi-column sorting to group workflows and then sort within those groups. For example, sort by status first and then by due date to see overdue workflows grouped together and ordered by urgency.

1. From the Home page, click **Sort**.
2. Select a column to sort by and select ascending or descending order.
3. To add another sort level, click **Add sort** and select another column.
    
    The list sorts by the first column, then sorts within those groups by the second column. Keep adding columns to the sort to add more groupings.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-agentforce_operations-264-0-0-production-enus/5deff087-c30e-4bac-914d-a5e32d5960a8/images/icon_tip.png)
    
    Tip To quickly add or remove sorts, press CTRL or CMD and then click the column header that has the sort.

## Set a Default View

Set a default workflow list view in Regrello.

1. From the Home page, in the views dropdown, hover on the view you want to set as the default.
2. Click **Set default view**.
    
    The selected list view now opens by default when you load the Home page.