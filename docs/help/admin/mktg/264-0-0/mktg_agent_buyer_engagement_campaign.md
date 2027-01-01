---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9958020b109d9970c74c37ecfa8a2976523c2ad33cedfc622b73e25aa3eb0d69
title: Add a Buyer Engagement Agent to a Marketing Campaign
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_agent_buyer_engagement_campaign.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_agent_buyer_engagement_campaign.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 556b98a9d9daec4c2281246d0233c9be9ea74d150b2c327e0c78eef2b1fa1645
description: After you create a Buyer Engagement agent, you can use the Forward to Bot/Agent action in a campaign flow to begin automated outreach. This action enables the agent to send high-scale, outbound email messages grounded in your campaign brief and brand kit.
products:
  - Marketing
release: "264"
---
# Add a Buyer Engagement Agent to a Marketing Campaign

After you create a Buyer Engagement agent, you can use the Forward to Bot/Agent action in a campaign flow to begin automated outreach. This action enables the agent to send high-scale, outbound email messages grounded in your campaign brief and brand kit.

[View supported editions](https://help.salesforce.com/s/articleView?id=mktg.mktg_editions.htm&release=264.0.0&type=5 "Marketing Cloud Next is available in Growth and Advanced editions, and requires Salesforce Enterprise or Unlimited editions. Some features are limited by edition or purchased add-on. All functionality is available in Lightning Experience only.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">User Permissions Needed</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">To create and manage a campaign:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Marketing Cloud Manager permission set</p>
              <p>OR</p>
              <p style="margin-bottom:0;">View Flows and Create and Edit Flows
                user permissions AND permissions to all elements in the flow</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you start, make sure to create a Buyer Engagement agent. See [Set Up a Buyer Engagement Agent](https://help.salesforce.com/s/articleView?id=mktg.mktg_agent_buyer_engagement.htm&release=264.0.0&type=5 "The Buyer Engagement agent unifies marketing and sales teams to generate qualified pipeline and grow revenue through personalized multichannel interactions. It helps businesses manage high volumes of leads, even when they lack the resources to provide a human touch to every interaction.").

1. On the Campaigns tab, create a campaign or open an existing campaign.
2. Customize your overall campaign details as needed. See [Work With Campaigns](https://help.salesforce.com/s/articleView?id=mktg.mktg_campaigns_working.htm&release=264.0.0&type=5 "When you create a marketing campaign, the first task is to decide what flow to start with. You can add more flows to your campaign as you go and each flow can be as simple or as complex as you need.").
3. On the Brief tab, enter or edit your brief to provide the information your agent needs. See [Create a Brief](https://help.salesforce.com/s/articleView?id=mktg.mktg_campaigns_create_brief.htm&release=264.0.0&type=5 "Define your campaign goals, audience, measures, key messages, and calls to action in a marketing brief.").
4. Create a flow or open a flow for editing. See [Work With Marketing Flows](https://help.salesforce.com/s/articleView?id=mktg.flow_distribute_sharing.htm&release=264.0.0&type=5 "Flows are an independent object in Salesforce and they have a wide variety of use cases. In marketing, campaigns and flows are designed to work together to organize marketing efforts, automate content distribution, and report outcomes.").
5. On the flow canvas, add a Forward to Bot/Agent element at the point where you want the agent to begin outreach.
    1. Select the element **Forward conversation to bot or agent**.
    2. Add a label name and description. The API name is created for you based on the label name.
    3. Select the email channel.
    4. For the routing option, select **Agentforce Service Agent**.
    5. In the Select Agent field, select a Buyer Engagement agent.
    6. For Mode, select **Initiate Conversation** or **Manage Replies**.
    7. (Optional) If you choose Manage Replies, select the associated wait configuration.
    8. Save your changes.
6. Activate the flow.