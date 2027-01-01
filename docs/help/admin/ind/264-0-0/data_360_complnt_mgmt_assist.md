---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 310142c05897e981a6a1897de940ffc998156a72a6a1a707d1366148df457752
title: Data 360 for Complaint Management Assistance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/data_360_complnt_mgmt_assist.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.data_360_complnt_mgmt_assist.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 902ff8e60df0c8950ee81e480fd299915dc9d1323f41d25c3ffbc5862a3bc5b6
description: Understand how Data 360 powers Complaint Management Assistance by grounding the agent in your historical complaint records.
products:
  - Financial Services
release: "264"
---
# Data 360 for Complaint Management Assistance

Understand how Data 360 powers Complaint Management Assistance by grounding the agent in your historical complaint records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions with the Agentforce for Financial Services add-on license or included in Agentforce 1 Financial Services Edition. Requires each user to have the Agentforce for Financial Services add-on to access the action.</td></tr></tbody></table>

Data 360 serves as the knowledge base for the Complaint Management Assistance agent. Rather than relying on external models, the agent uses your structured complaint data to ground its responses. When complaint handlers ask the agent to analyze a current issue, identify patterns, or draft customer responses, the agent references this connected data to surface relevant resolution strategies.

## Data Streams for Public Complaints

A data stream acts as the automated pipeline between your Salesforce CRM platform and Data 360. By establishing this pipeline specifically for the Public Complaint object, you make sure that every new complaint submission and a record update flows directly into the agent’s knowledge base. When a complaint handler asks the agent for historical insights, the agent evaluates recent organizational data rather than outdated information.

## Data Lake Object Mapping

When ingesting complaint records from your CRM, you should map their native fields to a target Data Model Object (DMO) in Data 360. This mapping process helps the agent distinguish the customer’s initial problem from the final resolution. By defining what each piece of data means, you prevent the agent from confusing a customer’s initial report with the outcome when it searches for historical matches.

## Search Indexes

A search index transforms text fields into a format that the agent can analyze and evaluate. By using a search approach, the index breaks down complaint details into smaller pieces, or chunks. With this setup, the agent performs both keyword matches and semantic matches based on intent. When a complaint handler asks the agent about a specific issue, the index returns relevant past complaints even if the handler uses different words.

## Data Libraries

A data library serves as the knowledge container that connects your historical complaint data to the agent. After the data stream, Data Model Object (DMO), and search index are in place, you manually create a data library as the final step. By attaching this data library to the Complaint Management Assistance agent, you give the agent a direct reference point for historical complaint data.