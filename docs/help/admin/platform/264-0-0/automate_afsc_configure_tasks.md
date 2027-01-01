---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4f6d44e08706f744b4472f0882e824ee2f4060361539283fe0fe3c7fe12b15f3
title: Tasks in Regrello
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_afsc_configure_tasks.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_afsc_configure_tasks.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2d4e404c3db7bfebd613918877ea6e52f4ff138622cdfa5f2400a540549a53e1
description: Tasks are the individual units of work in a blueprint. Configure tasks to collect the right information, route work to the right people, and shape how each step behaves at run time.
products:
  - Cross Cloud
release: "264"
---
# Tasks in Regrello

Tasks are the individual units of work in a blueprint. Configure tasks to collect the right information, route work to the right people, and shape how each step behaves at run time.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="1" style="text-align:left;vertical-align:top;" id="d36611e37">License Required</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="License Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d36611e37 ">
            <p>This feature is a workspace that’s external to your Salesforce org and requires
              a Regrello license. </p>
            <p style="margin-bottom:0;">To purchase a Regrello license, contact your Salesforce account
              executive.</p>
          </td>

        </tr>
      </tbody>
    </table>

## How Tasks Work

When you build a blueprint, you create tasks that drive the work forward. Each task can request information from assignees, share context from upstream tasks, attach documents, set due dates, and route to specific people, teams, or AI agents.

When a workflow starts, each task activates based on its start condition. Either when its stage begins or when a prior task completes.

To learn more about how tasks relate to blueprints, workflows, and fields see [How Blueprints, Workflows, and Tasks Connect in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_blueprints_workflows_tasks.htm&release=264.0.0&type=5 "In Regrello, blueprints, workflows, stages, tasks, and fields each play a specific role and work together in a clear hierarchy to automate business processes. Understanding how they connect helps you plan your processes before you start building blueprints and running workflows.").

## Task Types

Regrello supports different task types for different kinds of work. Each type serves a specific purpose in your workflow:

- Standard Task: The default task type. Use standard tasks to collect information, upload documents, or get confirmation from assignees. Standard tasks can request one or more fields and route work to people, teams, or AI agents. When you assign a standard task to an AI agent, the agent processes documents, analyzes data, or performs specialized operations automatically following a saved plan. See [Create a Standard Task in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_create_standard_task.htm&release=264.0.0&type=5 "Add a standard task to a blueprint stage to assign work to a person, team, role, or AI agent.") and [About AI Agents in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_ai_agents_overview.htm&release=264.0.0&type=5 "Use AI agents in Regrello to complete specialized tasks with consistent inputs, repeatable results, and clear operational boundaries.").
- Approval Task: Require assignees to approve or reject before the workflow continues. Use approval tasks for decision points where you want someone to explicitly sign off. You can require comments on rejection and route rejected workflows down different paths. See [Create an Approval Task in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_create_approval_task.htm&release=264.0.0&type=5 "Add an approval task to a blueprint stage to route work to an approver and define what happens if the approver rejects the task.").
- Email Notification Task: Send an automated email to notify stakeholders or provide updates. Email notification tasks don't require assignee action and complete automatically after sending. Use them to keep people informed without adding work to their task list. See [Send an Email from a Task in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_create_email_task.htm&release=264.0.0&type=5 "Configure a task to send an email to one or more recipients directly from a running workflow.").
- Integration Task: Connect the workflow to external applications that you configured in your workspace, such as data sources for external lookups or communication platforms for notifications. Integration tasks extend what your workflows can do by using systems outside of Regrello.

## When a Task Becomes Active

- The assignee receives an email notification with the task details and buttons to complete it.
- The task shows in the assignee's tasks list on the Tasks page in Regrello.
- The task's due date countdown begins.
- If an AI agent is the assignee, it starts working on the task automatically.

Task assignment grants task-level access only. If an assignee needs to view the full workflow, grant them workflow-level access from the Access tab.

## While a Task Is in Progress

- Assignees can complete the task in the workspace or from the task email.
- Cc'd users can view and comment on the task but they can't complete it.
- If the task has an escalation, Regrello notifies the additional people as the due date approaches or passes.

## When a Task Is Completed

- Regrello marks the task as complete and locks it from further editing.
- Any information collected in the task's requested fields is available to share with downstream tasks.
- The next task in the workflow gets triggered automatically.

Learn more about completing tasks in Regrello in [Complete a Task in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_complete_task_in_app.htm&release=264.0.0&type=5 "Open an assigned task and submit your work directly in Regrello.").

Learn more about completing tasks through email in [Work with Tasks Through Email in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_tasks_complete_via_email.htm&release=264.0.0&type=5 "Reply to, complete, and approve Regrello tasks from your email. A summary of the task details and what's required is in the task assignment email. If you're logged in to Regrello, clicking a button in the email takes you directly to the task in the workspace instead of a web form.")

## When a Task Becomes Overdue or Has a Problem

- If a task becomes overdue, the associated workflow's status changes to Overdue in the workflows list view on the Home page.
- If a task has a problem, resolve the problem so the workflow can proceed. The associated workflow's status changes to Problem in the workflows list view on the Home page.

## Split Tasks

Split tasks distribute work across multiple assignees in parallel. When a task splits, each assignee receives their own copy of the task and completes it independently. The workflow waits for all assignees to finish before continuing to the next task.

Use split tasks when you want the same work completed by several people at the same time. For example, when gathering input from regional managers or collecting feedback from multiple reviewers. Each assignee sees only their own task and submitted values. To learn more, see [Split a Task into Duplicate Tasks in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_tasks_split.htm&release=264.0.0&type=5 "Spawn multiple run-time instances of a single task based on a multi-value field in Regrello.").

## Task Expiration

Set an expiration time to automatically skip tasks that aren't completed by a deadline. When a task expires, the workflow continues to the next task without waiting for the assignee to complete it. Use expiration for optional tasks or time-sensitive steps where it's better to move forward than to wait indefinitely.

Task expiration works separately from escalations. An escalation notifies people when a deadline approaches, while expiration automatically completes the task. You can use both together. To learn more, see the Task Expiration section in [Create a Standard Task in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_create_standard_task.htm&release=264.0.0&type=5 "Add a standard task to a blueprint stage to assign work to a person, team, role, or AI agent.").

## Escalations

Escalations notify additional people when a task is at risk of missing its due date. Configure escalations to send notifications before, on, or after the due date. You can notify the assignee's manager, specific users, or the task owner.

Use escalations to prevent tasks from stalling and to give managers visibility into overdue work. Escalations don't reassign the task or change who can complete it. They only send notifications. For tasks that require action from someone else, use fallback assignees or manual reassignment instead. To learn more, see [Send Reminders and Escalate Tasks in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_escalations.htm&release=264.0.0&type=5 "If a task has escalations configured, Regrello automatically adds assignees or CCs to a task before or after the due date to ensure task completion and to keep key stakeholders informed.").

## More About Tasks

Learn about the different task types, when to use them, and how to create each one. To learn more, see [Task Types in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_tasks_configuring.htm&release=264.0.0&type=5 "Choose the task type that matches the work you want to accomplish. Learn how to create standard tasks, approval tasks, and email notification tasks.").

Determine who should complete each task. You can assign tasks to individual users, teams, roles, or AI agents. To learn more, see [Task Assignee Types in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_task_assignee_types.htm&release=264.0.0&type=5 "You can assign tasks to multiple people, teams, roles, and AI agents. Determine the correct assignee based on task requirements and assignee type behavior.").

Configure a task to save submitted data as a PDF for audit trails or records that need to be preserved outside the system. To learn more, see [Save Task Data as a PDF in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_tasks_data_saved_pdf.htm&release=264.0.0&type=5 "Configure a task to save a copy of the submitted data as a PDF. Use the PDF to save the information, to share with form fillers, or to pass to downstream tasks.").

To learn more, explore these links.

- **[Task Types in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_tasks_configuring.htm&release=264.0.0&type=5)**  
    Choose the task type that matches the work you want to accomplish. Learn how to create standard tasks, approval tasks, and email notification tasks.
- **[Task Assignee Types in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_task_assignee_types.htm&release=264.0.0&type=5)**  
    You can assign tasks to multiple people, teams, roles, and AI agents. Determine the correct assignee based on task requirements and assignee type behavior.
- **[Assigning Tasks to AI Agents in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_ai_agents_overview.htm&release=264.0.0&type=5)**  
    Use AI agents in Regrello to complete specialized tasks with consistent inputs, repeatable results, and clear operational boundaries.
- **[Send Reminders and Escalate Tasks in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_escalations.htm&release=264.0.0&type=5)**  
    If a task has escalations configured, Regrello automatically adds assignees or CCs to a task before or after the due date to ensure task completion and to keep key stakeholders informed.
- **[Split a Task into Duplicate Tasks in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_tasks_split.htm&release=264.0.0&type=5)**  
    Spawn multiple run-time instances of a single task based on a multi-value field in Regrello.
- **[Save Task Data as a PDF in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_tasks_data_saved_pdf.htm&release=264.0.0&type=5)**  
    Configure a task to save a copy of the submitted data as a PDF. Use the PDF to save the information, to share with form fillers, or to pass to downstream tasks.

#### See Also

- [Task Types in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_tasks_configuring.htm&release=264.0.0&type=5 "Choose the task type that matches the work you want to accomplish. Learn how to create standard tasks, approval tasks, and email notification tasks.")
- [Task Assignee Types in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_task_assignee_types.htm&release=264.0.0&type=5 "You can assign tasks to multiple people, teams, roles, and AI agents. Determine the correct assignee based on task requirements and assignee type behavior.")
- [Complete a Task in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_complete_task_in_app.htm&release=264.0.0&type=5 "Open an assigned task and submit your work directly in Regrello.")
- [Work with Tasks Through Email in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_tasks_complete_via_email.htm&release=264.0.0&type=5 "Reply to, complete, and approve Regrello tasks from your email. A summary of the task details and what's required is in the task assignment email. If you're logged in to Regrello, clicking a button in the email takes you directly to the task in the workspace instead of a web form.")