---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: deed81e21aae051143f676876338b49d1adfe8a6a3c501b655981d81f9628b34
title: Agentforce Service Agent Billing Modes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/service_agent_resolutions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.service_agent_resolutions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 809a205b31335a98181c440da6b3eaf1ac03a0c39453b01d8d1b669cbc429220
description: Agentforce Service agents can be metered by action or by resolution. Choose the option that best fits how your agent is used and how you prefer to budget.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Agentforce Service Agent Billing Modes

Agentforce Service agents can be metered by action or by resolution. Choose the option that best fits how your agent is used and how you prefer to budget.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and
              <strong>Developer</strong> Editions. Resolution-based billing requires Help Agent Resolutions,
              Agentforce Self-Service Login, or Agentforce Self-Service Member.
            </p>
            <p style="margin-bottom:0;">If you’re
              interested in resolution-based billing for Agentforce Service agents, contact your
              Salesforce Account Executive.</p>
          </td>

        </tr>
      </tbody>
    </table>

## Action-Based Billing

Action-based billing meters your agent for each action run in a session, whether the action is run deterministically (for example, in reasoning instructions) or during agent reasoning with an LLM. Your agent consumes Flex Credits per action. By default, Agentforce Service agents are metered by agent action. See [Flex Credits Billable Usage Types](https://help.salesforce.com/s/articleView?id=ai.usage_flex_credits.htm&release=264.0.0&type=5 "Using Agentforce and embedded AI features can impact credit consumption.").

## Resolution-Based Billing

Resolution-based billing meters your agent based on successful outcomes. Your agent consumes Flex Credits only when it resolves your customer’s question or request, no matter how many actions or tokens it uses along the way. An agent session is considered resolved or not, and resolved sessions are metered as a resolution. Whether a session is considered resolved is determined based on whether the end user provides positive, negative, or no feedback and whether the conversation is escalated to a representative.

Before you opt in to resolution-based billing, carefully review how resolutions are defined and incremented and plan for any design changes for your agent. It’s important to understand how and when to collect user feedback, how user feedback and escalations interact to determine whether a conversation is resolved, differences between Voice and text channels, and example scenarios. See [Flex Credits Billable Usage Types](https://help.salesforce.com/s/articleView?id=ai.usage_flex_credits.htm&release=264.0.0&type=5 "Using Agentforce and embedded AI features can impact credit consumption.") and [How Agentforce Help Agent is Billed](https://help.salesforce.com/s/articleView?id=service.help_agent_billing.htm&type=5&language=en_US).

If you’ve turned on Help Agent from Salesforce Go, when you turn on resolution-based billing for a Service agent, your agent is visible in the list view of the Help Agents tab of the Service Console. You can’t open or edit the agent with Quick Service Agent Configuration. See [View and Edit a Help Agent](https://help.salesforce.com/s/articleView?id=service.help_agent_edit.htm&type=5&language=en_US). You can use the Billing Resolution Analytics page to analyze your agent’s performance and resolution metrics. See [Analyze Help Agent Performance and Resolution Metrics](https://help.salesforce.com/s/articleView?id=service.help_agent_analyze_performance.htm&type=5&language=en_US).

## Choosing a Billing Mode

Review general guidance to help you decide which billing approach could be right for your business. This comparison isn’t exhaustive, and neither option guarantees cost savings. Choose the option that best fits how your agent is used and how you prefer to budget.

 
| Action-Based Billing | Resolution-Based Billing |
| --- | --- |
| Your agent's work doesn't always end in an outcome you can easily collect feedback on, such as routing requests or gathering information. | Your agent’s work results in one or more defined outcomes, so your agent can collect feedback on the result. |
| Your agent handles requests that take a few or a predictable number of actions to complete. | Your agent handles complex requests, especially requests that can take many actions to resolve. |
| You want your costs to reflect the work your agent does, and you're comfortable with a cost per conversation that varies. | You want to plan your budget around a set rate per resolution. |
| You want to start or stick with the default billing mode, with no extra setup. | You’re willing to opt in and customize your agent to collect feedback, such as prompting your customer for feedback before escalating to a rep. |

- **[Select a Billing Mode for Your Service Agent](https://help.salesforce.com/s/articleView?id=ai.service_agent_resolutions_select.htm&release=264.0.0&type=5)**  
    Manage whether your Agentforce Service agent is metered by action or resolution from its Agent Settings page, or you can modify your agent’s script. Your selection applies only to this agent and applies to all versions of the agent. Your changes apply when you activate your agent.

#### See Also

- [Agentforce Flex Credits Billable Usage Types](https://help.salesforce.com/s/articleView?id=ai.usage_flex_credits.htm&language=en_US)
- [About Digital Wallet](https://help.salesforce.com/s/articleView?id=xcloud.wallet_about.htm&language=en_US)
- [Agentforce Help Agent](https://help.salesforce.com/s/articleView?id=service.help_agent_setup.htm&language=en_US)