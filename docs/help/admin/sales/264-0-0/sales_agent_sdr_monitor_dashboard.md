---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fc2dbb479b3e7838717788ec74a34e9f87fc2bc9142d1c24fa289b700009b685
title: Get Insights with the Agent Analytics Engagement Dashboard
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/sales_agent_sdr_monitor_dashboard.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.sales_agent_sdr_monitor_dashboard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c7a5fce7fc92f8285b120dd007fece5f846997d1749e9a3bc2f4085d370d4eca
description: "The Agent Analytics Engagement dashboard helps you understand how effectively your agent performs and helps you to identify areas you can improve. There are two tabs on the Engagement dashboard: Overview and Agent Effectiveness."
products:
  - Sales Cloud
  - Agentforce
release: "264"
---
# Get Insights with the Agent Analytics Engagement Dashboard

The Agent Analytics Engagement dashboard helps you understand how effectively your agent performs and helps you to identify areas you can improve. There are two tabs on the Engagement dashboard: Overview and Agent Effectiveness.

## Overview Tab

In both tabs, you can filter by activation date, status, and outcome (1). Toggle between the Overview and Agent Effectiveness tabs to get a high-level or detailed view (2), and use the dropdown menu to see more details, such as the associated metrics, sharing the chart to Slack, or modifying the metric (3). In the chart, you can view details for engaged leads, non-engaged leads, and Opportunities (4).

![The Engagement Agent Analylics dashboard page with multiple charts displaying various agent analytics.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_agents-264-0-0-production-enus/1b427b8d-12f8-44b5-b3b1-3ffac869197d/sales_agents/images/SDR_Agent_Overview.png)

The Overview tab is designed to give you an at-a-glance view of your agent’s performance. For example, you can quickly see how many leads were assigned, how many leads were converted to opportunities, and the average deal size. See the following table for a list of KPIs.

 
| KPI | CALCULATION |
| --- | --- |
| Lead Assigned | The number of leads assigned via Lead Assignment Rules, which automatically route new leads based on specific criteria like company size. |
| Lead Conversion | The number of lead records transformed into into Account, Contact, and Opportunity records. |
| Average Deal Size (Currency) | This value is calculated by dividing total revenue from closed-won deals by the number of those deals. |
| Average Lead Conversion Time (Days) | The average time from when an Engagement agent makes their first contact with a lead to when that lead is converted to an opportunity. |
| Total Amount Closed Won (Currency) | The number of opportunities where the StageName is "Closed Won" summarized by amount. |
| Time to First Reply | The time between a prospect's inbound inquiry and the agent's first outbound response. |
| Engaged Leads | The number of leads that an Engagement agent is proactively interacting with to qualify and nurture. |
| Non-Engaged Leads | The number of leads that an Engagement agent did not engage. |
| Opportunities | The number of qualified leads converted to opportunites. |

## Agent Effectiveness Tab

The Agent Effectiveness is designed to give you a more detailed view of your agent’s performance so that you can modify settings for a better ROI.

 
| KPI | CALCULATION |
| --- | --- |
| Emails Sent | The total number of emails the agent sent to prospects based on rules you configured in Agent Builder |
| Email Replies from Leads | The total number of email replies from lead prospects. |
| Email Replies from Agent | The number of automatically drafted responses from the agent containing either a meeting link or a product-related answer. |
| Lead Reply Rate | Average rate at which leads replied to emails. |
| Average Time to First Reply | The average time between a prospect's inbound inquiry and the agent's first outbound response. |