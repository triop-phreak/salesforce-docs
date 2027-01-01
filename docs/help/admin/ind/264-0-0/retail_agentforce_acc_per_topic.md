---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7bfe48c5b7f8fe7f76d80499e8ef6243d497059945641a181435613bcb3b88ef
title: "Agent Topic: Account Performance"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/retail_agentforce_acc_per_topic.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.retail_agentforce_acc_per_topic.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f46674fe33c196aa92b8d58354b57a33de17ef219e317a5feb5b868ce692d9ad
description: Summarize an account’s financial health, retrieve total revenue, analyze performance metrics, and identify top-selling and bottom-selling products within a specified time period. This topic helps users quickly understand sales trends and financial metrics of an account.
products:
  - Consumer Goods
release: "264"
---
# Agent Topic: Account Performance

Summarize an account’s financial health, retrieve total revenue, analyze performance metrics, and identify top-selling and bottom-selling products within a specified time period. This topic helps users quickly understand sales trends and financial metrics of an account.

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

Users can ask for a performance summary for a specific date range. The agent uses data from preorders, deliveries, and invoices in the Ready or Released phases to calculate total revenue, determine order values, and identify the highest and lowest selling products defaulting to the top and bottom 20% if percentages aren’t given.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d38931e75">User Input</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d38931e78">Action Used</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d38931e81">Agent Response</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d38931e75 ">Give me the performance summary for this account for the last quarter.</td>

            <td data-label="Action Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d38931e78 ">
              <p>EmployeeCopilot__IdentifyRecordByName</p>
              <p>GetReAccountPerformanceData</p>
              <p style="margin-bottom:0;">GetReOrdersByAccount</p>
            </td>

            <td data-label="Agent Response" class="slds-cell-wrap" style="vertical-align:top;" headers="d38931e81 ">Provides the order summary, total revenue for the quarter, identifies top-selling
              products by total quantity, and lists bottom-selling products.</td>

          </tr>
        </tbody>
      </table>

## Examples of Utterances That Trigger This Topic

- What’s the latest performance of this account?
- Any performance updates for this store?
- Give me the store performance.
- Pull sales performance history of the store for the past 6 weeks.
- Show recent 3 weeks store performance data.
- Show the top 10% selling and bottom 10% selling products.
- Give me a quick account performance overview for the past 6 months? Consider top/ bottom 10% selling products.
- What’s the store performance status for the last one month? Consider the top/ bottom 10% selling products.
- Give me a quick snapshot of this account performance in the last 1 month. Consider top/ bottom 5% selling products.
- Pull account performance for the last 1 month. Consider top/ bottom 5% selling products.
- Review this account’s performance from last week.
- Fetch last week’s performance data for this account.
- What were the key performance highlights for this account last week.

## Follow-Up Utterances

- What is the revenue generated from past orders for the store?
- Were any orders placed during the last store visit?
- Which product categories are driving the most revenue at this store?
- What is the average order value for this store?
- How many orders were placed during the last visit?
- Any recommendations based on past performance of the store?
- What is the highest single order value recorded for this store?
- What is the revenue contribution of top-selling SKUs at this store?
- How many high-value orders have been placed?
- What is the average line item per order during recent visits?

## Account Performance Considerations

These considerations define how the [Get Retail Execution Account Performance Data](https://help.salesforce.com/s/articleView?id=ai.agent_ref_get_retail_execution_acc_perf_data.htm&language=en_US) and [Get Retail Execution Orders By Account](https://help.salesforce.com/s/articleView?id=ai.agent_ref_get_retail_execution_orders_by_acc.htm&language=en_US) actions in the topic filter orders and calculate account performance data.

- Top or Bottom Selling Logic: The calculations of top and bottom-selling products are based on order quantities. The default percentage used for Top N% and Bottom N% is 20%, but this is configurable (0 to 100) via input parameters.
- Total Revenue: The total revenue is calculated as the sum of the gross total of retrieved orders.
- Quantity Normalization: The product quantities are normalized to the smallest unit of measure (UoM) by using the Pieces per Smallest Unit field to ensure accurate comparisons across different UoMs.
- Sorting: The resulting products are sorted by total quantity in descending order.
- Order Phase Filter: The agent retrieves orders that are in the Ready or Released phase.
- Order Document Types: The agent retrieves orders with a document type of Delivery, Order Entry, or Invoice.

#### See Also

- [Retail Execution Visit Assistant | Get Retail Execution Account Performance Data](https://help.salesforce.com/s/articleView?id=ai.agent_ref_get_retail_execution_acc_perf_data.htm&language=en_US)
- [Retail Execution Visit Assistant | Get Retail Execution Orders By Account](https://help.salesforce.com/s/articleView?id=ai.agent_ref_get_retail_execution_orders_by_acc.htm&language=en_US)
- [Agents and Data Usage](https://help.salesforce.com/s/articleView?id=ai.agent_data_usage.htm&language=en_US)
- [Agentforce Platform | Identify Record by Name](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_identify_record_by_name.htm&language=en_US)