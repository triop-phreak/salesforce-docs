---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7d6577fe291fd4e9fb4d0d659a6c13354642a5fe06f0a65c8c2e5a9fcbf29727
title: Create an Agent from the Industries Sales Assistance Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_gen_ai_agentforce_create_industries_sales_assistance.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_gen_ai_agentforce_create_industries_sales_assistance.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c57f9c294efce415e5c24bdece4f167c7d6bba7342b9c148f7659ec73afe80b5
description: Use the Industries Sales Assistance template to easily identify distributors and manage the sales pipeline using natural language.
products:
  - Manufacturing
release: "264"
---
# Create an Agent from the Industries Sales Assistance Template

Use the Industries Sales Assistance template to easily identify distributors and manage the sales pipeline using natural language.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Agentforce for Manufacturing add-on license or included in Agentforce 1 Manufacturing Edition.</td></tr></tbody></table>

1. [Set up Einstein generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&language=en_US&type=5).
2. [Enable Agentforce](https://help.salesforce.com/s/articleView?id=ai.agent_setup_enable.htm&language=en_US&type=5).
3. Turn on Manufacturing Generative AI to access the agent template with prebuilt subagents and actions.
    1. From Setup, in the Quick Find box, enter Manufacturing Generative AI, and then select **Manufacturing Generative AI**.
    2. Turn on Manufacturing Generative AI.
4. [Create an Agent](https://help.salesforce.com/s/articleView?id=ai.service_agent_setup.htm&type=5&language=en_US) by using the Industries Sales Assistance template and configure the settings according to your needs.

You can start the interaction with the agent directly from the customer’s Account page. When launched from there, the agent can intelligently pick up the context from the account record and immediately begin the sales process for that customer.

If the agent is launched from a different page, it will first ask you to identify the customer by providing their name, email, or phone number. Once the account is identified, the agent will continue the sales process within the correct account context.

The agent can also be accessed in Slack via Agentforce. To engage the Industries Sales Concierge sub-agent, launch the agent in Slack and enter an utterance, such as "show me products manufactured by Acme Industries."