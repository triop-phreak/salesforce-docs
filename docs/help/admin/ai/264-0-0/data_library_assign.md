---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9df1ae085079cd0524efc976367abccfe7a683835d569e913a29a74492b1b0d6
title: Connect Data Libraries to Agents
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/data_library_assign.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.data_library_assign.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1cb71be6c15263b60142d421999227d1781f2b0fcf9730745c6205739c85f03b
description: Improve your agent's response accuracy and personalize answers with trusted data sources via Agentforce Data Library. You can connect agents to your data using the Answer Questions with Knowledge action or retriever actions.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Connect Data Libraries to Agents

Improve your agent's response accuracy and personalize answers with trusted data sources via Agentforce Data Library. You can connect agents to your data using the Answer Questions with Knowledge action or retriever actions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Einstein for Platform or Einstein or Agentforce for Sales or Service add-on, or Agentforce Foundations</td></tr></tbody></table>

To use Agentforce Data Libraries, you must have Data 360 [set up](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_provision.htm&language=en_US&type=5). Data libraries consume Data 360 credits.

The Answer Questions with Knowledge action uses a prompt template to deliver structured, citation-rich responses grounded in a specific data library. This is ideal when you want clean, preformatted answers to user queries. Or use retriever actions to get targeted access to the right data at the right time across subagents and workflows. You can add multiple retriever actions to an agent, giving you the ability to tailor the data available to your agent for each task.

- **[Use the Answer Questions with Knowledge Action](https://help.salesforce.com/s/articleView?id=ai.agent_setup_data_sources.htm&release=264.0.0&type=5)**  
    Connect your agent to a data library for well-formatted, structured answers with citations. This action uses a pre-formatted prompt template and is ideal when you want clean, sourced responses to user queries.
- **[Use a Retriever Action](https://help.salesforce.com/s/articleView?id=ai.data_library_retriever_action.htm&release=264.0.0&type=5)**  
    Give your agents flexible, targeted access to the right data at the right time. Retriever actions let agents tap into multiple data libraries within a single workflow. Attach multiple actions to each subagent and customize them with your own instructions to fine-tune data usage.