---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cd0c35a95e558a7b0dd9c51275131601a1ffbd927b156f9e1fdb47b802eea37f
title: Considerations for Participant Management Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/prog_case_mgmt_prog_mgmt_considerations_participant_management_agent.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_prog_mgmt_considerations_participant_management_agent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 60882d422bc597404a5754e8e287edd07f21ee55408347a29fe2a95d53e87b6b
description: To use Participant Management Agent, consider supported functionality, usage, limitations and allowances, limits, and other issues.
products:
  - Industry Solutions
  - Education
  - Nonprofit
  - Public Sector
release: "264"
---
# Considerations for Participant Management Agent

To use Participant Management Agent, consider supported functionality, usage, limitations and allowances, limits, and other issues.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with an Agentforce or Einstein for Sales, Service, Platform, or Industry add-on license, where Program Management is enabled. Requires each user to have the Agentforce or Einstein add-on to access the actions.</td></tr></tbody></table>

## Language and Locale Support

Participant Management Agent supports English in this locale.

 
| Locale | Code |
| --- | --- |
| English (United States) | en\_US |

## Large Language Model Support

Participant Management Agent supports OpenAI GPT-4o (GPT 4 Omni). See [Large Language Model Support](https://help.salesforce.com/s/articleView?id=ai.generative_ai_large_language_model_support.htm&language=en_US).

## Einstein Trust Layer Service Support

Participant Management Agent supports the Trust Layer services supported by the [Agentforce Employee Agent type](https://help.salesforce.com/s/articleView?id=ai.agent_employee_agent_considerations.htm&language=en_US&type=5).

## Usage Types Billed By Participant Management Agent

Participant Management Agent uses generative AI and Data 360 to ingest, store, and process data. You’re billed in these categories when you use the subagents and actions contained in the Participant Management Agent template. Before deployment, work with your Salesforce account team to confirm license availability and plan credit usage.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-program_case_management-264-0-0-production-enus/8f23355f-d41d-40a1-996a-f943fbf3e4d3/images/icon_tip.png)

Tip This feature has access to Digital Wallet, a free account management tool that offers near real-time consumption data for enabled products across your active contracts. Access Digital Wallet and start tracking your org’s usage. To learn more, see [About Digital Wallet](https://help.salesforce.com/s/articleView?id=xcloud.wallet_about.htm&language=en_US).

   
| Digital Wallet Card | Usage Type | Description | Notes |
| --- | --- | --- | --- |
| Flex Credits | Standard Action | Usage is determined by the number of standard agent actions. | See [Flex Credits Billable Usage Types](https://help.salesforce.com/s/articleView?id=ai.usage_flex_credits.htm&language=en_US) |

When you use Participant Management Agent, credits can be consumed in usage types on other consumption cards by related features such as [Agentforce Data Library or Audit and Feedback](https://help.salesforce.com/s/articleView?id=ai.generative_ai_audit_feedback_usage_types.htm&language=en_US).

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-program_case_management-264-0-0-production-enus/8f23355f-d41d-40a1-996a-f943fbf3e4d3/images/icon_important.png)

Important Logged-in users with the Unmetered User AI permissions don’t consume Flex Credits. See [Metering for Agentforce and Generative AI Usage](https://help.salesforce.com/s/articleView?id=ai.generative_ai_usage_metering_logic.htm&language=en_US).