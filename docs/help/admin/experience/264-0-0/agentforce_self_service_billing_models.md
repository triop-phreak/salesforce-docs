---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 277b2f105a47017064a34c1c2dc33f0b1a4181d4e3331237ad17715e50e9abe7
title: Agentforce Self-Service Billing Models
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/agentforce_self_service_billing_models.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.agentforce_self_service_billing_models.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 254b27644789f55e134bdcf93d3cc916593f8a74287758b3ee351decdbef86ee
description: Agentforce Self-Service offers resolution-based, login-based, and member-based billing models for customer self-service experiences. Use this information to understand how consumption is measured, which interactions are billable, and which billing model best fits your self-service deployment.
products:
  - Experiences
release: "264"
---
# Agentforce Self-Service Billing Models

Agentforce Self-Service offers resolution-based, login-based, and member-based billing models for customer self-service experiences. Use this information to understand how consumption is measured, which interactions are billable, and which billing model best fits your self-service deployment.

### Required Editions

Agentforce Self-Service supports self-service experiences across chat, portal, voice, and messaging channels. The billing model that you choose depends on how customers access self-service experiences, how frequently they interact with them, and whether users authenticate before engaging with the agent experience.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, Unlimited, and Developer Editions with Foundations or Agentforce 1 Editions. Access to some standard agent actions requires <a href="https://www.salesforce.com/agentforce/pricing/" target="_blank">additional add-on licenses</a>.</td></tr></tbody></table>

Agentforce Self-Service supports self-service experiences across chat, portal, voice, and messaging channels. The billing model that you choose depends on how customers access self-service experiences, how frequently they interact with them, and whether users authenticate before engaging with the agent experience.

## Considerations for Agentforce Self-Service Billing Models

Review these known limitations before you deploy Agentforce Self-Service billing models.

- Email isn't supported. Resolution-based billing doesn't apply to email interactions. Email isn't covered by Agentforce Self-Service licenses.
- Agentforce custom actions that call Data Cloud aren't supported. Custom actions that make Data Cloud calls aren't metered under the Help Agent Resolutions usage type.
- Agent actions of type Prompt Template aren't supported. Prompt Template-based agent actions aren't metered under the Help Agent Resolutions usage type.
- Proactive scenarios aren't supported. Proactive engagement scenarios aren't metered under the Help Agent Resolutions usage type.
- Timeline component (Data Cloud calls) isn't supported. Data Cloud calls made through the Timeline component aren't metered under the Help Agent Resolutions usage type.
- LLM calls through agent actions aren't supported. An agent action can internally call the LLM gateway. This call differs from LLM calls made by the Agentforce reasoner or planner, and it isn't metered under the Help Agent Resolutions usage type.

## When to Use Each Billing Model

Choose the billing model that aligns with your self-service experience.

   
| Billing Model | License | Best For | Available On |
| --- | --- | --- | --- |
| Resolution-Based Billing | Agentforce Self-Service Resolutions | Guest users who interact with the help agent chat, voice, or messaging channels | Enhanced Chat, Web Chat, Agentforce Service Portal, Voice, and supported messaging channels |
| Login-Based Billing | Agentforce Self-Service Login | Users requiring an authenticated portal experience that goes beyond a guest portal. Ideal for supporting a large volume of infrequent users. | Agentforce Service Portal |
| Member-Based Billing | Agentforce Self-Service Member | Users requiring an authenticated portal experience that goes beyond a guest portal. Ideal for users who frequently access a portal. | Agentforce Service Portal |

Salesforce Digital Wallet tracks consumption for all billing models. Consumption is recorded only when a billable event occurs.

## Resolution-Based Billing

Agentforce Self-Service Resolutions is designed for self-service interactions across supported channels. Resolution-based billing is part of Agentforce Flex billing and uses Flex Credits to track consumption. The Agentforce Help Agent uses an outcome-based pricing model. You're charged only when the agent successfully resolves a customer inquiry or request. Billing consumption is calculated based on the total number of successful resolutions across your deployment channels and tracked using [Flex Credits](https://help.salesforce.com/s/articleView?id=ai.usage_flex_credits.htm&type=5&language=en_US). Salesforce uses deterministic billing criteria rather than semantic interpretation of conversation quality, providing predictable and auditable billing outcomes.

## Billable Resolutions

A Help Agent session qualifies as a Resolution when it meets these conditions:

- Includes at least two turns of messages between the user and agent (not abandoned)
- The final feedback from the user isn't explicitly negative
- The conversation concludes without the user escalating to a human agent, or the final feedback is explicitly positive

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note Sessions that don't meet the criteria above are considered unresolved and aren't billed.

When a session is successfully resolved, any Agentforce actions or Data 360 queries run during that interaction are included and aren't billed separately.

## Feedback and Resolution

User feedback is a primary signal in determining whether a Help Agent session counts as a Resolution. When a user gives explicit feedback during a session, that feedback determines whether the session is Resolved.

- If the user's last feedback is positive, the session is Resolved and consumes a Resolution, even if the user requests escalation.
- If the user's last feedback is negative, the session is Unresolved and doesn't consume a Resolution, even when escalation isn't requested.
- If the user gives no feedback, escalation determines the outcome. A session that isn't escalated to a human agent is Resolved. A session that escalates to a human agent is Unresolved.

Final feedback takes precedence. If a user gives more than one feedback signal in a session, only the final signal counts toward the resolution.

## Feedback capture scenarios

The Help Agent captures feedback in three scenarios.

  
| Scenario | When the agent asks for feedback | Availability |
| --- | --- | --- |
| User-initiated | The user explicitly asks to give feedback, such as "I want to give feedback." | Available by default. The Feedback Manager subagent handles the request. |
| Pre-escalation | The agent asks for feedback right before it transfers the user to a human agent. If the response is ambiguous, escalation still proceeds. | Available by default. The Escalation with Feedback subagent handles the feedback. |
| Post-task completion | The agent asks whether the user is satisfied after a task finishes, such as case creation, case retrieval, or a knowledge answer. | Requires manual configuration in your subagents. |
|   |   |   |

## Abandoned Sessions

Abandoned sessions aren't billed. A session is considered abandoned when the conversation ends before meaningful engagement occurs. To qualify as engaged, the interaction must include:

- At least two user messages.
- At least two agent responses beyond the initial welcome message.

## Escalated Sessions

An escalation occurs when the Help Agent transfers the interaction to a human-assisted process, such as:

- Transferring the user to a human agent.
- Creating a case for human follow-up through an escalation flow.
- Initiating another escalation handoff.

Sessions that escalate aren't billed as Resolutions. If a case is created as part of a standard service process and not through an escalation flow, the interaction can still qualify for Resolution-based billing.

## Session Duration

Agentforce Self-Service evaluates resolution-based billing at the end of a session window.

For text-based channels, session duration is configurable and defaults to 2 hours. If a user resumes the conversation after the session window expires, a new session begins and is evaluated independently.

## Login-Based Billing

Agentforce Self-Service Login is designed for authenticated users who access the Agentforce Service Portal. Consumption is tracked as login events in Salesforce Digital Wallet. A user who signs in multiple times during the same day counts as a single login.

Unlike resolution-based billing, login-based billing doesn't evaluate conversation outcomes. Consumption is based on authenticated access to the self-service experience. Use Agentforce Self-Service Login when users access self-service periodically and benefit from a personalized portal experience.

Key differences with agentic logins:  
| Feature |   |
| --- | --- |
| Setup & tracking | Managed in Salesforce Digital Wallet. Tracked as a usage type on the Flex Credits card. For more information, see [Flex Credits](https://help.salesforce.com/s/articleView?id=ai.usage_flex_credits.htm&type=5&language=en_US). |
| Consumption model | True consumption: Entitlements accumulate across the contract length rather than resetting annually. |

For information about login-based licensing concepts, daily login usage, and license allocation, see [Experience Cloud User Licenses](https://help.salesforce.com/s/articleView?id=platform.users_license_types_communities.htm&type=5&language=en_US).

## Member-Based Billing

Agentforce Self-Service Member is designed for authenticated users who access self-service frequently.

Consumption is tracked as member subscriptions rather than login events. Users can access Agentforce Service Portal experiences throughout their subscription period without consuming daily login events.

Unlike resolution-based billing, member-based billing doesn't evaluate conversation outcomes. Use Agentforce Self-Service Member when users require ongoing or high-frequency access to self-service experiences.

For information about member-based licensing concepts and license assignment, see [Experience Cloud User Licenses](https://help.salesforce.com/s/articleView?id=platform.users_license_types_communities.htm&type=5&language=en_US).

## Included Capabilities

Included capabilities can include:

- Agentforce Self-Service conversations
- Knowledge retrieval experiences
- Agentforce actions
- Personalization experiences
- Self-service portal experiences
- Supported messaging and communication channels, depending on the billing model and purchased entitlements

For information about channel availability and licensing requirements, contact your Salesforce account executive. These runtime activities are included and aren't metered separately:

- Data Cloud runtime queries used for knowledge retrieval and personalization
- Agentforce standard actions
- Agentforce custom actions

For information about product consumption and usage tracking, see, [About Digital Wallet](https://help.salesforce.com/s/articleView?id=xcloud.wallet_about.htm&type=5&language=en_US)

## Activities That Don't Trigger Billing

- Landing on a portal page without interacting with the agent.
- Viewing AI-generated content without starting a conversation.
- Browsing or navigating static content.
- Expanding Dynamic Q&A content without engaging in a conversation.
- Consuming content without interacting with the self-service agent experience.

Billing begins only when a user actively engages in a conversational interaction with the agent.

## Example Billing Scenarios

## Guest User Resolves an Issue

A customer visits a public support site and interacts with Agentforce Self-Service through web chat. The customer receives an answer and leaves the conversation without escalation. If the interaction meets the Resolution criteria, the session is billed as one Resolution.

## Authenticated User Accesses a Portal

A customer logs in to Agentforce Service Portal multiple times during a single day. With login-based billing, the customer's activity counts as one login for that day.

## Frequent Portal User

A customer with a member subscription accesses the portal throughout the month. The customer's usage is covered by the member subscription and isn't tracked as daily logins.

## Monitor Consumption

Salesforce Digital Wallet tracks consumption across Agentforce Self-Service billing models. Consumption is tracked as:

- Resolutions for resolution-based billing. Resolutions are tracked as a usage type on the Flex Credits card in Salesforce Digital Wallet.
- Login events for login-based billing.
- Member subscriptions for member-based billing.

For resolution-based billing, Salesforce evaluates whether a Resolution occurred when the session window ends.

To monitor usage, remaining entitlements, and consumption trends, see [Service Cloud Billable Usage Types](https://help.salesforce.com/s/articleView?id=service.service_cloud_billable_usage_types.htm&type=5&language=en_US) and [Monitor Usage for Consumption-Based Products in Digital Wallet](https://help.salesforce.com/s/articleView?id=xcloud.wallet_monitor_usage.htm&type=5&language=en_US).

#### See Also

- [Digital Wallet-Enabled Consumption-Based Products](https://help.salesforce.com/s/articleView?id=xcloud.wallet_enabled_products_rate_cards.htm&language=en_US)
- [Service Cloud Billable Usage Types](https://help.salesforce.com/s/articleView?id=service.service_cloud_billable_usage_types.htm&language=en_US)
- [Flex Credits Billable Usage Types](https://help.salesforce.com/s/articleView?id=ai.usage_flex_credits.htm&language=en_US)
- [Einstein Trust Layer Region and Language Support](https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_lang_region.htm&language=en_US)