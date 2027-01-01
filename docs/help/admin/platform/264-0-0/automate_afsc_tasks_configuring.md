---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 448acbd662719b3165a97ef64560533688cfb7455d2ce3f2772748b5bc5b5ca6
title: Task Types in Regrello
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_afsc_tasks_configuring.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_afsc_tasks_configuring.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e76ef93195f6af33b5fc1b9b27af6a9126df7a0641742c84d78f1e9f67ddfba9
description: Choose the task type that matches the work you want to accomplish. Learn how to create standard tasks, approval tasks, and email notification tasks.
products:
  - Cross Cloud
release: "264"
---
# Task Types in Regrello

Choose the task type that matches the work you want to accomplish. Learn how to create standard tasks, approval tasks, and email notification tasks.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="1" style="text-align:left;vertical-align:top;" id="d17240e35">License Required</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="License Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d17240e35 ">
            <p>This feature is a workspace that’s external to your Salesforce org and requires
              a Regrello license. </p>
            <p style="margin-bottom:0;">To purchase a Regrello license, contact your Salesforce account
              executive.</p>
          </td>

        </tr>
      </tbody>
    </table>

Regrello has four task types. Each type has a different purpose and configuration panel.

 
| Task Type | Use When |
| --- | --- |
| Standard | You want to assign work, collect information, or route a decision to a person, team, role, or AI agent. If you assign the task to an AI agent, the task must have a saved plan before you can publish the blueprint. See [Assigning Tasks to AI Agents in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_ai_agents_overview.htm&release=264.0.0&type=5 "Use AI agents in Regrello to complete specialized tasks with consistent inputs, repeatable results, and clear operational boundaries."). |
| Approval | You want a formal approval step with a defined action if the approver rejects. |
| Email | You want to send an automated email at a point in the workflow. Email is an automation task type, accessed from **\+ Automation** in a stage. |
| Integration | You want to connect the workflow to an external application. Integration tasks are automation task types, accessed from **\+ Automation** in a stage. To automate browser-based work when an API doesn't meet task requirements, see [Create and Test a Bridget Task](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_bridget_create_test_task.htm&release=264.0.0&type=5 "Create a Bridget task by recording work you already know how to do, reviewing what Bridget learned, and testing it before you use it in a live workflow."). |

To learn more, explore these links.

- **[Create a Standard Task in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_create_standard_task.htm&release=264.0.0&type=5)**  
    Add a standard task to a blueprint stage to assign work to a person, team, role, or AI agent.
- **[Create an Approval Task in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_create_approval_task.htm&release=264.0.0&type=5)**  
    Add an approval task to a blueprint stage to route work to an approver and define what happens if the approver rejects the task.
- **[Send an Email from a Task in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_create_email_task.htm&release=264.0.0&type=5)**  
    Configure a task to send an email to one or more recipients directly from a running workflow.

#### See Also

- [Write Effective Instructions for AI Agent in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_write_effective_ai_agent_prompts.htm&release=264.0.0&type=5 "When configuring a task assigned to an AI agent, use these guidelines to write effective instructions in the Description field in Regrello. Clear instructions lead to more reliable results.")
- [Assign a Task to an AI Agent in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_assign_task_to_ai_agent.htm&release=264.0.0&type=5 "Assign a task to an AI agent in Regrello and provide the inputs needed for reliable completion.")
- [Data Sources in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_data_sources.htm&release=264.0.0&type=5 "Data sources are tables of structured reference data, such as supplier lists, customer catalogs, or parts databases. Admins import data sources into Regrello so users can look up and validate that data in workflows and tasks.")