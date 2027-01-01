---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bb7737c6214813ac31ef1643639b5c04b128d42f4a94ca8522354c1c7fab6fd0
title: Create a Stage in a Blueprint
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_afsc_create_stage.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_afsc_create_stage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 56bf9ad61acb7ef9c59c694305b9705d0a946ee4a1f9afedcbdab580bd19776f
description: Create a stage in a blueprint to organize tasks into logical phases of your process in Regrello.
products:
  - Cross Cloud
release: "264"
---
# Create a Stage in a Blueprint

Create a stage in a blueprint to organize tasks into logical phases of your process in Regrello.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="1" style="text-align:left;vertical-align:top;" id="d14873e36">License Required</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="License Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d14873e36 ">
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d14873e70">Role or Access Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Role or Access Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d14873e70 ">To create a blueprint from scratch, using AI, or by importing a .rex file in
              Regrello:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14873e70 ">Admin role or Creator role</td>

          </tr>
          <tr class="">
            <td data-label="Role or Access Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d14873e70 ">
              <p style="margin-bottom:0;">To create a blueprint by importing a .docx file in Regrello:</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14873e70 ">Admin role</td>

          </tr>
          <tr class="">
            <td data-label="Role or Access Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d14873e70 ">To publish a blueprint in Regrello:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14873e70 ">Admin role or Publisher role with View access for the blueprint</td>

          </tr>
          <tr class="">
            <td data-label="Role or Access Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d14873e70 ">To edit a blueprint in Regrello:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14873e70 ">Admin role, Creator role, or a user with Edit access for the blueprint</td>

          </tr>
        </tbody>
      </table>

Stages are the logical containers or phases of a process. For example, Vendor Selection or Document Review. Each stage organizes related tasks into a manageable milestone. A blueprint requires at least one stage and one task in order to run workflows from it.

By default, Regrello uses a linear execution model. Stage 1 must complete before Stage 2 can begin. Within a stage, tasks often run simultaneously, but the next stage doesn't start until all required tasks in the current stage finish.

1. [Create a blueprint](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_create_blueprint.htm&release=264.0.0&type=5 "Use AI to generate a blueprint by describing your process and optionally uploading supporting documents. You can also build a blueprint from scratch or import one from another workspace. Anyone with the Creator role can generate blueprints in Regrello.") or [edit an existing blueprint](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_blueprints_edit.htm&release=264.0.0&type=5 "Open an existing blueprint for editing to add stages, tasks, automations, or other changes.").
2. In the blueprint, click **\+ Add stage**.
3. Enter a name for the stage.
4. Select a start condition for the stage.
    
    For a description of each start condition, see [Stage Start Conditions in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_stage_start_conditions.htm&release=264.0.0&type=5 "Review the start condition options available when you create or edit a stage in a blueprint in Regrello.").
5. If you select a condition-based start option, add the specific conditions that determine when the stage starts.
6. Click **Add stage**.
    
    Regrello adds the stage to the blueprint.