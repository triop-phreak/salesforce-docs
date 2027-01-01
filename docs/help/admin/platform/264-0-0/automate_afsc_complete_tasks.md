---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dbaf2cfd39a60d0b85bb6bf4cae93d88e3a47017deecf9a7bc13c0ce9251de28
title: Complete Tasks in Regrello
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_afsc_complete_tasks.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_afsc_complete_tasks.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d19bf66d2b9069a050341d08e102f286201ad594c1c613059b80c097cb0151f8
description: Complete your assigned tasks in the workspace, reply to tasks by email, or use task list views to focus on the tasks that need your attention.
products:
  - Cross Cloud
release: "264"
---
# Complete Tasks in Regrello

Complete your assigned tasks in the workspace, reply to tasks by email, or use task list views to focus on the tasks that need your attention.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="1" style="text-align:left;vertical-align:top;" id="d15210e37">License Required</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="License Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d15210e37 ">
            <p>This feature is a workspace that’s external to your Salesforce org and requires
              a Regrello license. </p>
            <p style="margin-bottom:0;">To purchase a Regrello license, contact your Salesforce account
              executive.</p>
          </td>

        </tr>
      </tbody>
    </table>

When you're assigned to a task, you receive an email notification with the task details and buttons to complete it. You can complete most tasks without leaving your inbox by clicking action buttons or filling in a web form. For more complex work or when you need the full workflow context, complete tasks directly in the Regrello workspace.

## How You Complete Tasks

Regrello gives you multiple ways to complete tasks depending on your preference and the complexity of the work:

- In the Workspace: Log in to Regrello and complete tasks from the Tasks page or from the workflow view. You see the full workflow context, can add comments and attachments, and access all task details in one place.
- By Email: Reply to the task notification email or click action buttons directly in the email. For tasks that request field values, you're directed to a web form.
- Via Web Form: Click the Complete button in the task email to open a web form where you can fill in requested fields and complete the task. External users complete tasks this way without needing to log in.

To learn how to complete tasks in the workspace, see [Complete a Task in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_complete_task_in_app.htm&release=264.0.0&type=5 "Open an assigned task and submit your work directly in Regrello."). To learn about completing tasks by email, see [Work with Tasks Through Email in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_tasks_complete_via_email.htm&release=264.0.0&type=5 "Reply to, complete, and approve Regrello tasks from your email. A summary of the task details and what's required is in the task assignment email. If you're logged in to Regrello, clicking a button in the email takes you directly to the task in the workspace instead of a web form.").

## Task Types and Completion

Different task types have different completion methods:

- Standard Task: Fill in any requested fields, add comments or attachments if needed, and click Complete. If the task has no fields, you can complete it directly from the email.
- Approval Task: Review the information provided and click Approve or Reject. If the task requires comments on rejection, you must provide them before rejecting. Approval tasks can be completed from email or in the workspace.
- Email Notification Task: These tasks complete automatically after sending. No action is required from you.
- AI Agent Task: AI agents complete these tasks automatically. If a human co-assignee is configured, you can review and complete the task after the agent finishes or if the agent encounters an error.

## Using Task List Views

The Tasks page in Regrello shows all your assigned tasks and provides list views to help you focus on what needs your attention:

- Assigned to me: All tasks assigned to you, including tasks assigned through a team you're a member of.
- Assigned directly to me: Only tasks assigned specifically to your username, not through a team.
- Overdue: Tasks past their due date that need immediate attention.
- Due soon: Tasks approaching their due date.
- Awaiting my approval: Approval tasks where you're the assignee.

Use these views to prioritize your work and make sure nothing falls through the cracks. To learn more, see [Complete Multiple Tasks at a Time in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_tasks_smart_views.htm&release=264.0.0&type=5 "When you have 5 or more tasks of the same name and type from the same blueprint, Regrello creates a smart view. From the smart view, you can enter information and complete multiple tasks at a time.").

## External Users

External users, such as suppliers and partners, can complete tasks without logging in to Regrello. They receive task notification emails with buttons to open web forms where they can fill in requested information and complete their work. External users can also be granted workspace access if they need to collaborate more closely with your team.

To learn more about working with external users, see [Collaborating with External Partners in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_collaborating_with_external_partners.htm&release=264.0.0&type=5 "Invite suppliers, vendors, and other external partners to participate in your workflows in Regrello. External users can complete tasks through email, forms, or the workspace, with visibility restrictions that protect workspace data.").

## What Happens After You Complete a Task

When you complete a task:

- Regrello marks the task as complete and locks it from further editing.
- Any information you provided in requested fields becomes available to downstream tasks in the workflow.
- The next task in the workflow activates automatically based on its start condition.
- The workflow owner and any CC recipients receive notifications about the task completion.
- Your completed task shows in the workflow activity feed with a timestamp and your name.

## Managing Tasks in Bulk and Troubleshooting

When you need to update multiple tasks at once, use bulk edit to change assignees, CC recipients, or due dates across several tasks simultaneously. To learn more, see [Bulk Edit Tasks in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_bulk_edit_tasks.htm&release=264.0.0&type=5 "Update assignees, CC recipients, or due dates on multiple tasks at a time from the Tasks page or from a user's profile in Regrello.").

To locate all tasks assigned to a particular person, filter the workflow list or task views by assignee. This helps managers check on workloads or reassign work. To learn more, see [Find Tasks Assigned to a Specific User in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_find_tasks_by_assignee.htm&release=264.0.0&type=5 "Filter the workflow list or task views to find tasks assigned to a specific person, team, or role in Regrello.").

If a task has an issue that prevents completion, flag it as a problem so the workflow owner and stakeholders are notified. Reporting a problem changes the workflow status to Problem. To learn more, see [Report a Problem with a Task in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_report_problem_task.htm&release=264.0.0&type=5 "Flag an in-progress task that has an issue so the workflow owner and other stakeholders know that the task needs attention in Regrello.").

To learn more, explore these links.

- **[Complete a Task in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_complete_task_in_app.htm&release=264.0.0&type=5)**  
    Open an assigned task and submit your work directly in Regrello.
- **[Work with Tasks Through Email in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_tasks_complete_via_email.htm&release=264.0.0&type=5)**  
    Reply to, complete, and approve Regrello tasks from your email. A summary of the task details and what's required is in the task assignment email. If you're logged in to Regrello, clicking a button in the email takes you directly to the task in the workspace instead of a web form.
- **[Complete Multiple Tasks at a Time in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_tasks_smart_views.htm&release=264.0.0&type=5)**  
    When you have 5 or more tasks of the same name and type from the same blueprint, Regrello creates a smart view. From the smart view, you can enter information and complete multiple tasks at a time.
- **[Bulk Edit Tasks in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_bulk_edit_tasks.htm&release=264.0.0&type=5)**  
    Update assignees, CC recipients, or due dates on multiple tasks at a time from the Tasks page or from a user's profile in Regrello.
- **[Find Tasks Assigned to a Specific User in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_find_tasks_by_assignee.htm&release=264.0.0&type=5)**  
    Filter the workflow list or task views to find tasks assigned to a specific person, team, or role in Regrello.
- **[Report a Problem with a Task in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_report_problem_task.htm&release=264.0.0&type=5)**  
    Flag an in-progress task that has an issue so the workflow owner and other stakeholders know that the task needs attention in Regrello.