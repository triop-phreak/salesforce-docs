---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9f6c0b1e2ce4bc32fbc29626d35140c7eebc4135eef9e991bbd53c2e2f326931
title: Considerations for Automotive Sales Concierge for Customers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_genai_sales_conc_for_cust_agent_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_genai_sales_conc_for_cust_agent_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fe1a8895fac52048a47cb4de720de7462263a3dc84e80581e3b6775641736164
description: To use the Agentforce Automotive Sales Concierge for Customers agent, consider supported functionality, usage, limitations and allowances, limits, and other issues.
products:
  - Automotive
release: "264"
---
# Considerations for Automotive Sales Concierge for Customers

To use the Agentforce Automotive Sales Concierge for Customers agent, consider supported functionality, usage, limitations and allowances, limits, and other issues.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Agentforce for Automotive add-on or included in Agentforce 1 Automotive Edition. Requires each user to have the Agentforce for Automotive add-on to access the action.</td></tr></tbody></table>

## Language and Locale Support

The agent supports English (United States), en\_US.

## Large Language Model Support

Agent actions can make calls to other predefined LLMs. Bringing your own model isn't supported, but custom actions that execute prompt templates can use any Salesforce-managed model. For more information, see [Supported Large Language Models](https://help.salesforce.com/s/articleView?id=ai.generative_ai_large_language_model_support.htm&language=en_US&type=5).

## Einstein Trust Layer Service Support

The agent supports the Trust Layer services supported by the Agentforce Service Agent type.

## Billing Considerations for Agentforce

The subagents and actions for Automotive Sales Concierge for Customers are based on the Agentforce Service Agent type. Agentforce Service agents use generative AI to prompt executions and use Data Cloud to ingest, store, and process data. Use of Agentforce Service agents impacts the consumption of billing credits in these usage types. Before deployment, work with your Salesforce account team to confirm license availability and plan credit usage. For more information, see [Metering for Agentforce and Generative AI Usage](https://help.salesforce.com/s/articleView?id=ai.generative_ai_usage_metering_logic.htm&language=en_US&type=5) and [Considerations for Agentforce Service Agent](https://help.salesforce.com/s/articleView?id=ai.service_agent_considerations.htm&language=en_US&type=5).

## Limitations

- This agent works for only logged-in Customer Community Plus users. Set up Messaging for In-App and Web with credential-based user verification. For the channel, routing, and site-embed steps, see **Deploy Automotive Sales Concierge for Partners to Experience Cloud Site**, and adapt them for Customer Community Plus users.
- This agent requires the Industries: Sales Concierge For Experience Cloud org permission.
- Install and activate the Sales Concierge service process template, and clone the Sales Concierge flows, before customers can raise requests for quotes, appraisals, test rides, and complaints.
- When displaying results or generating opportunities, the Search Related Product And Parts agent action uses a fixed, default quantity. Configuring quantity selection by the user isn't supported.