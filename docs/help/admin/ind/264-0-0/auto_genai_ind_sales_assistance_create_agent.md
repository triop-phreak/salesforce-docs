---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 86e4e71f5713375f187ad503190daf9cc6a0b0a39cfe68f98dcc92db23626680
title: Create an Agent from an Agentforce Automotive Sales Concierge Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_genai_ind_sales_assistance_create_agent.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_genai_ind_sales_assistance_create_agent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d13b86e6a8a19a56dd750c3bc75ddfb69107c231ab78c894761bd777851be949
description: Use the Automotive Sales Concierge agent template to quickly build an agent that autonomously handles the sales life-cycle for vehicles and assets for customers.
products:
  - Automotive
release: "264"
---
# Create an Agent from an Agentforce Automotive Sales Concierge Template

Use the Automotive Sales Concierge agent template to quickly build an agent that autonomously handles the sales life-cycle for vehicles and assets for customers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Agentforce for Automotive add-on or included in Agentforce 1 Automotive Edition. Requires each user to have the Agentforce for Automotive add-on to access the action.</td></tr></tbody></table>

1. [Set up Einstein generative AI to get access to powerful generative AI features](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&language=en_US&type=5).
2. [Enable Agentforce](https://help.salesforce.com/s/articleView?id=ai.agent_setup_enable.htm&language=en_US&type=5).
3. [Create an Agent](https://help.salesforce.com/s/articleView?id=ai.service_agent_setup.htm&language=en_US&type=5) by using the Automotive Sales Concierge template and configure the settings according to your needs.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/images/icon_note.png)

Note Automotive Sales Concierge agent template and subagents are available only in the Legacy Agentforce Builder.

Launch an interaction with the agent directly from the customer’s Account page. When launched from there, the agent can intelligently pick up the context from the account record and immediately begin the sales process for that customer.

If the agent is initiated outside of an account page, it must first authenticate the account for the sales process to begin. This is done by requesting the customer's name, email, or phone number for identification. Once the account is identified, the agent will continue the sales process within the correct account context.