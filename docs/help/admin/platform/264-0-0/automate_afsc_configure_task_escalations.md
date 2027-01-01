---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8ea971a984dd6fcbf4fa0e047707bd49795dba899443215f032ca8344ac521e7
title: Add an Escalation to a Task in Regrello
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_afsc_configure_task_escalations.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_afsc_configure_task_escalations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 266e04171e109fce8f3280e6d5d2a2b3127f92c6b9bebd447adb2c11856c3239
description: Add an escalation to a task to automatically notify additional people before or after the due date in Regrello.
products:
  - Cross Cloud
release: "264"
---
# Add an Escalation to a Task in Regrello

Add an escalation to a task to automatically notify additional people before or after the due date in Regrello.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="1" style="text-align:left;vertical-align:top;" id="d8546e37">License Required</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="License Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d8546e37 ">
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d8546e71">Role or Access Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Role or Access Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8546e71 ">To edit a blueprint in Regrello:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8546e71 ">Admin role, Creator role, or a user with Edit access for the blueprint</td>

          </tr>
        </tbody>
      </table>

1. [Create a blueprint](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_create_blueprint.htm&release=264.0.0&type=5 "Use AI to generate a blueprint by describing your process and optionally uploading supporting documents. You can also build a blueprint from scratch or import one from another workspace. Anyone with the Creator role can generate blueprints in Regrello.") or [edit an existing blueprint](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_blueprints_edit.htm&release=264.0.0&type=5 "Open an existing blueprint for editing to add stages, tasks, automations, or other changes.").
2. In the blueprint, create a task by clicking **\+ Task** or open an existing task.
3. In the task configuration, after the **Assigned to** field, click **\+ Add escalation**.
4. Select the type of escalation.
    
    - To add a person as an additional assignee, select **Assign**.
    - To add a person as a CC, select **CC**.
    
    Assign adds an assignee without replacing the original assignee.
5. Select who to notify.
    
    You can select a person, team, role, or people field from an earlier task.
6. Select when to notify.
    1. Select a number.
    2. Select the unit of time.
    3. Select whether to notify before the due date or after.
7. To add more escalations, click **\+ Add escalation**. You can configure up to five escalations per task.
8. Click **Save changes**.

To understand what happens when an escalation triggers, see [What Happens When a Task Escalates in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_task_escalations_runtime.htm&release=264.0.0&type=5 "Understand what happens when a task escalation triggers in Regrello.").

For limits and edge cases, see [Task Escalation Limits and Considerations in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_task_escalations_considerations.htm&release=264.0.0&type=5 "Review limits and considerations for task escalations in Regrello.").