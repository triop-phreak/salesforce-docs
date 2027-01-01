---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f34e4d0ec58095c657ed63c776ed55fe6860a3c76897db36b0db44f564f8fc61
title: Manage Workflow Reference IDs in Regrello
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_afsc_blueprints_referenced_ids_for_workflows.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_afsc_blueprints_referenced_ids_for_workflows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4483d4c21b3c665706842c1b45513ddf66ebb40cf8340c59512a493534a43c32
description: Set up unique reference IDs so Regrello automatically assigns a trackable identifier to every workflow created from a blueprint, or turn off reference IDs when you no longer need them.
products:
  - Cross Cloud
release: "264"
---
# Manage Workflow Reference IDs in Regrello

Set up unique reference IDs so Regrello automatically assigns a trackable identifier to every workflow created from a blueprint, or turn off reference IDs when you no longer need them.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="1" style="text-align:left;vertical-align:top;" id="d6514e38">License Required</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="License Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d6514e38 ">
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d6514e71">Role or Access Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Role or Access Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6514e71 ">To create a blueprint from scratch, using AI, or by importing a .rex file in
              Regrello:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6514e71 ">Admin role or Creator role</td>

          </tr>
          <tr class="">
            <td data-label="Role or Access Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6514e71 ">
              <p style="margin-bottom:0;">To create a blueprint by importing a .docx file in Regrello:</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6514e71 ">Admin role</td>

          </tr>
          <tr class="">
            <td data-label="Role or Access Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6514e71 ">To publish a blueprint in Regrello:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6514e71 ">Admin role or Publisher role with View access for the blueprint</td>

          </tr>
          <tr class="">
            <td data-label="Role or Access Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6514e71 ">To edit a blueprint in Regrello:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6514e71 ">Admin role, Creator role, or a user with Edit access for the blueprint</td>

          </tr>
        </tbody>
      </table>

A workflow reference ID gives each workflow from a blueprint a unique, auto-incrementing identifier built from a prefix and a starting number you define. After you set up the reference ID, Regrello shows the ID in the workflow name, the workflow's About tab, and as an optional column on the Home page.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-agentforce_operations-264-0-0-production-enus/5deff087-c30e-4bac-914d-a5e32d5960a8/images/icon_note.png)

Note Prefixes must be unique across your entire workspace.

## Set Up a Workflow Reference ID

Configure a custom prefix and starting number so Regrello can assign reference IDs to workflows from a blueprint.

1. [Create a blueprint](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_create_blueprint.htm&release=264.0.0&type=5 "Use AI to generate a blueprint by describing your process and optionally uploading supporting documents. You can also build a blueprint from scratch or import one from another workspace. Anyone with the Creator role can generate blueprints in Regrello.") or [edit an existing blueprint](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_blueprints_edit.htm&release=264.0.0&type=5 "Open an existing blueprint for editing to add stages, tasks, automations, or other changes.").
2. In the blueprint, click the **Settings** tab.
3. In the Reference ID section, click **Set Up**.
4. Select **Custom prefix**
    
    Prefix requirements:
    
    - Letters, numbers, periods, underscores, or dashes only
    - No spaces
    - Can't end with a special character
    - Must be unique at the workspace level. If the prefix is in use, Regrello notifies you when you try to publish, and you must enter a different prefix. Workflow Reference ID becomes a field that you can pass to downstream tasks or use in automations.
5. Enter your prefix and select your starting number.
6. Publish the blueprint.
    
    Regrello assigns reference IDs only to workflows created from published blueprints. The system automatically adds the ID to the workflow's naming convention.

Reference IDs carry over automatically when you create new versions of the blueprint.

## Turn Off Workflow Reference IDs

Remove the custom reference ID prefix from a blueprint so Regrello stops assigning reference IDs to new workflows.

1. [Create a blueprint](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_create_blueprint.htm&release=264.0.0&type=5 "Use AI to generate a blueprint by describing your process and optionally uploading supporting documents. You can also build a blueprint from scratch or import one from another workspace. Anyone with the Creator role can generate blueprints in Regrello.") or [edit an existing blueprint](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_blueprints_edit.htm&release=264.0.0&type=5 "Open an existing blueprint for editing to add stages, tasks, automations, or other changes.").
2. In the blueprint, click the **Settings** tab.
3. In the Reference ID section, click **Edit**.
4. Select **Default**.
5. Click **Save**. If an error shows, click **Save** again to confirm.

New workflows created from this blueprint are no longer assigned reference IDs. Existing workflows keep their reference IDs.