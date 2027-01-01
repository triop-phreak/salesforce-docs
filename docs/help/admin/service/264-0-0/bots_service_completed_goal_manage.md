---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fc7b61bd88bad1fd9d4ac87cb730c4f8b77de25db160c8bd6e98acfe220f5ebc
title: Manage Goals
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/bots_service_completed_goal_manage.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.bots_service_completed_goal_manage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8f2c55eb827b85af88fb48d6e7ed217c88e56817856835232a3ebfa66c625019
description: You can create, edit, and delete goals from the Dialogs page or the Goals page of the Bot Builder. On the Dialogs page, goals appear as a Goal dialog step. You can’t make changes to goals when your bot is active.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Manage Goals

You can create, edit, and delete goals from the Dialogs page or the Goals page of the Bot Builder. On the Dialogs page, goals appear as a Goal dialog step. You can’t make changes to goals when your bot is active.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.einstein_service_intro.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d38175e61">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d38175e61 ">To build and manage Einstein Bots:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d38175e61 ">
                <p>Customize Application</p>
                <p>OR</p>
                <p>Modify Metadata</p>
                <p>OR</p>
                <p style="margin-bottom:0;">Manage Bots</p>
              </td>

            </tr>
          </tbody>
        </table>

You can add multiple goals to the same dialog. You can’t add the same goal to multiple dialogs.

- **[Create or Add a Goal from the Goals Page](https://help.salesforce.com/s/articleView?id=service.bots_service_completed_goal_manage.htm&release=264.0.0&type=5)**  
    Create a goal and choose whether to add it to a dialog now or later.
- **[Create or Add a Goal from the Dialogs Page](https://help.salesforce.com/s/articleView?id=service.bots_service_completed_goal_manage.htm&release=264.0.0&type=5)**  
    Create or add a goal to a specific point of a dialog.
- **[Edit or Delete a Goal](https://help.salesforce.com/s/articleView?id=service.bots_service_completed_goal_manage.htm&release=264.0.0&type=5)**  
    Edit a goal from the Goals page to change its name, add it to a dialog, or move it to another dialog.

## Create or Add a Goal from the Goals Page

Create a goal and choose whether to add it to a dialog now or later.

1. From the Goals page, click **New Goal.**
2. Enter a goal name that’s unique to your bot using letters, numbers, and underscores only. This name identifies your goal in reports.
3. Optionally, to add your goal to a dialog, in the Associated Dialog field, search for and select the dialog you want to add your goal to. Your goal is added to the end of the dialog as a Goal dialog step. To add your goal to a dialog later, leave this field blank.
4. Save your changes.

To add an existing goal to a dialog from the Goals page, edit the goal. To add an existing goal to a dialog from the Dialogs page, add the Goal dialog step to a dialog.

On the Dialogs page, you can move your goal to a different location in your dialog by dragging the Goal dialog step.

## Create or Add a Goal from the Dialogs Page

Create or add a goal to a specific point of a dialog.

1. From the Dialogs page, open the dialog where you want to add a goal.
2. From the Dialog Component Library, drag the **Goal** dialog step onto the canvas to the location you want in the dialog.
3. In the Step Properties panel, in the Goal Name field, select or create a goal. This field shows only goals that aren’t associated with another dialog. Goal names support letters, numbers, and underscores only.
4. Save your changes.

## Edit or Delete a Goal

Edit a goal from the Goals page to change its name, add it to a dialog, or move it to another dialog.

To delete a goal, from the Goals page, delete the goal from the Bot Goals list.

When you delete the Goal dialog step from a dialog on the Dialogs page, you remove the Goal from the dialog, but the goal persists in the Bot Goals list. You can delete the goal from the Goals page or add it to a different dialog.