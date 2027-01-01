---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8e8c7a18dafa44afbfc0a5ecec372e94d20e6ab0e1858ed15be768a36cd1674f
title: Create a Workflow from Scratch in Regrello
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_afsc_workflows_create_from_scratch.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_afsc_workflows_create_from_scratch.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6958475671885ba7b9aa160ad3b13ea0fb6b519a8c00983da9ff6632a2e610a2
description: Build a one-time workflow directly without using a blueprint in Regrello.
products:
  - Cross Cloud
release: "264"
---
# Create a Workflow from Scratch in Regrello

Build a one-time workflow directly without using a blueprint in Regrello.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="1" style="text-align:left;vertical-align:top;" id="d36465e39">License Required</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="License Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d36465e39 ">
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d36465e73">Role or Access Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Role or Access Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d36465e73 ">To create workflows in Regrello:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d36465e73 ">Admin role, Creator role, or Workflow owner access</td>

          </tr>
          <tr class="">
            <td data-label="Role or Access Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d36465e73 ">To manage workflows in Regrello:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d36465e73 ">Admin role, Workflow owner access, or Edit access</td>

          </tr>
        </tbody>
      </table>

You can create a workflow directly without a blueprint. This option is best for personal use or one-time workflow runs that you don't plan to repeat. For recurring processes or workflows that others will run, create a blueprint first so you can reuse and share the structure. See [Create an Automation Template with a Blueprint in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_create_blueprint.htm&release=264.0.0&type=5 "Use AI to generate a blueprint by describing your process and optionally uploading supporting documents. You can also build a blueprint from scratch or import one from another workspace. Anyone with the Creator role can generate blueprints in Regrello.").

1. In the navigation sidebar, click **\+ Create**.
2. Click **Workflow**.
3. Click **From scratch**.
4. Enter a name for the workflow.
5. Click **\+ Add stage** and enter a stage name.
6. In the stage, add a task.
    
    For details on task options, see [Tasks in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_configure_tasks.htm&release=264.0.0&type=5 "Tasks are the individual units of work in a blueprint. Configure tasks to collect the right information, route work to the right people, and shape how each step behaves at run time.").
7. Repeat the previous two steps to add more stages and tasks as needed.
8. Click **Start workflow**.
    
    Regrello starts the workflow and assigns the first tasks to their assignees.