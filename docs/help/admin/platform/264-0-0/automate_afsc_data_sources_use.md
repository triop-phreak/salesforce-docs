---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bbee6a4f9b2597b83e2a4d893b3476a27c917dfcf65d9e3b14bdace4ceb982fb
title: Use Data Sources in Blueprints and Workflows in Regrello
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_afsc_data_sources_use.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_afsc_data_sources_use.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8238baccdb53b12b7b093730123c3cddd13a706634919e9ec5a9bbe9fab0d1ae
description: Add data source fields to tasks, and select rows from a data source when completing work in Regrello.
products:
  - Cross Cloud
release: "264"
---
# Use Data Sources in Blueprints and Workflows in Regrello

Add data source fields to tasks, and select rows from a data source when completing work in Regrello.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="1" style="text-align:left;vertical-align:top;" id="d7894e39">License Required</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="License Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d7894e39 ">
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d7894e73">Role or Access Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Role or Access Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7894e73 ">To use data sources in blueprints and workflows in Regrello:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7894e73 ">Admin role or Creator role</td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Manage Data Sources in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_data_sources_manage.htm&release=264.0.0&type=5 "Add and update external data sources in Regrello.")
- [Task Types in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_tasks_configuring.htm&release=264.0.0&type=5 "Choose the task type that matches the work you want to accomplish. Learn how to create standard tasks, approval tasks, and email notification tasks.")

## Add a Data Source Field to a Task in Regrello

Add a data source to a task so users can select rows from it.

1. In a blueprint, open the task where you want to add the data source field.
2. Add a field.
    - In the Share information section, click **Select field**.
    - In the Request information section, click **Add a field or role**.
3. Find the data source by name and select it.
4. Click the pencil next to the field.
5. To allow users select more than one row, select **Allow multiple selections**.
6. To control which columns are visible when users browse the data source table, select the columns to display.
7. Click **Apply**.

## Select Records from a Data Source in Regrello

Search, filter, and select rows from a data source table when completing a task.

When completing a task that includes a data source field, select the relevant rows from the data source table. You can search, filter, and page through the table to find what you need.

1. Open the task.
2. Find the data source field and then click **Select**.
    
    A window opens with the rows and columns of the data source.
3. To search for data, enter keywords in the search bar.
4. Select the rows and click **Hide unselected** to review your selections before confirming.
5. Click **Done**.
6. To change your selections later, click **Edit** on the field and update your selections.
    
    Changes to selected rows appear in the task's activity history. If you update the data source and a value in a selected row changes, the new value is automatically reflected in the task.