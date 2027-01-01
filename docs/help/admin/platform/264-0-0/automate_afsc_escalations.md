---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5c02e394e9fb9a0012da6524dcf88f6b13b4c74333829cb8b95456fa765a0db5
title: Send Reminders and Escalate Tasks in Regrello
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_afsc_escalations.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_afsc_escalations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d1028b98650b9d7fb775fc0a41d0d21af7ceb76b76f5b4a2378f0454b4e0fe6a
description: If a task has escalations configured, Regrello automatically adds assignees or CCs to a task before or after the due date to ensure task completion and to keep key stakeholders informed.
products:
  - Cross Cloud
release: "264"
---
# Send Reminders and Escalate Tasks in Regrello

If a task has escalations configured, Regrello automatically adds assignees or CCs to a task before or after the due date to ensure task completion and to keep key stakeholders informed.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="1" style="text-align:left;vertical-align:top;" id="d27834e35">License Required</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="License Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d27834e35 ">
            <p>This feature is a workspace that’s external to your Salesforce org and requires
              a Regrello license. </p>
            <p style="margin-bottom:0;">To purchase a Regrello license, contact your Salesforce account
              executive.</p>
          </td>

        </tr>
      </tbody>
    </table>

Task escalations help you manage time-sensitive work by automatically notifying additional people as the due date approaches or passes. Use escalations to keep managers informed, add backup assignees for overdue tasks, or send proactive reminders before deadlines.

## What Escalations Are

An escalation is an automatic action that adds a person, team, or role to a task as either an assignee or CC at a specified time before or after the due date. When an escalation triggers, Regrello adds the configured person to the task, updates the task activity feed, and sends notifications to everyone involved.

You can configure up to five escalations per task, so you can create multi-tier notification paths. For example, send a reminder to the assignee one day before the due date, escalate to their manager one day after, and escalate to a director three days after.

## How Escalations Work

When you configure an escalation on a task, you specify:

- Type: Whether to add the person as an assignee or as a CC.
- Person: Who to notify.
- Time: When to trigger the escalation, relative to the due date.

At run time, when the configured time arrives, Regrello automatically adds the person to the task and sends escalation notifications.

## Reminder vs. Escalation

Regrello uses different terminology depending on when the escalation happens:

- Reminder: An escalation that triggers before the due date
- Escalation: An escalation that triggers after the due date

This distinction appears in task activity feeds, emails, and in-app notifications.

## When to Use Escalations

Consider using escalations to:

- Notify a manager or team lead when a task is at risk of missing its deadline
- Add a backup assignee to help complete an overdue task
- Send reminders to assignees before the due date arrives
- Ensure executive visibility for time-sensitive or high-priority work
- Create tiered notification paths based on how overdue a task becomes

## Escalation Features

Escalations include several features to make them flexible and reliable:

- Configure up to five escalations per task.
- Escalations are configurable in days, hours, or minutes.
- Individuals, teams, roles, and people fields are supported.
- Escalations are integrated with workspace business calendar settings. To configure business calendar settings, see [Configure Your Workspace Settings in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_settings_workspace.htm&release=264.0.0&type=5 "Configure workspace-wide settings in Regrello from the Admin settings page or from the workspace name.").
- When due dates change, the escalations are automatically recalculated.
- Escalations respect out of office settings. To configure out of office settings, see [Set Up Out of Office Settings in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_settings_personal_out_of_office.htm&release=264.0.0&type=5 "Configure out of office settings to automatically delegate tasks while you’re away in Regrello.").
- Users can easily see escalation configurations from the visual indicator.

## Visual Indicators

When a task has escalations configured, a yellow warning badge appears next to the **Assigned to** or **CC** section in the task. Hover over the badge to see the escalation configuration, including who is notified and when.

## Next Steps

Learn how to add escalations to tasks in blueprints in [Add an Escalation to a Task in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_configure_task_escalations.htm&release=264.0.0&type=5 "Add an escalation to a task to automatically notify additional people before or after the due date in Regrello.").

Understand what happens when escalations trigger and how they interact with other features in [What Happens When a Task Escalates in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_task_escalations_runtime.htm&release=264.0.0&type=5 "Understand what happens when a task escalation triggers in Regrello.").

Review limits and considerations for escalations, including timing restrictions and recipient limits, in [Task Escalation Limits and Considerations in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_task_escalations_considerations.htm&release=264.0.0&type=5 "Review limits and considerations for task escalations in Regrello.").

To learn more, explore these links.

- **[What Happens When a Task Escalates in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_task_escalations_runtime.htm&release=264.0.0&type=5)**  
    Understand what happens when a task escalation triggers in Regrello.
- **[Task Escalation Limits and Considerations in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_task_escalations_considerations.htm&release=264.0.0&type=5)**  
    Review limits and considerations for task escalations in Regrello.
- **[Add an Escalation to a Task in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_configure_task_escalations.htm&release=264.0.0&type=5)**  
    Add an escalation to a task to automatically notify additional people before or after the due date in Regrello.