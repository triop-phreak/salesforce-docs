---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ad9e416a5dcc53b5840a37612bef76fba8e69d46375798a024d8daba24b61b1b
title: Split a Task into Duplicate Tasks in Regrello
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_afsc_tasks_split.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_afsc_tasks_split.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 29e1061c8ea3bade12422fd21fbaa3d76023c337a7416eb0205fbff4e54fcdb4
description: Spawn multiple run-time instances of a single task based on a multi-value field in Regrello.
products:
  - Cross Cloud
release: "264"
---
# Split a Task into Duplicate Tasks in Regrello

Spawn multiple run-time instances of a single task based on a multi-value field in Regrello.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="1" style="text-align:left;vertical-align:top;" id="d33632e39">License Required</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="License Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d33632e39 ">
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d33632e73">Role or Access Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Role or Access Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d33632e73 ">To edit a blueprint in Regrello:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d33632e73 ">Admin role, Creator role, or a user with Edit access for the blueprint</td>

          </tr>
        </tbody>
      </table>

When you split a task, Regrello creates a separate instance of the task for each value in a multivalue field. Use task splitting to process multiple items in parallel without manually duplicating the same task for each item. For example, split a supplier review task to create one task per supplier when a workflow collects a list of suppliers. You can split standard, approval and linked blueprint tasks.

You can also assign split tasks to AI agents. Learn more in [Assign a Task to an AI Agent in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_assign_task_to_ai_agent.htm&release=264.0.0&type=5 "Assign a task to an AI agent in Regrello and provide the inputs needed for reliable completion.")

1. [Create a blueprint](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_create_blueprint.htm&release=264.0.0&type=5 "Use AI to generate a blueprint by describing your process and optionally uploading supporting documents. You can also build a blueprint from scratch or import one from another workspace. Anyone with the Creator role can generate blueprints in Regrello.") or [edit an existing blueprint](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_blueprints_edit.htm&release=264.0.0&type=5 "Open an existing blueprint for editing to add stages, tasks, automations, or other changes.").
2. In the blueprint, click **\+ Task**.
3. Open the **Advanced** section.
4. For **Split this task into multiple based on**, select the multi-select, people, role, document, or data source field from earlier in the blueprint to split on.
    
    If you’re splitting on a people or role field, the task will automatically be assigned to that people or role field. Each assignee gets a task assigned to them.
5. Enter the rest of the task information.
6. Click **Add**.

Regrello creates a task instance for each value in the selected field, up to a maximum of 50 split instances per task.

## Turn On PDF Generation for a Task

Configure a task so that Regrello saves the submitted data as a PDF when the task completes.

1. [Create a blueprint](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_create_blueprint.htm&release=264.0.0&type=5 "Use AI to generate a blueprint by describing your process and optionally uploading supporting documents. You can also build a blueprint from scratch or import one from another workspace. Anyone with the Creator role can generate blueprints in Regrello.") or [edit an existing blueprint](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_blueprints_edit.htm&release=264.0.0&type=5 "Open an existing blueprint for editing to add stages, tasks, automations, or other changes.").
2. In the blueprint, open the task or approval that you want to configure.
3. Open the **Advanced** section.
4. Select **Save a copy of submitted data as a PDF**.

Submission PDF becomes a field that you can pass downstream to tasks or send to external sources for storage.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-agentforce_operations-264-0-0-production-enus/5deff087-c30e-4bac-914d-a5e32d5960a8/images/icon_note.png)

Note You can't customize the content or layout of the PDF.

## Download a PDF of Submitted Data

Download the PDF after a task assignee completes a task that has PDF generation turned on.

When the tasks complete, Regrello creates the PDF file and names it \[Task name\]\_submission.pdf.

The PDF includes:

- Task name
- Assigned to
- Assigned by
- Task description
- Workflow name
- Completed by
- Completed on
- Submission date
- Provided fields
- Requested fields

To download the PDF file, follow these steps:

1. After the task is complete, open the task.
2. In the Submission PDF section, click the PDF file and download.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-agentforce_operations-264-0-0-production-enus/5deff087-c30e-4bac-914d-a5e32d5960a8/images/icon_note.png)

Note Task activity history isn’t included. Submitted documents are referenced by name only. The actual files aren't embedded in the PDF.