---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ece79d8a78c98b99b459817ac947445b260098fb1b6738c3683d6a6d027ad012
title: Considerations for Agentforce Pipeline Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/pipeline_mgmt_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.pipeline_mgmt_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7dff4dbf523f33a87c26dd5f855a087ec888e1ffec702f011a5fdba7b9101f24
description: Before you set up Agentforce Pipeline Management, keep these considerations in mind.
products:
  - Sales Cloud
  - Agentforce
release: "264"
---
# Considerations for Agentforce Pipeline Management

Before you set up Agentforce Pipeline Management, keep these considerations in mind.

### Required Editions

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_agents-264-0-0-production-enus/1b427b8d-12f8-44b5-b3b1-3ffac869197d/images/icon_important.png)

Important These considerations apply only to Pipeline Management set up before September 2026.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Agentforce for Sales or Agentforce for an Industry add-on, or included in Agentforce 1 Sales or an Industry Edition. Requires each user to have the Agentforce for Sales or Agentforce for an Industry add-on to access the actions.</td></tr></tbody></table>

## Consumption Billing

For orgs with an Agentforce for Sales, Service, or Industry add-on license, or orgs with Agentforce 1 Edition for Sales, Service, or Industry, this feature will not draw down credits where Customer makes less than 100 LLM gateway calls daily for each licensed Agentforce user. The 100 LLM gateway call limit is averaged across the entire org and doesn’t apply to each individual user. For example: 100 LLM gateway calls per day \* 10 users = 1000 cumulative LLM call limit per day. If total usage exceeds this limit, Salesforce reserves the right to apply Flex Credits towards the excess at the then-current multiplier. For more information on generative AI credit consumption, see [Metering for Agentforce and Generative AI Usage](https://help.salesforce.com/s/articleView?id=ai.generative_ai_usage_metering_logic.htm&type=5&language=en_US). Credits can still be consumed by data services in Data 360 and other related usage.

## Agent Suggestions

- The daily limit for field update suggestions is 8,000 large language model generation requests. When you use the standard Recommend Next Step for Opportunity and Recommend Stage for Opportunity prompt templates, Agentforce Pipeline Management can process up to 4,000 opportunities daily.
- The agent’s suggestions aren’t visible after 30 days.
- The Employee Agent Analytics dashboard doesn’t track metrics for opportunity field updates, but you can define a custom report type from the AiGenActionItemInfo object so that Pipeline Management users can create their own reports.
- If you connected the agent to Slack, users receive up to 15 Pipeline Management notifications in Slack per day. To change the limit, contact Salesforce Customer Support.
- If you set your agent to automatically update record fields instead of suggest updates, the automated updates are only visible to the owners of the record's associated opportunity.

## Data Sources

- When using the standard prompt templates, the field update suggestions that a user can see depends on their access to the data sources that were used to generate the suggestions.
    
    ![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_agents-264-0-0-production-enus/1b427b8d-12f8-44b5-b3b1-3ffac869197d/images/icon_warning.png)
    
    Warning When you use a custom prompt template for Pipeline Management, the agent can generate suggestions based on data that might be unavailable to sellers. Test your custom prompt template thoroughly to make sure that the output meets your expectations.
- The more detailed the information from a data source, the more specific the agent’s suggestions can be.
- The agent filters for notes created within the past 7 days. Then, it uses the most recently created or updated note in the past 24 hours to inform its suggestions.
- When Einstein Conversation Insights is enabled as a data source, the agent uses the most recent video or voice call from the past 24 hours that’s at least 5 minutes long to inform its suggestions.
- When emails are enabled as a data source, the agent evaluates the 50 most recent emails from the past 24 hours to inform its suggestions.

## Process Field Update Suggestions Flow

- The Process Field Update Suggestions flow runs only when a Sales agent is active.
- The flow includes all open opportunities with a close date within 90 days. To improve relevance, define filter conditions to pinpoint the opportunities to include in the agent’s work.
- Within the flow, the agent is added as an opportunity team member for each opportunity it works on. If you have custom Apex triggers that are set to run an action when an opportunity team member is created, determine if you want the action to fire when the agent is added as an opportunity team member.
- The agent has Read and Write access for the opportunities that it’s working on. If you restrict the agent’s access to Read Only, it can’t generate field update suggestions.
- If you want to use the flow for a custom agent, edit the Get Sales Management Agent Bot Record and the Get Sales Management Agent Bot Version elements to reference the details of the agent that you want to use, instead of the Sales agent.
- When a standard prompt template is called within the Process Field Update Suggestions flow and there’s no relevant email, call, or note data to generate suggestions, no further processing occurs. If a standard prompt template is called outside of the flow, such as through Prompt Builder or the Agentforce panel, processing occurs regardless of available data.
- You can’t clone or modify the Recommend Stage for Opportunity prompt template, but you can edit the opportunity stage descriptions used by the prompt template. In Salesforce Go, use the Pipeline Management section of the Agentforce for Sales page.

#### See Also

- [Flow Limits and Considerations](https://help.salesforce.com/s/articleView?id=platform.flow_considerations.htm&language=en_US)
- [Guidelines for Using Sync Email as Salesforce Activity](https://help.salesforce.com/s/articleView?language=en_US&id=sales.eac_email_activity.htm)