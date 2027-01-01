---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9bc23a76fa90a5130a25d7f047d9117b9bf04e95af7189da8d23104f4fc031ea
title: FinServ Package Financial Advisor Assistance (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_agents_finserv_fin_advisor_asst_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_agents_finserv_fin_advisor_asst_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5cc957bbb494b4204e58b1d36226a886f595f8251d2a11634e58c49a8542b7af
description: Bring the power of assistive and autonomous AI agents to your wealth management client interactions with Agentforce. Agentforce is a trusted, intelligent conversational AI Assistance to help your wealth advisors effortlessly handle wealth management tasks. Agentforce Agents are goal-oriented AI Assistance that help you automate repetitive tasks. They help you summarize client financial goals, provide portfolio performance, and track life events and meeting tasks. Agents use subagents, actions, the reasoning engine, and large language models (LLM) to understand requests, make decisions, generate responses, and perform actions. FinServ Package Financial Advisor Assistance contains a library of standard subagents and actions specific to wealth advisors business use cases.
products:
  - Financial Services
release: "264"
---
# FinServ Package Financial Advisor Assistance (Managed Package)

Bring the power of assistive and autonomous AI agents to your wealth management client interactions with Agentforce. Agentforce is a trusted, intelligent conversational AI Assistance to help your wealth advisors effortlessly handle wealth management tasks. Agentforce Agents are goal-oriented AI Assistance that help you automate repetitive tasks. They help you summarize client financial goals, provide portfolio performance, and track life events and meeting tasks. Agents use subagents, actions, the reasoning engine, and large language models (LLM) to understand requests, make decisions, generate responses, and perform actions. FinServ Package Financial Advisor Assistance contains a library of standard subagents and actions specific to wealth advisors business use cases.

### Required Editions

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_important.png)

Important This feature is available in Salesforce orgs that have installed the Financial Services Cloud managed package. This is different from the [Data Cloud for Financial Services Cloud Standard Objects](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_data_cloud_fsc_core_objects.htm&language=en_US) feature, which can be accessed without installing the managed package.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note

Before you start, confirm that the Financial Services Cloud (FSC) package is installed and person accounts are configured.

  
| Agent Action | Reference Action Type & Name | Description |
| --- | --- | --- |
| [Identify by Record Name](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_identify_record_by_name.htm&language=en_US&type=5) | Standard Action: IdentifyRecordByName | Searches for Salesforce records by name and returns a list of matching record IDs. |
| [FinServ Package Summarize Financial Details](https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_finserv_package_summarize_financial_details.htm&language=en_US&type=5) | Prompt Template: FinServ Package Summarize Financial Details | The Summarize Financial Details action provides wealth advisors with a real-time summary of a household and person account’s financial profile within Salesforce Financial Services Cloud. |
| [FinServ Package Summarize Financial Goals](https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_finserv_package_summarize_goals.htm&language=en_US&type=5) | Prompt Template: FinServ Package Summarize Financial Goals | The Summarize Financial Goals action finds and retrieves financial goals records based on user input. This action provides a real-time summary of a household and person account’s financial goals within Salesforce Financial Services Cloud. |
| [FinServ Package Summarize Portfolio Performance](https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_finserv_package_summarize_portfolio.htm&language=en_US&type=5) | Prompte Template: FinServ Package Summarize Portfolio Performance | Prompt template. Provide wealth advisors with real-time summary of an account’s financial profile within Salesforce Financial Services Cloud. |
| [FinServ Package Get Client Life Events](https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_finserv_package_get_life_events.htm&language=en_US&type=5) | Flow: FinServ Package Get Client Life Events | The Get Client Life Events action provides wealth advisors with a list of past and upcoming life events within Salesforce Financial Services Cloud. |
| [FinServ Package Create Financial Goal](https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_finserv_package_create_goal.htm&language=en_US&type=5) | Flow: FinServ Package Create Financial Goal | Collect the account ID, status, type, target value, target date and name. Create a financial goal for the account. |
| [FinServ Package Create Life Event](https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_finserv_package_create_life_event.htm&language=en_US&type=5) | Flow: FinServ Package Create Life Event | Collect the account ID, name, date and type. Create a life event related to the account. |
| [FinServ Package Extract Financial Goals](https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_finserv_package_extract_goal.htm&language=en_US&type=5) | Prompt Template: FinServ Package Extract Financial Goals | Extract financial goals from meeting notes. Identify financial goals, types, statuses, target values, and target dates for wealth management advisors. |
| [FinServ Package Extract Life Events](https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_finserv_package_extract_life_events.htm&language=en_US&type=5) | Prompte Template: FinServ Package Extract Person Life Events | Extract life events from meeting notes. Identify life events, types, and dates for wealth management advisors. |
| [FinServ Package Structure Financial Advisor Meeting Notes](https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_finserv_package_structure_meeting_notes.htm&language=en_US&type=5) | Prompte Template: FinServ Package Structure Financial Advisor Meeting Notes | Structure and organize meeting notes. Identify the key client details, needs, concerns, and next steps for a follow-up meeting. |

- **[Set Up FinServ Package Financial Advisor Assistance (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.fsc_agents_finserv_fin_advisor_asst_setup.htm&release=264.0.0&type=5)**  
    Assign permissions, confirm Financial Services Managed Package is installed, install Unmanaged Package.
- **[Create an Agent from the Agentforce FinServ Package Financial Advisor Assistance Template (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.fsc_agents_finserv_fin_advisor_asst_create_agent.htm&release=264.0.0&type=5)**  
    Streamline client engagement with the FinServ Package Financial Advisor Assistance agent. The agent provides wealth advisors with quick access to client summary insights that include portfolio performance, financial goals, life events, and more.
- **[FinServ Package Financial Advisor Assistance Subagent Reference (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.fsc_agents_finserv_fin_advisor_asst_topic_overview.htm&release=264.0.0&type=5)**  
    A subagent defines an agent's range of capabilities for a particular job to be done. Subagents help agents identify the types of user requests, determine the scope of requests, make decisions, and perform actions. Financial Advisor Assistance contains a library of subagents designed for financial advisors to help customers.