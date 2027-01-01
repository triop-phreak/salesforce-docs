---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d77ab6fac223d6b0ed693248ee5926dc28dd5a06488523a4e15559c41a293ad8
title: "Create Agent Topic: Product Recommendations"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/provide_upselling_assistance_topic.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.provide_upselling_assistance_topic.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a5d5f4449112a26faeabd24e961e88e029189f840ad0e843912c461554ecea3c
description: The Product Recommendations topic uses the Recommend Products to Upsell action to give telesales reps recommendations for upselling while they're taking orders.
products:
  - Consumer Goods
release: "264"
---
# Create Agent Topic: Product Recommendations

The Product Recommendations topic uses the Recommend Products to Upsell action to give telesales reps recommendations for upselling while they're taking orders.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience </p>
              <p style="margin-bottom:0;">Available in: <strong>Agentforce 1</strong>, <strong>Einstein 1</strong>, <strong>Enterprise</strong>, and
                <strong>Unlimited</strong> editions with Consumer Goods
                Cloud Retail Execution and Agentforce for Consumer Goods Cloud add-on
                licenses.
              </p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d52111e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d52111e70 ">To create the product recommendations topic:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d52111e70 ">
              <p>Manage AI Agents AND Manage Agentforce Employee Agents </p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;"> Customize
                Application</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you begin:

- Make sure to [enable Agentforce in Retail Execution](https://help.salesforce.com/s/articleView?id=ind.retail_org_preference_agentforce.htm&release=264.0.0&type=5 "To work with Agentforce in Retail Execution, assign permissions to your users from the setup page. Turn on a sync setting for sales reps to interact with agents from a sidebar on their Consumer Goods Cloud mobile app on tablets.").
- Review [the parts of a topic](https://help.salesforce.com/s/articleView?id=ai.copilot_topics.htm&type=5&language=en_US) and [best practices for writing topic instructions](https://help.salesforce.com/s/articleView?id=ai.copilot_topics_instructions.htm&type=5&language=en_US).

To create an agent topic:

1. From Setup, in the Quick Find box, enter Agents, and then select **Agentforce Agents**.
2. Select the Customer Service Assistance agent and click **Open in Builder**.
3. Click **New**, and then click **New Topic**.
4. Click **Next**.
5. For Topic Label, enter Product Recommendations.
6. For Classification Description, enter Gives ‌customer care executives recommendations for upselling while they're taking a customer's order. The recommendations also include information about frequently ordered products, top and low performance products.
7. For Scope, enter Your job is to take the accountId to get the customer's information and only recommend the top 10 products, which includes the product sales pitch.
8. For Instruction, enter Find the customer's information using the account ID and then call the Recommend Products To Upsell action to get the top 10 product recommendations, which includes the product sales pitch.
9. Delete other instructions.
10. Click **Next**.
11. To assign agent actions, select **Recommend Products to Upsell** and **Identify Record by Name**.
12. Click **Finish**, and then activate the topic.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_example.png)

Example Here're few utterances for the dummy account NTO Store #201 that trigger this topic.

- Recommend products for NTO Store #201 Store.
- Which products has NTO Store #201 store frequently ordered in the past?
- Can you recommend top-selling items for NTO Store #201 store based on past orders?
- What are the most frequently out-of-stock items reported for NTO Store #201 store?
- What products should I recommend to NTO Store #201 store based on their purchase history?
- Which items have the highest reorder frequency for NTO Store #201 store?
- Which products have seen the highest demand during recent NTO Store #201 store visits?
- What products should I recommend to address the NTO Store #201 store’s reported OOS issues?
- What items have the best performance in NTO Store #201 store?
- What are the top cross-sell opportunities based on NTO Store #201 store’s historical orders?
- Which fast-moving products should I prioritize for NTO Store #201 store?
- Are there any under performing items NTO Store #201 store?
- What products have the highest sales velocity for NTO Store #201 store?
- Are there any under performing items NTO Store #201 store?
- What products should I prioritize recommending for NTO Store #201 store today?
- What products can I recommend to address low-stock issues in NTO Store #201 store?
- What products have generated the most revenue for NTO Store #201 store in the last year?
- Can you suggest products with a high repeat purchase rate for NTO Store #201 store?
- What products should I recommend based on NTO Store #201 store’s top-selling categories?
- What items have had strong performance in NTO Store #201 stores during the last Month?

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_note.png)

Note The data you provide, such as an account name, is case, space, and character sensitive. The agent interprets the data as is.

- If needed, [define variables](https://help.salesforce.com/s/articleView?id=ai.agent_variables.htm&type=5&language=en_US) to control how your agent uses topics and actions and to provide more information about a conversation.
- Activate your agent, see [Activate or Deactivate Your Agent](https://help.salesforce.com/s/articleView?id=ai.copilot_setup_activate_deactivate.htm&type=5&language=en_US).

#### See Also

- [Salesforce Help: Create a Custom Topic](https://help.salesforce.com/s/articleView?id=ai.copilot_topics_add_custom.htm&language=en_US)