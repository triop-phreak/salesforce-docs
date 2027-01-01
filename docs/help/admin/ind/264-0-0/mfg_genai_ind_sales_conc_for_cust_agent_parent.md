---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 400987fb6fa3b02471653eed94b6ec3fba09e7b5942686e182c423eaca57dd9b
title: Agentforce for Industries Sales Concierge for Customers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_genai_ind_sales_conc_for_cust_agent_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_genai_ind_sales_conc_for_cust_agent_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3f41992b2844d6f77a05b8f220bc5ba74856d8c4aa414958a946b1b62dfde063
description: Give logged-in customers a conversational way to search assets and parts, request quotes, and start trade-in appraisals on your Experience Cloud site. This Agentforce Service agent uses the Industries Sales Concierge for CC Plus template and is available to authenticated Customer Community Plus users.
products:
  - Manufacturing
release: "264"
---
# Agentforce for Industries Sales Concierge for Customers

Give logged-in customers a conversational way to search assets and parts, request quotes, and start trade-in appraisals on your Experience Cloud site. This Agentforce Service agent uses the Industries Sales Concierge for CC Plus template and is available to authenticated Customer Community Plus users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and
              <strong>Developer</strong> Editions with the Agentforce for Manufacturing add-on or included
              in Agentforce 1 Manufacturing Edition. Requires each user to have the Agentforce for
              Manufacturing add-on to access the action.
            </p>
          </td>

        </tr>
      </tbody>
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_note.png)

Note Make sure you review the available resources for [Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_about.htm&language=en_US&type=5) and [Agentforce](https://help.salesforce.com/s/articleView?id=ai.copilot_intro.htm&language=en_US&type=5) before you implement Agentforce for your company as per your requirements.

## How Customers Use the Agent

Customers interact with the agent from an authenticated Experience Cloud site. The agent helps customers:

- Search for assets, parts, and accessories that meet their needs.
- Submit interest and request quotes.
- Log complaints or make inquiries.
- Capture trade-in appraisal requests.

## How Customer Requests Are Fulfilled

Create the Agentforce Service agent from the Industries Sales Concierge for Customer Community Plus template. Add the Industries Sales Concierge for Customer Community Plus sub agent so the agent can understand customer requests and run the actions. The agent is backed by a Unified Catalog–based Sales Concierge service process that registers customer requests and creates cases for quote and appraisal. Service reps can review the request attributes on the case record.

## How This Agent Differs from Other Sales Concierge Agents

Industries Sales Concierge for Customers is designed for logged-in Customer Community Plus users. Industries Sales Concierge for Partners supports distributors and original equipment manufacturer partner users, and Industries Sales Concierge supports employee users. Each agent uses setup, permissions, and sharing appropriate for its audience.

- **[Considerations for Industries Sales Concierge for Customers](https://help.salesforce.com/s/articleView?id=ind.mfg_genai_ind_sales_conc_for_cust_agent_considerations.htm&release=264.0.0&type=5)**  
    To use the Industries Sales Concierge for Customers agent, consider supported functionality, usage, limitations and allowances, limits, and other issues.
- **[Set Up Agentforce for Industries Sales Concierge for Customers](https://help.salesforce.com/s/articleView?id=ind.mfg_genai_ind_sales_conc_for_cust_setup.htm&release=264.0.0&type=5)**  
    Get your agent up and running. Prepare your Salesforce org, configure user permissions, install the Sales Concierge service process, and create the agent.