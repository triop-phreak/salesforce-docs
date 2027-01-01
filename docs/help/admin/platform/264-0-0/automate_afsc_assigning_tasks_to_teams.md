---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eed2caf4fda13dd500c7433fcd85f904e9d6dfb6f2667c195d6c979f439f665f
title: Getting Work Done with Teams in Regrello
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_afsc_assigning_tasks_to_teams.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_afsc_assigning_tasks_to_teams.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d98ebcff41f228c7836f4e160fe09cae52d7dc99ff733f295e13e53b8ae0d2ed
description: Use teams in Regrello to group users for task assignment and collaboration. When you assign a task to a team, all team members can see and work on the task. You can also give blueprint and workflow access to teams for collaboration. Set up teams from the Admin page or the People & Teams page, then grant access or assign tasks to teams, or involve them as approvers or as cc'd participants.
products:
  - Cross Cloud
release: "264"
---
# Getting Work Done with Teams in Regrello

Use teams in Regrello to group users for task assignment and collaboration. When you assign a task to a team, all team members can see and work on the task. You can also give blueprint and workflow access to teams for collaboration. Set up teams from the Admin page or the People & Teams page, then grant access or assign tasks to teams, or involve them as approvers or as cc'd participants.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="1" style="text-align:left;vertical-align:top;" id="d24915e37">License Required</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="License Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d24915e37 ">
            <p>This feature is a workspace that’s external to your Salesforce org and requires
              a Regrello license. </p>
            <p style="margin-bottom:0;">To purchase a Regrello license, contact your Salesforce account
              executive.</p>
          </td>

        </tr>
      </tbody>
    </table>

## How Teams Work

With teams, you can assign work to a group rather than an individual. When you assign a task to a team, all team members can see it, and any member can complete it. Set up your teams first, then assign tasks to them in blueprints or workflows.

## When a Team Is Assigned to a Task

When you assign a task to a team, all team members receive a notification and can view and work on the task. Any team member can complete the task, and the system records the completion for both the individual who completed it and the team.

Task assignment grants task-level access only. If an assignee needs to view the full workflow, grant them workflow-level access from the Access tab.

## When a Team Is CC'd on a Task

When a team is cc'd on a task, the task and its updates are viewable to all team members. They can comment and contribute to the discussion, but can complete the task only if they're also assigned to it.

## When a Team Is Assigned to Approve a Task

When you assign a team to approve a task, any team member can approve or reject the task. The system records the approval or rejection for both the individual who performed the action and the team.

## Setting Up and Using Teams

Create a team and add members from the Admin page or the People & Teams page. You can then assign tasks to the team in your blueprints. To learn how to create a team and add members, see [Set Up a Team in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_set_up_team.htm&release=264.0.0&type=5 "Create and configure teams in Regrello. With teams, you can group users together for easier task assignment and collaboration. When you assign a task to a team, all team members can see and work on the task.").

After you set up a team, assign tasks to it in a blueprint so all team members can see and complete the work. To learn how to assign a task to a team, see [Assign a Task to a Team in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_assign_task_to_team.htm&release=264.0.0&type=5 "When creating a blueprint or adding a task to a workflow, you can assign a task to a team instead of an individual user.").

To learn more, explore these links.

- **[Set Up a Team in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_set_up_team.htm&release=264.0.0&type=5)**  
    Create and configure teams in Regrello. With teams, you can group users together for easier task assignment and collaboration. When you assign a task to a team, all team members can see and work on the task.
- **[Assign a Task to a Team in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_assign_task_to_team.htm&release=264.0.0&type=5)**  
    When creating a blueprint or adding a task to a workflow, you can assign a task to a team instead of an individual user.

#### See Also

- [Task Types in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_tasks_configuring.htm&release=264.0.0&type=5 "Choose the task type that matches the work you want to accomplish. Learn how to create standard tasks, approval tasks, and email notification tasks.")