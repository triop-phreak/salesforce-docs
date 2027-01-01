---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fc2278cd398e4802db5d4dab046dd83fc108de51d5c1fd52f0aeb59b89ca35a9
title: Assigning Tasks to AI Agents in Regrello
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_afsc_ai_agents_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_afsc_ai_agents_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 125a1cc07001f746d6c81c9c95075312d7d98756af7829515b8318dcd6604c53
description: Use AI agents in Regrello to complete specialized tasks with consistent inputs, repeatable results, and clear operational boundaries.
products:
  - Cross Cloud
release: "264"
---
# Assigning Tasks to AI Agents in Regrello

Use AI agents in Regrello to complete specialized tasks with consistent inputs, repeatable results, and clear operational boundaries.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="1" style="text-align:left;vertical-align:top;" id="d31512e37">License Required</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="License Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d31512e37 ">
            <p>This feature is a workspace that’s external to your Salesforce org and requires
              a Regrello license. </p>
            <p style="margin-bottom:0;">To purchase a Regrello license, contact your Salesforce account
              executive.</p>
          </td>

        </tr>
      </tbody>
    </table>

## What AI Agents Are

You can assign tasks to AI agents and they perform focused business operations in your workflows. They process the task context and provided inputs, then return outputs based on their configured purpose.

When you assign a task to an agent, the agent analyzes the requirements and builds a plan to achieve the result. After the agent sets its plan, the agent follows it every time the task runs, which gives you predictable and consistent results.

Use agents for repeatable and rules-driven work, especially when the task result depends on structured data, attached documents, and clear completion criteria.

## How to Use AI Agents

1. Select the right agent for the task. Define a clear objective and select the agent that matches it. For a list of available agents and their requirements, see [AI Agents Catalog for Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_ai_agents_catalog.htm&release=264.0.0&type=5 "Use this catalog to select the right AI agent for each type of task in Regrello.").
2. Configure the task. Assign the agent and provide required fields, documents, and shared information from prior tasks. See [Assign a Task to an AI Agent in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_assign_task_to_ai_agent.htm&release=264.0.0&type=5 "Assign a task to an AI agent in Regrello and provide the inputs needed for reliable completion.").
3. Test the task and review the plan. Use the Test tab to run the agent and review the plan it generates. The plan defines the exact steps that the agent follows on every workflow run. See the How the AI Agents Plan Their Work section in [Get AI Agent Tasks Ready for Run Time in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_ai_agent_get_ready.htm&release=264.0.0&type=5 "Before you publish a blueprint, make sure that your AI agent tasks are tested and producing reliable results. This section walks you through how plans work, how to test them, and how to lock them for consistent run-time behavior in Regrello.").
4. Lock the plan by publishing the blueprint. After it's published, the agent follows the same plan every time. You can't publish a blueprint if an AI agent task is missing a saved plan. Tasks without a saved plan show a **Missing plan** badge on the task card. See the Locking an AI Agent's Plan section in [Get AI Agent Tasks Ready for Run Time in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_ai_agent_get_ready.htm&release=264.0.0&type=5 "Before you publish a blueprint, make sure that your AI agent tasks are tested and producing reliable results. This section walks you through how plans work, how to test them, and how to lock them for consistent run-time behavior in Regrello.").
5. Review output and handle exceptions. Check results in the task activity pane and route any exceptions to a human co-assignee or fallback assignee. See [Add a Human Reviewer to an AI Agent Task in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_ai_agent_human_review.htm&release=264.0.0&type=5 "Assign both an AI agent and a human to the same task in Regrello so the agent does the work and the human reviews it before submission.").

## How AI Agent Plans Work

When you assign a task to an AI agent, it analyzes the task configuration and creates a plan before the workflow runs. The plan defines the exact steps that the agent follows every time, ensuring consistent results across workflow runs.

Regrello creates plans during blueprint development and locks them when you publish the blueprint. After the plan locks, the agent follows the same plan for every workflow instance, which prevents variability and ensures repeatable outcomes. If the task's configuration changes, regenerate the plan by testing the agent again.

You can't publish a blueprint until all AI agent tasks have saved plans. Tasks without plans show a **Missing plan** badge on the task card. To learn more, see the Locking an AI Agent's Plan section in [Get AI Agent Tasks Ready for Run Time in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_ai_agent_get_ready.htm&release=264.0.0&type=5 "Before you publish a blueprint, make sure that your AI agent tasks are tested and producing reliable results. This section walks you through how plans work, how to test them, and how to lock them for consistent run-time behavior in Regrello.").

## Testing AI Agents

Test AI agent tasks before publishing to verify that the agent produces the expected output. Use the Test tab in the task configuration panel to run the agent with sample input data and review the generated plan. Testing helps you catch configuration issues early and makes sure that the agent understands the task requirements.

During testing, provide realistic input examples that represent the variety of data the agent can encounter at run time. Review both the plan steps and the output values to confirm they match your expectations. To learn more, see the Testing AI Agent Tasks section in [Get AI Agent Tasks Ready for Run Time in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_ai_agent_get_ready.htm&release=264.0.0&type=5 "Before you publish a blueprint, make sure that your AI agent tasks are tested and producing reliable results. This section walks you through how plans work, how to test them, and how to lock them for consistent run-time behavior in Regrello.").

## Agent At Run Time Behavior

After the task starts, the agent begins work immediately. Most tasks complete in under a minute. Use the task activity pane to review the full history.

If the agent encounters an error, there are several different paths the agent can take.

- If the task doesn't have co-assignees or fallback assignees, the agent reports a problem on the task.
- If the task has a human co-assignee, the agent doesn't complete the task. The human assignee takes over.
- If the task has fallback assignees configured, the task gets reassigned to the fallback users.

## Working with AI Agents

Review the limits and considerations for AI agent tasks, including supported file types, field limits, and timing constraints. To learn more, see [AI Agent Limits and Considerations in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_ai_agent_limits.htm&release=264.0.0&type=5 "Review AI agent limitations and considerations before assigning a task to an agent.").

Write clear, specific instructions that help the agent produce accurate results. Good prompts define the goal, expected output format, and any constraints. To learn more, see [Write Effective Instructions for AI Agent in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_write_effective_ai_agent_prompts.htm&release=264.0.0&type=5 "When configuring a task assigned to an AI agent, use these guidelines to write effective instructions in the Description field in Regrello. Clear instructions lead to more reliable results.").

Diagnose and resolve issues when an AI agent task doesn't complete as expected. To learn more, see [Troubleshoot AI Agent Tasks in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_ai_agent_troubleshooting.htm&release=264.0.0&type=5 "Use this guide to diagnose and fix common AI agent issues in Regrello.").

To learn more, explore these links.

- **[AI Agents Catalog for Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_ai_agents_catalog.htm&release=264.0.0&type=5)**  
    Use this catalog to select the right AI agent for each type of task in Regrello.
- **[AI Agent Limits and Considerations in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_ai_agent_limits.htm&release=264.0.0&type=5)**  
    Review AI agent limitations and considerations before assigning a task to an agent.
- **[Assign a Task to an AI Agent in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_assign_task_to_ai_agent.htm&release=264.0.0&type=5)**  
    Assign a task to an AI agent in Regrello and provide the inputs needed for reliable completion.
- **[Add a Human Reviewer to an AI Agent Task in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_ai_agent_human_review.htm&release=264.0.0&type=5)**  
    Assign both an AI agent and a human to the same task in Regrello so the agent does the work and the human reviews it before submission.
- **[Write Effective Instructions for AI Agent in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_write_effective_ai_agent_prompts.htm&release=264.0.0&type=5)**  
    When configuring a task assigned to an AI agent, use these guidelines to write effective instructions in the Description field in Regrello. Clear instructions lead to more reliable results.
- **[Get AI Agent Tasks Ready for Run Time in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_ai_agent_get_ready.htm&release=264.0.0&type=5)**  
    Before you publish a blueprint, make sure that your AI agent tasks are tested and producing reliable results. This section walks you through how plans work, how to test them, and how to lock them for consistent run-time behavior in Regrello.
- **[Troubleshoot AI Agent Tasks in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_ai_agent_troubleshooting.htm&release=264.0.0&type=5)**  
    Use this guide to diagnose and fix common AI agent issues in Regrello.

#### See Also

- [Task Types in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_tasks_configuring.htm&release=264.0.0&type=5 "Choose the task type that matches the work you want to accomplish. Learn how to create standard tasks, approval tasks, and email notification tasks.")
- [Data Sources in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_data_sources.htm&release=264.0.0&type=5 "Data sources are tables of structured reference data, such as supplier lists, customer catalogs, or parts databases. Admins import data sources into Regrello so users can look up and validate that data in workflows and tasks.")