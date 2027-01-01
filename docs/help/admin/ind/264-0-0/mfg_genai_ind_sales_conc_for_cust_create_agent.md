---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e7e3310e8f0698ed3a7d242092df83474e457994dfc0ce30c416d851c698cf4f
title: Create an Agent from the Industries Sales Concierge for Customers Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_genai_ind_sales_conc_for_cust_create_agent.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_genai_ind_sales_conc_for_cust_create_agent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b539445bc6a7e91fe094cb48b1d92070fef6c4f2dbabe9f9e4aef4164e695c8c
description: Build an Agentforce Service agent with the Customer Community Plus template, then add the Industries Sales Concierge For Customer Community Plus sub agent so logged-in customers can search vehicles and complete sales requests.
products:
  - Manufacturing
release: "264"
---
# Create an Agent from the Industries Sales Concierge for Customers Template

Build an Agentforce Service agent with the Customer Community Plus template, then add the Industries Sales Concierge For Customer Community Plus sub agent so logged-in customers can search vehicles and complete sales requests.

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
                <strong>Developer</strong> Editions with the Agentforce for Manufacturing add-on or
                included in Agentforce 1 Manufacturing Edition. Requires each user to have the
                Agentforce for Manufacturing add-on to access the action.
              </p>
            </td>

          </tr>
        </tbody>
      </table>

1. [Set up Einstein generative AI to get access to powerful generative AI features](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&language=en_US&type=5).
2. [Enable Agentforce](https://help.salesforce.com/s/articleView?id=ai.agent_setup_enable.htm&language=en_US&type=5).
3. [Create an Agent](https://help.salesforce.com/s/articleView?id=ai.service_agent_setup.htm&language=en_US&type=5) by using the Industries Sales Concierge for Customer Community Plus template, and configure the settings for your company.
4. Add the Industries Sales Concierge for Customer Community Plus sub agent to the Agentforce Service agent that your Customer Community Plus experience uses.

To make the agent available on your Experience Cloud site, configure Messaging for In-App and Web and embed the messaging experience. For the channel, routing, and site-embed pattern, see **Deploy Industries Sales Concierge for Partners to Experience Cloud Site**, and adapt the steps for Customer Community Plus users.