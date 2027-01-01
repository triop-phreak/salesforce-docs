---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fbabb975faffd9df35081a7dfccbbb7e11e56a108ecf11b0b8edd4074ae5b98f
title: "Agent Topic: Product Upsell"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/retail_agentforce_product_upsell_topic.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.retail_agentforce_product_upsell_topic.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e207315ce9f2d3b498eec12a332d07e5cbb75dfa4da90b4f3aded47ce8f45819
description: Summarize product recommendations, personalized sales pitches, and out-of-stock (OOS) analysis based on account history and visit notes. This topic helps users identify growth opportunities and customize their product pitch while in the store.
products:
  - Consumer Goods
release: "264"
---
# Agent Topic: Product Upsell

Summarize product recommendations, personalized sales pitches, and out-of-stock (OOS) analysis based on account history and visit notes. This topic helps users identify growth opportunities and customize their product pitch while in the store.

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
      </table>

## How it Works

The agent suggests personalized upsell opportunities based on purchase history, visit notes, and surveys. It identifies fast-selling out-of-stock products, items that meet needs mentioned in past visits, and products successful with similar accounts.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d13621e79">User Input</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d13621e82">Action Used</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d13621e85">Agent Response</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d13621e79 ">What products should I recommend to NTO store based on their purchase
              history?</td>

            <td data-label="Action Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d13621e82 ">
              <p>EmployeeCopilot__IdentifyRecordByName</p>
              <p>GetReVisitsByAccount</p>
              <p style="margin-bottom:0;">GetReOrdersByAccount</p>
            </td>

            <td data-label="Agent Response" class="slds-cell-wrap" style="vertical-align:top;" headers="d13621e85 ">Summarizes frequently purchased products, immediate actions, such as
              restocking specific products that are consistently out of stock but move
              fast. Suggests strategies to defend category share against competitor
              pricing and product recommendations with individual sales pitch.</td>

          </tr>
        </tbody>
      </table>

## Examples of Utterances That Trigger This Topic

- Recommend products for NTO Store.
- Which products has the NTO store frequently ordered in the past?
- Can you recommend top-selling items for NTO store based on past orders?
- What products should I recommend to NTO store based on their purchase history?
- Which products have seen the highest demand during recent NTO store visits?
- What items have the best performance in the NTO store in the last 2 months?
- Which fast-moving products should I prioritize for the NTO store? based on data from the last 3 weeks?
- What are the most frequently out-of-stock items reported for NTO store?
- Which items have the highest reorder frequency for NTO store?
- What products have the highest sales velocity for NTO store in the last 2 months?
- Can you suggest products with a high repeat purchase rate for NTO store in the last month?
- What products should I recommend based on the NTO store’s top-selling categories in the last month?
- What items have had strong performance in NTO stores during the last Month?
- What products should I prioritize recommending for the NTO store today based on performance of the last 1 month?
- What products have generated the most revenue for NTO store in the last year?

## Follow-Up Utterances

- What products should I recommend addressing the NTO store’s reported OOS issues?
- Are there any underperforming items in the NTO store?
- What products can I recommend addressing low-stock issues in the NTO store?

## Product Upsell Considerations

These considerations define how the [Get Retail Execution Visits By Account](https://help.salesforce.com/s/articleView?id=ai.agent_ref_get_retail_execution_visits_by_acc.htm&language=en_US), and [Get Retail Execution Orders By Account](https://help.salesforce.com/s/articleView?id=ai.agent_ref_get_retail_execution_orders_by_acc.htm&language=en_US) actions in the topic filter the data.

- Data Sources: The summary includes visit notes and the account’s purchase history for analysis.
- Visit Scope: The agent only retrieves visits with a Completed status within a given time frame.
- Configurable Visit Types: The visits are filtered based on visit types configured in the Account\_Visit\_History\_Visit\_Types custom system setting. The default types are Sales and Merchandizing.
- Included Survey and Audit Data: The visit data includes details from related store audits, product surveys, and asset audits.
- Order Phase Filter: The agent retrieves orders that are in the Ready or Released phase.
- Order Document Types: The agent retrieves orders with a document type of Delivery, Order Entry, or Invoice.

#### See Also

- [Agents and Data Usage](https://help.salesforce.com/s/articleView?id=ai.agent_data_usage.htm&language=en_US)
- [Agentforce Platform | Identify Record by Name](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_identify_record_by_name.htm&language=en_US)
- [Retail Execution Visit Assistant | Get Retail Execution Orders By Account](https://help.salesforce.com/s/articleView?id=ai.agent_ref_get_retail_execution_orders_by_acc.htm&language=en_US)
- [Retail Execution Visit Assistant | Get Retail Execution Visits By Account](https://help.salesforce.com/s/articleView?id=ai.agent_ref_get_retail_execution_visits_by_acc.htm&language=en_US)