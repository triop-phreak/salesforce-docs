---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 63aa6717239773199496e01da8200f4e0ed5e80bb502797e320ef6bbfcba9726
title: Build Complex Processes with Linked Blueprints in Regrello
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_afsc_blueprints_linked.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_afsc_blueprints_linked.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0dd79d0b4406812749d712a4bf1bfdb77b918c06083f840eeb8ff18ef83b056c
description: Build complex, multi-stage processes by linking multiple blueprints together in Regrello. Reuse existing blueprints as building blocks so one workflow can automatically trigger and track another as part of a larger operation.
products:
  - Cross Cloud
release: "264"
---
# Build Complex Processes with Linked Blueprints in Regrello

Build complex, multi-stage processes by linking multiple blueprints together in Regrello. Reuse existing blueprints as building blocks so one workflow can automatically trigger and track another as part of a larger operation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="1" style="text-align:left;vertical-align:top;" id="d24714e35">License Required</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="License Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d24714e35 ">
            <p>This feature is a workspace that’s external to your Salesforce org and requires
              a Regrello license. </p>
            <p style="margin-bottom:0;">To purchase a Regrello license, contact your Salesforce account
              executive.</p>
          </td>

        </tr>
      </tbody>
    </table>

## What Linked Blueprints Are

With linked blueprints, you can nest one blueprint inside another to create parent-child workflow relationships. The parent blueprint acts as a coordinator that triggers one or more child blueprints at specific points in the process. Each child blueprint runs as a separate workflow with its own tasks, assignees, and completion criteria.

Use linked blueprints to break complex processes into manageable, reusable components. Instead of building one large blueprint with dozens of tasks, you can create smaller blueprints for distinct subprocesses and link them together. This modular approach makes blueprints easier to maintain, test, and reuse across different parent processes.

When a parent workflow reaches the linked blueprint task, Regrello automatically creates and starts the child workflow. The parent workflow tracks the child's progress and waits for it to complete before moving to the next task. You can pass field values from parent to child at the start, and receive output fields back from the child when it completes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-agentforce_operations-264-0-0-production-enus/5deff087-c30e-4bac-914d-a5e32d5960a8/images/icon_note.png)

Note Child workflows can have their own child workflows. You can nest linked workflows to any depth needed for your process.

## How Linked Blueprints Work

To link blueprints, add a child blueprint as a task in the parent blueprint. Configure when you want the child workflow to start: when the stage starts, after a specific task completes, or on a specific date. You can link multiple child blueprints within a single parent, either in sequence or in parallel.

Both parent and child blueprints must be in the same workspace. You can't link workflows across different workspaces.

## Passing Information Between Workflows

To pass field values from parent to child, the child blueprint must have input fields configured in its Intake section. When you add the linked blueprint task in the parent, map parent fields to the child's input fields. Fields must have matching data types. For example, you can't pass a text field to a date field. These mapped fields become workflow-level fields in the child workflow and are available to all tasks in the child.

To receive information back from the child, select output fields from the child blueprint. At run time, when the child workflow completes, Regrello passes the selected output fields to the parent workflow. You can use these fields in downstream tasks and approvals in the parent.

## Blueprint and Workflow Access

Access levels aren't inherited between parent and child blueprints. Users need appropriate access to both the parent and child blueprints to publish the parent or start workflows from it. If someone can view the parent workflow but not the child, they can't see the child workflow details.

## Tracking and Managing Linked Workflows

Both parent and child workflows appear in your Home page workflow list. Child workflows appear after the linked task starts and Regrello creates them. To group related workflows together, add the Top Workflow ID column to your Home page view. Parent and child workflows share the same Top Workflow ID.

In the parent workflow, the linked task shows the child workflow's completion percentage as it progresses. To view detailed information about the child workflow, click **Open workflow** from the task card.

When you pause the parent workflow, Regrello automatically pauses all child workflows. When you resume the parent, the system resumes any child workflows it paused. If you end the parent workflow, the system stops all child workflows.

## Blueprint Versions and Updates

When you create a parent workflow, Regrello locks the version of the child blueprint. If you publish a new version of the child blueprint, existing parent workflows continue to use the version they started with. New parent workflows use the latest published version of the child blueprint.

If you update a child blueprint to add or change input fields, you must update the parent blueprint to map values to the new fields. If you don't update the parent, new parent workflows get stuck at the linked task until you provide the missing field mappings.

## Setting Up and Managing Linked Blueprints

Add a linked blueprint to a parent blueprint by inserting it as a task. Configure the child's start condition, map input and output fields, and publish the parent. To learn more, see [Add a Linked Blueprint in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_blueprints_linked_add.htm&release=264.0.0&type=5 "Nest a child blueprint inside a parent blueprint to trigger a subprocess and pass data between workflows at run time. You can only link blueprints that are in the same workspace.").

After a linked workflow starts, monitor its progress from the parent workflow. View completion status, open the child workflow for details, or check the Top Workflow ID to find related workflows. To learn more, see [Track a Linked Child Workflow in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_blueprints_linked_track_workflows.htm&release=264.0.0&type=5 "When a linked child workflow task starts, Regrello creates the child workflow. Track child workflows from the Home page or through the parent workflow.").

If you need to disconnect a child workflow from its parent after the workflow starts, you can unlink it. The child workflow continues running independently but no longer reports status to the parent. To learn more, see [Remove a Linked Workflow in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_blueprints_linked_remove_linked_workflow.htm&release=264.0.0&type=5 "After a workflow starts running from a blueprint, you can unlink a child workflow from the parent workflow without deleting the child workflow.").

Understand how linked workflows interact at run time, including access inheritance, pausing behavior, and how ending a parent affects its children. To learn more, see [Linked Workflow Behavior and Access in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_blueprints_linked_workflow_behavior.htm&release=264.0.0&type=5 "After a workflow starts running from a blueprint, understand how linked workflows behave when you pause, end, delete, or update them.").

To learn more, explore these links.

- **[Add a Linked Blueprint in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_blueprints_linked_add.htm&release=264.0.0&type=5)**  
    Nest a child blueprint inside a parent blueprint to trigger a subprocess and pass data between workflows at run time. You can only link blueprints that are in the same workspace.
- **[Track a Linked Child Workflow in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_blueprints_linked_track_workflows.htm&release=264.0.0&type=5)**  
    When a linked child workflow task starts, Regrello creates the child workflow. Track child workflows from the Home page or through the parent workflow.
- **[Remove a Linked Workflow in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_blueprints_linked_remove_linked_workflow.htm&release=264.0.0&type=5)**  
    After a workflow starts running from a blueprint, you can unlink a child workflow from the parent workflow without deleting the child workflow.
- **[Linked Workflow Behavior and Access in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_blueprints_linked_workflow_behavior.htm&release=264.0.0&type=5)**  
    After a workflow starts running from a blueprint, understand how linked workflows behave when you pause, end, delete, or update them.