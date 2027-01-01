---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e0fbf63cbee584f5ae057529bdac95a22d5aac5c4793aab1f3b229e8cf45ca16
title: Task Assignee Types in Regrello
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_afsc_task_assignee_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_afsc_task_assignee_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: db1f2a3b7e2ff99f70d3d4ace08c97d7a24f61ed909ef5d18a2cd7098249d08b
description: You can assign tasks to multiple people, teams, roles, and AI agents. Determine the correct assignee based on task requirements and assignee type behavior.
products:
  - Cross Cloud
release: "264"
---
# Task Assignee Types in Regrello

You can assign tasks to multiple people, teams, roles, and AI agents. Determine the correct assignee based on task requirements and assignee type behavior.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="1" style="text-align:left;vertical-align:top;" id="d28246e35">License Required</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="License Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d28246e35 ">
            <p>This feature is a workspace that’s external to your Salesforce org and requires
              a Regrello license. </p>
            <p style="margin-bottom:0;">To purchase a Regrello license, contact your Salesforce account
              executive.</p>
          </td>

        </tr>
      </tbody>
    </table>

 
| Assignee Type | Behavior |
| --- | --- |
| Internal user | Individual receives a task notification by email and can complete the task in the workspace or by email. |
| External user | Invite external users, such as suppliers or partners, to complete specific tasks through email, forms, or the workspace. |
| Team | All team members are notified. Any member can complete the task. Learn more about [Getting Work Done with Teams in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_assigning_tasks_to_teams.htm&release=264.0.0&type=5 "Use teams in Regrello to group users for task assignment and collaboration. When you assign a task to a team, all team members can see and work on the task. You can also give blueprint and workflow access to teams for collaboration. Set up teams from the Admin page or the People & Teams page, then grant access or assign tasks to teams, or involve them as approvers or as cc'd participants."). |
| AI agent | AI Agent completes the task autonomously without human intervention. |
| AI agent + human co-assignee | AI Agent fills requested fields, then waits for the human to review and submit. Learn more in [Add a Human Reviewer to an AI Agent Task in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_ai_agent_human_review.htm&release=264.0.0&type=5 "Assign both an AI agent and a human to the same task in Regrello so the agent does the work and the human reviews it before submission."). |

Task assignment grants task-level access only. If an assignee needs to view the full workflow, grant them workflow-level access from the Access tab.

#### See Also

- [Task Types in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_tasks_configuring.htm&release=264.0.0&type=5 "Choose the task type that matches the work you want to accomplish. Learn how to create standard tasks, approval tasks, and email notification tasks.")
- [Tasks in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_configure_tasks.htm&release=264.0.0&type=5 "Tasks are the individual units of work in a blueprint. Configure tasks to collect the right information, route work to the right people, and shape how each step behaves at run time.")