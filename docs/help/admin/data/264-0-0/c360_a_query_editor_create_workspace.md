---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a4811fe8b1c4fba088d85f0229063f7915769c0d3f92649992f7b9ca229ad228
title: Manage Workspaces in Query Editor
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_query_editor_create_workspace.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_query_editor_create_workspace.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6003d671d7fb83702420da8bf6ef2b99bef6346e4b377c47971317093655a7b3
description: Create and delete workspaces in Query Editor to build, execute, and save SQL queries for Data Lake Objects (DLOs), Data Model Objects (DMOs), and data graphs in Data 360.
products:
  - Data 360
release: "264"
---
# Manage Workspaces in Query Editor

Create and delete workspaces in Query Editor to build, execute, and save SQL queries for Data Lake Objects (DLOs), Data Model Objects (DMOs), and data graphs in Data 360.

### Required Editions

## Create a Workspace

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d128234e41">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d128234e41 ">To create a workspace:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d128234e41 ">Data Cloud Activation Specialist</td>

          </tr>
        </tbody>
      </table>

1. In Data Cloud, go to the Query Editor tab.
2. Choose **New**.
3. Enter the workspace name.
4. From the Data Space dropdown, select the data space.
    
    Query Editor displays only the objects available in the selected data space.
5. Choose **Save**.

## Delete a Workspace

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d128234e105">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d128234e105 ">To delete a workspace:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d128234e105 ">Data Cloud Activation Specialist</td>

          </tr>
        </tbody>
      </table>

1. In Data Cloud, go to the Query Editor tab.
2. Select the workspace, and from the dropdown, select **Delete**.
3. To confirm, click **Delete**.
    
    Deleting a workspace removes all queries associated with it.