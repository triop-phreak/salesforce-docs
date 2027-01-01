---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fa54b4ddba0391ddf0d41b0270cbe6643ef11ef2dd4e31c1bbb6d2a754809c38
title: Agentforce for Account Summarization
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_account_summarization_agentforce.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_account_summarization_agentforce.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 11a1d56106eebf73cb1b8ab2e396225d288773758629027c69dc42925aa3179b
description: Optimize visit-planning measures and improve provider engagement by leveraging the power of AI-generated summarization. Get real-time, data-driven insights and contextual information about an account's latest updates, historical interactions, and related records, tailored for the current user's assigned territory. Use natural language utterances to interact with persona-based agents in the intuitive and conversational Agent window to easily get account summaries on the go, on the web and on the iPad.
products:
  - Life Sciences
release: "264"
---
# Agentforce for Account Summarization

Optimize visit-planning measures and improve provider engagement by leveraging the power of AI-generated summarization. Get real-time, data-driven insights and contextual information about an account's latest updates, historical interactions, and related records, tailored for the current user's assigned territory. Use natural language utterances to interact with persona-based agents in the intuitive and conversational Agent window to easily get account summaries on the go, on the web and on the iPad.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud for Customer Engagement Add-on license, Agentforce for Life Sciences Cloud, Flex Credits Metering, Agentforce Employee Agent, Einstein GPT Platform, Einstein GPT Copilot, and Einstein GPT Prompt Builder. Also available with Einstein GPT Trust and Genie Data Platform Starter add-on licenses.</td></tr></tbody></table>

The Agentforce for Account Summarization solution consists of a topic, two actions, and a flow.

- The Pre Visit Planning topic helps the agent summarize provider records in the context of the user's territory by using the Generate Healthcare Provider Summary action and the Identify Records By Name action to identify the provider record and the territory of the user.
- The Pre Visit Planning topic also calls the Generate Account Summary flow which generates the account summary.

To tailor the Agentforce for Account Summarization solution to your specific needs, [customize](https://help.salesforce.com/s/articleView?id=ai.copilot_topics_edit.htm&type=5&language=en_US) the topic and [related actions](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_edit_reference.htm&type=5&language=en_US).

- **[Set Up Agentforce for Account Summarization](https://help.salesforce.com/s/articleView?id=ind.lsc_agent_account_summarization_setup.htm&release=264.0.0&type=5)**  
    To start using the Agentforce features, make sure you enable Einstein Setup, visit-specific topics and actions, and account summarization. Also verify that you have records set up in your org.
- **[Create an Agent for Account Summarization](https://help.salesforce.com/s/articleView?id=ind.lsc_agent_account_summarization_create_agent.htm&release=264.0.0&type=5)**  
    Provide key account managers, field sales agents, and medical science liaisons with intelligent agents who summarize information from multiple data points and offer key insights that support planning initiatives before a visit. Use predefined agent templates to configure agents that cater to the specific needs of personas in Life Sciences.
- **[Account Summarization Flows for Agentforce](https://help.salesforce.com/s/articleView?id=ind.lsc_agent_account_summarization_flows_agentforce.htm&release=264.0.0&type=5)**  
    The Generate Healthcare Provider Summary agent action invokes the Generate Account Summary flow, which determines if an existing summary record exists and if the existing summary record captures the latest updates in an account. If there are no summary records or if the account record has updates that haven't been summarized, the flow retrieves the latest summary details.
- **[Provide Access to Your Pre Visit Planning Agent](https://help.salesforce.com/s/articleView?id=ind.lsc_agent_account_summarization_provide_access.htm&release=264.0.0&type=5)**  
    To help users access the Pre Visit Planning agent, create a permission set with agent access enabled, and assign it to the user. Or, provide agent access to your user's current profile.