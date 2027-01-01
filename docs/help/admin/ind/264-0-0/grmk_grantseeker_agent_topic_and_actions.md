---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2c7c44e54f98396d246add4d33cf87353002e724fcc019decd847e2949c7d99f
title: Grantseeker Assistance Subagent and Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/grmk_grantseeker_agent_topic_and_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.grmk_grantseeker_agent_topic_and_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 61a59bab4d8432635185d4e4bb5a9154550163e4a0f9277cb65edd62294ec27c
description: The Applicant and Grantseeker Support agent includes the Grantseeker Assistance subagent, related actions, and guardrail subagents. Use this information to help you deploy an agent that answers grantseeker questions directly on your Grantmaking Experience Cloud site.
products:
  - Nonprofit
  - Public Sector
release: "264"
---
# Grantseeker Assistance Subagent and Actions

The Applicant and Grantseeker Support agent includes the Grantseeker Assistance subagent, related actions, and guardrail subagents. Use this information to help you deploy an agent that answers grantseeker questions directly on your Grantmaking Experience Cloud site.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Nonprofit Cloud for Grantmaking and Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=ind.grmk_grantmaking_permission_sets.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Grantmaking. Then learn about how your product handles permissions and how to assign them.">View edition availability</a>.</td></tr></tbody></table>

Review the actions included in the Grantseeker Assistance subagent, and the related prompt templates that serve as reference actions.

  
| Action | Reference Action | Description |
| --- | --- | --- |
| Answer Questions from Document | Prompt Template: Answer Questions from Document | Answers questions about grant policies, procedures, eligibility criteria, or program information from one or more documents in the Agentforce Data Library. |
| Answer Questions with Knowledge | Prompt Template: Answer Questions with Knowledge | Answers questions about grant policies, procedures, eligibility criteria, or program information from Salesforce Knowledge articles. |

## Standard Subagents

In addition to the Grantseeker Assistance subagent, the agent includes preconfigured guardrail subagents that keep conversations on track.

Off Topic

Redirects the conversation when a grantseeker's request is unrelated to grants. This subagent guides users back to grant-related topics without answering off topic questions.

Ambiguous Question

Redirects the conversation when a grantseeker's request is too vague. This subagent prompts users to provide more specific details so that the agent can provide a helpful response.

## Applicant and Grantee Support Agent Conversation Flow

Here's how the agent uses these subagents and actions in a typical grantseeker conversation:

- When a grantseeker sends a message, the Agent Router evaluates the request and routes it to the appropriate subagent.
- If the request is grant-related, the router directs it to the Grantseeker Assistance subagent.
- The subagent calls the Answer Questions from Document action to search the Agentforce Data Library for relevant information in the uploaded grant documents.
- If the document search doesn't provide a sufficient answer, the subagent calls the Answer Questions with Knowledge action to search published Salesforce Knowledge articles.
- If neither action returns relevant information, the agent informs the grantseeker that it couldn't find an answer and directs them to contact the grants administrator for further assistance.
- If the request is unrelated to grants, the router directs it to the Off Topic subagent, which redirects the conversation back to grant-related topics.
- If the request is too vague, the router directs it to the Ambiguous Question subagent, which prompts the grantseeker to provide more specific details.

See the subagent instructions in Agentforce Studio to learn more about how and when the agent executes the actions.

Review the subagent, actions, and prompt templates for the Applicant and Grantee Support Agent. Use them as a reference to create your own agent artifacts and craft the perfect experience for your grantseekers. For example, customize the content sources the agent searches, the format of answers, or the conditions for redirecting off topic requests.

#### See Also

- [Agentforce Standard Asset Reference](https://help.salesforce.com/s/articleView?id=ai.copilot_ref.htm&language=en_US)
- [Agents and Data Usage](https://help.salesforce.com/s/articleView?id=ai.agent_data_usage.htm&language=en_US)