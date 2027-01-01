---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e3ad7b3d3aeedbe3b7ce75e585d66ff8adddf98c128cab3e451fc25b52a3a0f0
title: Financial Advisor Assistance (Standard Objects)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_agent_financial_advisor_assistance.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_agent_financial_advisor_assistance.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 40c9a27e4e6d2484737f745fbeda8be64c75b6f087b1e8f7406e66298d3a3ed2
description: Bring the power of assistive and autonomous AI agents to your wealth management client interactions with Agentforce. Agentforce is a trusted, intelligent conversational AI Assistance to help your wealth advisors effortlessly handle wealth management tasks. Agentforce Agents are goal-oriented AI Assistance that help you automate repetitive tasks. They help you summarize client financial plans and goals, provide portfolio performance, analyze current and target allocations, and track life events and meeting tasks. Agents use subagents, actions, the reasoning engine, and large language models (LLM) to understand requests, make decisions, generate responses, and perform actions. Financial Advisor Assistance contains a library of standard topics and actions specific to wealth advisors business use cases.
products:
  - Financial Services
release: "264"
---
# Financial Advisor Assistance (Standard Objects)

Bring the power of assistive and autonomous AI agents to your wealth management client interactions with Agentforce. Agentforce is a trusted, intelligent conversational AI Assistance to help your wealth advisors effortlessly handle wealth management tasks. Agentforce Agents are goal-oriented AI Assistance that help you automate repetitive tasks. They help you summarize client financial plans and goals, provide portfolio performance, analyze current and target allocations, and track life events and meeting tasks. Agents use subagents, actions, the reasoning engine, and large language models (LLM) to understand requests, make decisions, generate responses, and perform actions. Financial Advisor Assistance contains a library of standard topics and actions specific to wealth advisors business use cases.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note Financial Advisor Assistance agents are available to Salesforce users with the UniversalCreditMetering, AgentforceEmployeeAgentAddOn, and EinsteinForFinancialServicesAddOn.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_important.png)

Important This feature uses [Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai.htm&language=en_US) and may consume Einstein Requests or Flex Credits or Customer Data Cloud Requests. [Einstein Generative AI Features](https://help.salesforce.com/s/articleView?id=ai.generative_ai_solutions.htm&language=en_US) and **Data 360** are provided on a separate infrastructure with different security protections and physical hosting locations than the Services. See [Salesforce Trust and Compliance Documentation](https://www.salesforce.com/company/legal/trust-and-compliance-documentation/).

  
| Agent Action | Reference Action Type & Name | Description |
| --- | --- | --- |
| [Create Record Alerts](https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_create_record_alerts.htm&language=en_US&type=5) | Flow: Create Record Alert | Collect the account ID, start date, description, and subject. Create a record alert for the account. |
| [Create or Update Agenda Draft](https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_create_update_agenda_draft.htm&language=en_US&type=5) | Flow: Create or Update Agenda Draft | Collect the note ID and agenda draft. Create or update the agenda draft. |
| [Get Client Life Events](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_fsc_get_life_events.htm&language=en_US&type=5) | Flow: Standard FSC: Get Recent and Upcoming Events | The Get Client Life Events action provide wealth advisors with a list of past and upcoming life events within Salesforce Financial Services Cloud. |
| [Identify by Record Name](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_identify_record_by_name.htm&language=en_US&type=5) | Standard Action | Searches for Salesforce records by name and returns a list of matching record IDs. |
| [Review Asset Allocation](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_fsc_review_asset_allocation.htm&language=en_US&type=5) | Prompt Template: Summarize Target Allocation | The Review Asset Allocation action provides wealth advisors with a comparison of an account’s current portfolio asset allocation with their target allocation. |
| [Summarize Account Record Alerts](https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_summarize_account_record_alerts.htm&language=en_US&type=5) | Prompt Template: Summarize Account Record Alerts | Provide wealth advisors with a real-time summary of an account's record alerts within Salesforce Financial Services Cloud. |
| [Summarize Account Financial Details](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_fsc_summarize_portfolio.htm&language=en_US&type=5) | Prompt Template: Gain and Loss Summary for Securities Holdings | The Summarize Portfolio Performance action provides wealth advisors with a summary of an account’s portfolio performance within Salesforce Financial Services Cloud. |
| [Summarize Agenda Drafts](https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_summarize_agenda_drafts.htm&language=en_US&type=5) | Prompt Template: Summarize Agenda Drafts | Summarize agenda drafts for client meetings. |
| [Summarize Financial Plans and Goals](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_fsc_summarize_plans_goals.htm&language=en_US&type=5) | Prompt Template: Client Financial Plans and Goals Progress | The Summarize Financial Plans and Goals action finds and retrieves financial plans and financial goals records based on user input and specific conditions such as field values. This action identifies the correct records and object. |
| [Summarize Household Financial Details](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_fsc_summarize_household_financial.htm&language=en_US&type=5) | Prompt Template: Client Profile Summary for Household | The Summarize Household Financial Details action provides wealth advisors with a real-time summary of a household’s financial profile within Salesforce Financial Services Cloud. |
| [Summarize Portfolio Performance](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_fsc_summarize_portfolio.htm&language=en_US&type=5) | Prompt Template: Gain and Loss Summary for Securities Holdings | The Summarize Portfolio Performance action provides wealth advisors with a summary of an account’s portfolio performance within Salesforce Financial Services Cloud. |
| [Create Action Plan Item](https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_create_action_plan_item.htm&language=en_US&type=5) | Flow: Create Action Plan Item | Create an action plan for a client. When available, use the meeting notes. |
| [Create Action Plan](https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_create_action_plan.htm&language=en_US&type=5) | Flow: Create Action Plan | Create an action plan item for an action plan. Enter the item name, status, priority, and due date. |
| [Create Financial Goal](https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_create_financial_goal.htm&language=en_US&type=5) | Flow: Create Financial Goal | Collect the account ID, start date, status, type, target amount, priority, target date, and name. Create a financial goal for the account. |
| [Create Financial Plan](https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_create_financial_plan.htm&language=en_US&type=5) | Flow: Create Financial Plan | Collect the account ID, name, start date, status, and type. Create a financial plan related to the account. |
| [Create Interest Tag](https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_create_interest_tag.htm&language=en_US&type=5) | Prompt Template: Create Interest Tag | Extract interest tags from the meeting notes. Show the extracted interest tags to wealth management advisor, who can then select the interest tags to create. |
| [Create Person Life Event](https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_create_person_life_event.htm&language=en_US&type=5) | Flow: Create Person Life Event | Collect the account ID, name, date, and type. Create a person life event related to the account. |
| [Extract Action Plans](https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_extract_action_plans.htm&language=en_US&type=5) | Prompt Template: Extract Action Plans | Extract action plans from meeting notes. Identify one or more action plans, statuses, and start dates for wealth management advisors. |
| [Extract Financial Goals](https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_extract_financial_goals.htm&language=en_US&type=5) | Prompt Template: Extract Financial Goals | Extract financial goals from meeting notes. Identify financial goals, types, statuses, priorities, start dates, target amounts, and target dates for wealth management advisors. |
| [Extract Financial Plans](https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_extract_financial_plans.htm&language=en_US&type=5) | Prompt Template: Extract Financial Plans | Extract financial plans from meeting notes. Identify financial plans, types, statuses, priorities, start dates, target amounts, and target dates for wealth management advisors. |
| [Extract Person Life Events](https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_extract_person_life_events.htm&language=en_US&type=5) | Prompt Template: Extract Person Life Events | Extract person life events from meeting notes. Identify life events, types, and dates for wealth management advisors. |
| [Structure Financial Advisor Meeting Notes](https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_structure_meeting_notes.htm&language=en_US&type=5) | Prompt Template: Structure Financial Advisor Meeting Notes | Structure and organize meeting notes. Identify the key client details, needs, concerns, and next steps for a follow-up meeting. |

- **[Set Up Financial Advisor Assistance](https://help.salesforce.com/s/articleView?id=ind.fsc_agent_financial_advisor_assistance_setup.htm&release=264.0.0&type=5)**  
    Assign permissions, turn on Wealth Agent and Financial Account Management Standard Objects settings, and set up group membership.
- **[Create an Agent from the Agentforce Financial Advisor Assistance Template](https://help.salesforce.com/s/articleView?id=ind.fsc_agent_financial_advisor_assistance_create_from_template.htm&release=264.0.0&type=5)**  
    Streamline client engagement with the Financial Advisor Assistance agent. The agent provides wealth advisors with quick access to client summary insights that include portfolio performance, financial goals, life events, financial plans, and more.
- **[Financial Advisor Assistance Subagent Reference](https://help.salesforce.com/s/articleView?id=ind.fsc_agents_financial_advisor_topic_reference.htm&release=264.0.0&type=5)**  
    A subagent defines an agent's range of capabilities for a particular job to be done. Subagents help agents identify the types of user requests, determine the scope of requests, make decisions, and perform actions. Financial Advisor Assistance contains a library of standard subagents designed for financial advisors to help customers.
- **[Work with Your Financial Advisor Assistance Agent](https://help.salesforce.com/s/articleView?id=ind.fsc_agent_financial_advisor_assistance_work_with_agents.htm&release=264.0.0&type=5)**  
    Use the Agentforce for Financial Services: Financial Advisor Assistance agent to create a summary of a client's financial accounts, plans, goals, and other household details.