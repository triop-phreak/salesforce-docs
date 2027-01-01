---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c6465beec137c6771ac327848ed86ba5bc365680921b9a6cafc6122eef027bd1
title: Agentforce for Automotive Sales Concierge for Customers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_genai_sales_conc_for_cust_agent_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_genai_sales_conc_for_cust_agent_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bc8b86a302990640f90bdaa21323a208efc7e1c76455b501ef031f54659a572b
description: Give logged-in customers a conversational way to search vehicles, request quotes, book test drives, and start trade-in appraisals on your Experience Cloud site. This Agentforce Service agent uses the Automotive Sales Concierge for CC Plus template and is available to authenticated Customer Community Plus users.
products:
  - Automotive
release: "264"
---
# Agentforce for Automotive Sales Concierge for Customers

Give logged-in customers a conversational way to search vehicles, request quotes, book test drives, and start trade-in appraisals on your Experience Cloud site. This Agentforce Service agent uses the Automotive Sales Concierge for CC Plus template and is available to authenticated Customer Community Plus users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Agentforce for Automotive add-on or included in Agentforce 1 Automotive Edition. Requires each user to have the Agentforce for Automotive add-on to access the action.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/images/icon_note.png)

Note Make sure you review the available resources for [Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_about.htm&language=en_US&type=5) and [Agentforce](https://help.salesforce.com/s/articleView?id=ai.copilot_intro.htm&language=en_US&type=5) before you implement Agentforce for your company as per your requirements.

## How Customers Use the Agent

Customers interact with the agent from an authenticated Experience Cloud site. The agent helps customers:

- Search for vehicles, parts, and accessories that meet their needs.
- Submit interest and request quotes.
- Book test rides.
- Log complaints or make inquiries.
- Capture trade-in appraisal requests.

## How Customer Requests Are Fulfilled

Create the Agentforce Service agent from the Automotive Sales Concierge for CC Plus template. Add the Automotive Sales Concierge For CC Plus topic so the agent can understand customer requests and run automotive actions. The agent is backed by a Unified Catalog–based Sales Concierge service process that registers customer requests and creates cases for quote, appraisal, and test drive appointment requests. Service reps can review the request attributes on the case record.

## How This Agent Differs from Other Sales Concierge Agents

Automotive Sales Concierge for Customers is designed for logged-in Customer Community Plus users. Automotive Sales Concierge for Partners supports dealership and original equipment manufacturer partner users, and Automotive Sales Concierge supports employee users. Each agent uses setup, permissions, and sharing appropriate for its audience.

- **[Considerations for Automotive Sales Concierge for Customers](https://help.salesforce.com/s/articleView?id=ind.auto_genai_sales_conc_for_cust_agent_considerations.htm&release=264.0.0&type=5)**  
    To use the Agentforce Automotive Sales Concierge for Customers agent, consider supported functionality, usage, limitations and allowances, limits, and other issues.
- **[Set Up Agentforce for Automotive Sales Concierge for Customers](https://help.salesforce.com/s/articleView?id=ind.auto_genai_sales_conc_for_cust_setup.htm&release=264.0.0&type=5)**  
    Get your agent up and running. Prepare your Salesforce org, configure user permissions, install the Sales Concierge service process, and create the agent.