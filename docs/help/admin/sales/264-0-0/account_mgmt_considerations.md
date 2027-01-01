---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dc11714b5d16b45b2c38d761e425fce7bec8a6daf124243f90332c601b6bb969
title: Considerations for Agentforce Account Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/account_mgmt_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.account_mgmt_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f3563de1c1052de0acce88a798fdaf39c9aa96a728ce3358584bd1ff9da9a426
description: Before you use Agentforce Account Management, keep these considerations in mind.
products:
  - Sales Cloud
  - Agentforce
release: "264"
---
# Considerations for Agentforce Account Management

Before you use Agentforce Account Management, keep these considerations in mind.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Agentforce for Sales or Agentforce for an Industry add-on, or included in Agentforce 1 Sales or an Industry Edition. Requires each user to have the Agentforce for Sales or Agentforce for an Industry add-on to access the actions.</td></tr></tbody></table>

## Agent Template

Agentforce Account Management uses the Sales Agent template, and it inherits the same supported functionality, usage, limitations, allowances, limits, and other issues. See [Considerations for Agentforce Sales Management](https://help.salesforce.com/s/articleView?id=sales.sales_agent_sales_mgmt_considerations.htm&release=264.0.0&type=5 "To use Agentforce Sales Management and the Sales Agent template, consider the supported functionality, usage, limitations, allowances, limits, and other issues.").

## Consumption Billing

- When users have the [Unmetered User Based AI permission](https://help.salesforce.com/s/articleView?id=ai.generative_ai_usage_unmetered_considerations.htm&language=en_US) assigned, Agentforce Account Management billing is unmetered. To make sure that billing is unmetered, confirm that the Unmetered User Based AI permission set is granted System Permissions. And, assign this permission to all agents and users who use the feature.
- When users don’t have the Unmetered User Based AI permission assigned, Agentforce Account Management consumes Flex credits.

## Account Research, Summaries, and Insights

- To generate accurate summaries and insights, make sure that standard account fields, such as Type, Industry, Revenue, and Employees, contain data.
- To generate insights from voice and video calls, turn on Einstein Conversation Insights. The agent analyzes the most recent voice and video calls from the last 30 days that are longer than 5 minutes.
- To analyze and summarize emails, turn on Einstein Activity Capture. The agent analyzes the 25 most recent emails from the last 30 days.
- The agent uses content notes created in the last 30 days to inform its responses.
- Research, summaries, and other content that the agent generates in the Agentforce panel aren’t saved in Salesforce.
- If the Account or Account Plan object has field-level security, the agent user automatically has permission to access standard fields on these objects.
- If you want the agent to use data in a custom field, assign the agent user permission to access the custom field.
- The agent-generated content that a user can view depends on the user’s access to the data sources used to generate the content.

## Account Field Updates

- You can’t modify the Suggest Field Update prompt template, but you can customize the output instructions for each field.
- Field update notifications aren’t available in Slack for Account Management. The Slack configuration for Account Management only allows sellers to invoke conversations with the Sales Agent within Slack for account research.

## Limits

- Agentforce Account Management doesn’t fully support account hierarchies.
- Agentforce Account Management doesn’t fully support person accounts.
- Agentforce Account Management doesn’t use custom objects as agent activity sources.
- The Sales agent uses only emails that are stored as EmailMessage records. Emails that aren’t EmailMessage records don’t inform the agent’s responses.

#### See Also

- [Agentforce and Generative AI Usage and Billing](https://help.salesforce.com/s/articleView?id=ai.generative_ai_usage.htm&language=en_US)
- [Considerations for Unmetered Agentforce Usage](https://help.salesforce.com/s/articleView?id=ai.generative_ai_usage_unmetered_considerations.htm&language=en_US)