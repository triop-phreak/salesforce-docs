---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 73d88e73dcdff20165ec0b7e976e61d7a2312fd9edaf9b067624deaabe6978fa
title: Create and Start a Workflow from a Blueprint in Regrello
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_afsc_create_workflow_from_blueprint.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_afsc_create_workflow_from_blueprint.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 556d71e223ebccde071a4fde71e5c8a65e91e2c7d036db028d1e6a1aa7a3be85
description: Create a workflow from a blueprint to begin automating your business process. You can start a workflow from anywhere in Regrello, including from a blueprint list, or from inside an open blueprint.
products:
  - Cross Cloud
release: "264"
---
# Create and Start a Workflow from a Blueprint in Regrello

Create a workflow from a blueprint to begin automating your business process. You can start a workflow from anywhere in Regrello, including from a blueprint list, or from inside an open blueprint.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="1" style="text-align:left;vertical-align:top;" id="d10967e39">License Required</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="License Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d10967e39 ">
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d10967e73">Role or Access Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Role or Access Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10967e73 ">To create workflows in Regrello:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10967e73 ">Admin role, Creator role, or Workflow owner access</td>

          </tr>
          <tr class="">
            <td data-label="Role or Access Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10967e73 ">To manage workflows in Regrello:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10967e73 ">Admin role, Workflow owner access, or Edit access</td>

          </tr>
        </tbody>
      </table>

Before you start a workflow, you need a blueprint. For more information, see [Create an Automation Template with a Blueprint in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_create_blueprint.htm&release=264.0.0&type=5 "Use AI to generate a blueprint by describing your process and optionally uploading supporting documents. You can also build a blueprint from scratch or import one from another workspace. Anyone with the Creator role can generate blueprints in Regrello.").

Each workflow represents an instance of the process defined in a blueprint. A workflow starts running automatically after it's created, and team members receive notifications about their assigned tasks.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-agentforce_operations-264-0-0-production-enus/5deff087-c30e-4bac-914d-a5e32d5960a8/images/icon_note.png)

Note If you can't create a workflow from a blueprint, the blueprint might exceed a blueprint limit. A blueprint that exceeds a limit can't be used to create workflows until the limit is resolved. See [Blueprint Limits in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_blueprint_limits.htm&release=264.0.0&type=5 "Blueprints have limits on the number of tasks, fields, and form items they can contain. These limits help you avoid the performance issues that come with oversized blueprints.").

## Create a Workflow from Anywhere

Use the global create button to start a workflow from any page in Regrello.

1. In the navigation sidebar, click **\+ Create**.
2. Click **Workflow**.
3. Under the **From a blueprint** section, search for and select a blueprint.
4. Enter workflow details for this specific workflow instance.
    
    Which fields to fill out depends on how you set up your blueprint.
5. Click **Create**.
    
    The workflow starts running immediately.

## Create a Workflow from a Blueprint List

Start a workflow directly from the Blueprints page without opening the blueprint.

1. In the navigation sidebar, click **Blueprints**.
2. Find the blueprint that you want to use on the **Published blueprints** or **Drafts blueprints** tab.
3. Click **Create**.
4. Enter workflow details for this specific workflow instance.
    
    Which fields to fill out depends on how you set up your blueprint.
5. Click **Create**.
    
    The workflow starts running immediately.

## Create a Workflow from an Open Blueprint

Start a workflow while you're viewing or editing a blueprint.

1. In the navigation sidebar, click **Blueprints**.
2. Open the blueprint that you want to use.
    - For a draft blueprint, click **Edit**.
    - For a published blueprint, click **Open**.
3. Click **\+ Create workflow**.
4. Enter workflow details for this specific workflow instance.
    
    Which fields to fill out depends on how you set up your blueprint.
5. Click **Create**.
    
    The workflow starts running immediately.

## After the Workflow Starts

Task assignees receive email notifications about their tasks. If a workflow has multiple tasks start at the same time and they're all assigned to one person, that person gets one email with all tasks listed instead of multiple emails. If a task is assigned to an AI agent, the AI agent starts working on it.

Task assignees can complete work directly from their email or by logging in to Regrello.

- To learn how assignees complete, approve, and reply to tasks in the workspace, see [Complete a Task in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_complete_task_in_app.htm&release=264.0.0&type=5 "Open an assigned task and submit your work directly in Regrello.").
- To learn how assignees complete, approve, and reply to tasks by email, see [Work with Tasks Through Email in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_tasks_complete_via_email.htm&release=264.0.0&type=5 "Reply to, complete, and approve Regrello tasks from your email. A summary of the task details and what's required is in the task assignment email. If you're logged in to Regrello, clicking a button in the email takes you directly to the task in the workspace instead of a web form.").

For running workflows, authorized users can update task details including Assigned To, Cc, and due date. To update multiple tasks at once, see [Bulk Edit Tasks in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_bulk_edit_tasks.htm&release=264.0.0&type=5 "Update assignees, CC recipients, or due dates on multiple tasks at a time from the Tasks page or from a user's profile in Regrello."). To reassign tasks or make other changes to a running workflow, see [Edit a Running Workflow in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_edit_running_workflow.htm&release=264.0.0&type=5 "Reassign tasks, add tasks, and update task details in a workflow that's running in Regrello.").

You can view all workflows on the Home page and filter them if needed.