---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8e7dfbb4415cfe782e6aa5d07db410cc9ba1bc8e046ee69508887bd067fae6f1
title: Find Tasks Assigned to a Specific User in Regrello
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_afsc_find_tasks_by_assignee.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_afsc_find_tasks_by_assignee.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4b3e5dc8adf7a53eb7c89f7b2cdda86c4daac346b3e1fc2c478f087a00a33731
description: Filter the workflow list or task views to find tasks assigned to a specific person, team, or role in Regrello.
products:
  - Cross Cloud
release: "264"
---
# Find Tasks Assigned to a Specific User in Regrello

Filter the workflow list or task views to find tasks assigned to a specific person, team, or role in Regrello.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="1" style="text-align:left;vertical-align:top;" id="d14456e39">License Required</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="License Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d14456e39 ">
              <p>This feature is a workspace that’s external to your Salesforce org and requires
                a Regrello license. </p>
              <p style="margin-bottom:0;">To purchase a Regrello license, contact your Salesforce account
                executive.</p>
            </td>

          </tr>
        </tbody>
      </table>

You can find tasks assigned to a specific user by filtering the Home page workflow list or by viewing a user's profile in People & Teams.

## Find Tasks by Assignee on the Home Page

Filter workflows on the Home page to show tasks assigned to a specific person, team, or role in Regrello.

1. In the navigation sidebar, click **Home**.
2. Click **Filter** and select **Assigned to**.
3. Search for and select the user, team, or role whose tasks you want to find.
    
    The workflow list updates to show workflows that contain tasks assigned to the selected person, team, or role.

## Find Tasks from a User's Profile

View all tasks assigned to a specific user from their profile in People & Teams in Regrello.

1. In the navigation sidebar, click **People & Teams** and then click **People**.
2. Click the user's name to open their profile.
3. Click the **Tasks** tab.
    
    All tasks currently assigned to that user are displayed.

From the Tasks tab, you can select tasks and update assignees, CC recipients, or due dates in bulk. See the Bulk Edit Tasks from a User's Profile section in [Bulk Edit Tasks in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_bulk_edit_tasks.htm&release=264.0.0&type=5 "Update assignees, CC recipients, or due dates on multiple tasks at a time from the Tasks page or from a user's profile in Regrello.").