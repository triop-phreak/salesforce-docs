---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2c33f3626c74b3df0f87c827ca986a023f3d053f159bf6757f5aa509cd8db63f
title: Add a Human Reviewer to an AI Agent Task in Regrello
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_afsc_ai_agent_human_review.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_afsc_ai_agent_human_review.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c799b1eb958c19e52ced1e9edd1c6860f081f133691dc363c47760bc51f60024
description: Assign both an AI agent and a human to the same task in Regrello so the agent does the work and the human reviews it before submission.
products:
  - Cross Cloud
release: "264"
---
# Add a Human Reviewer to an AI Agent Task in Regrello

Assign both an AI agent and a human to the same task in Regrello so the agent does the work and the human reviews it before submission.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="1" style="text-align:left;vertical-align:top;" id="d26546e39">License Required</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="License Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d26546e39 ">
              <p>This feature is a workspace that’s external to your Salesforce org and requires
                a Regrello license. </p>
              <p style="margin-bottom:0;">To purchase a Regrello license, contact your Salesforce account
                executive.</p>
            </td>

          </tr>
        </tbody>
      </table>

When an AI agent is the only assignee on a task, it completes the task autonomously without human involvement. If you want a human to review the agent's work before it's submitted, assign both the AI agent and a human to the same task. The agent fills in the requested fields, then stops and waits. The human assignee receives a notification, reviews what the agent filled in, makes any corrections, and clicks **Complete** to submit.

Use this approach when:

- The task involves decisions that need human judgment before being finalized
- The output affects downstream partners or external systems and errors are costly
- You're testing a new AI agent configuration and want to validate the results before going fully autonomous

1. Open the task you want to configure.
2. In the **Assigned to** field, add the AI agent.
3. In the same **Assigned to** field, also add the human reviewer.
    
    Both assignees show on the task. The order doesn't affect behavior. The agent always runs first.
4. Configure the task description, shared fields, and requested fields as you normally would for an AI agent task.
    
    Learn more in [Assign a Task to an AI Agent in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_assign_task_to_ai_agent.htm&release=264.0.0&type=5 "Assign a task to an AI agent in Regrello and provide the inputs needed for reliable completion.")
5. Save the blueprint.

#### See Also

- [Assign a Task to an AI Agent in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_assign_task_to_ai_agent.htm&release=264.0.0&type=5 "Assign a task to an AI agent in Regrello and provide the inputs needed for reliable completion.")
- [AI Agent Limits and Considerations in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_ai_agent_limits.htm&release=264.0.0&type=5 "Review AI agent limitations and considerations before assigning a task to an agent.")