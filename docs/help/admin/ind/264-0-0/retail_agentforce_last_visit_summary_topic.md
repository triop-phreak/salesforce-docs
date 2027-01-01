---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6d833d7370a3aed9ba77b579597ac52cfb727631835fba693f9657363240d968
title: "Agent Topic: Last Visit Summary"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/retail_agentforce_last_visit_summary_topic.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.retail_agentforce_last_visit_summary_topic.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 62a692d1f628c85341ab5a78d95d25a5c740a9a11ae6e6a4b1f0e4c17534b854
description: Get a summary of the most recent store visit, including key activities, compliance outcomes, overdue tasks, and associated order data. This topic helps users streamline visit closure and follow-up activities by providing a snapshot of the most recent account interaction.
products:
  - Consumer Goods
release: "264"
---
# Agent Topic: Last Visit Summary

Get a summary of the most recent store visit, including key activities, compliance outcomes, overdue tasks, and associated order data. This topic helps users streamline visit closure and follow-up activities by providing a snapshot of the most recent account interaction.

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

Users can ask the assistant for the most recent visit. The agent consolidates and summarizes data from the latest completed visit, providing an overview that includes associated preorders, deliveries, invoices, and relevant customer tasks.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d91318e75">User Input</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d91318e78">Action Used</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d91318e81">Agent Response</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d91318e75 ">Can you summarize my last visit to the store?</td>

            <td data-label="Action Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d91318e78 ">
              <p>EmployeeCopilot__IdentifyRecordByName</p>
              <p>GetReVisitsByAccount</p>
              <p>GetReOrdersByVisit</p>
              <p style="margin-bottom:0;">GetReCustomerTasksByAccount</p>
            </td>

            <td data-label="Agent Response" class="slds-cell-wrap" style="vertical-align:top;" headers="d91318e81 ">Summarize the visit, deliver a concise narrative detailing key
              observations, such as open customer tasks (for example, cooler
              installation), survey exceptions (stock shortages), noncompliance
              issues (missing displays), asset audit results (refrigerator
              condition), and order summary.</td>

          </tr>
        </tbody>
      </table>

## Examples of Utterances That Trigger This Topic

- What happened during the last store visit?
- Summarize key actions from the previous visit.
- Recap compliance findings from the last store visit.
- What was the outcome of the last store visit?
- Provide a quick summary of last store activities.
- What was the compliance status during the last visit?
- Give me a quick last visit summary.
- Can you recap the last store visit.
- Give me a summary of the last store check.
- What did the rep do during the last visit?
- What was the store compliance status last time?

## Follow-Up Utterances

- Give me the order value from last visit.
- How is store compliance at PoS Beverages shelf during last visit?
- How is store compliance for promotion during the last visit?
- How is the OOS situation in the store during the last visit?
- Were there any products on the shelf that have incorrect or missing facings reported in the last visit?
- Was the snack shelf fully stocked, especially with Lopples and Frankies products during last visit?
- Give me an asset audit summary from my last visit.
- How many orders were taken during the last visit? Give me a summary.

## Last Visit Summary Considerations

These considerations define how the [Get Retail Execution Visits By Account](https://help.salesforce.com/s/articleView?id=ai.agent_ref_get_retail_execution_visits_by_acc.htm&language=en_US), [Get Retail Execution Orders By Visit](https://help.salesforce.com/s/articleView?id=ai.agent_ref_get_retail_execution_orders_by_visit.htm&language=en_US), and [Get Retail Execution Customer Tasks By Account](https://help.salesforce.com/s/articleView?id=ai.agent_ref_get_retail_execution_customer_tasks.htm&language=en_US) actions in the topic filter visit, order, and task data in the last visit summary.

- Visit Scope: The agent retrieves the most recent Completed visit.
- Configurable Visit Types: The visits are filtered based on visit types configured in the Account\_Visit\_History\_Visit\_Types custom system setting. The default types are Sales and Merchandizing.
- Included Survey and Audit Data: The visit data includes details from related store audits, product surveys, and asset audits.
- Task Date Filtering: The summary includes customer tasks that are due today.
- Task Status Filter: The agent retrieves customer tasks that are in the Initial or Released phases.
- Order Association: The agent retrieves only the orders that are related to the last visit.
- Order Phase Filter: The agent retrieves orders that are in the Ready or Released phase.
- Order Document Types: The agent retrieves orders with a document type of Delivery, Order Entry, or Invoice.

#### See Also

- [Agents and Data Usage](https://help.salesforce.com/s/articleView?id=ai.agent_data_usage.htm&language=en_US)
- [Agentforce Platform | Identify Record by Name](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_identify_record_by_name.htm&language=en_US)
- [Retail Execution Visit Assistant | Get Retail Execution Customer Tasks By Account](https://help.salesforce.com/s/articleView?id=ai.agent_ref_get_retail_execution_customer_tasks.htm&language=en_US)
- [Retail Execution Visit Assistant | Get Retail Execution Visits By Account](https://help.salesforce.com/s/articleView?id=ai.agent_ref_get_retail_execution_visits_by_acc.htm&language=en_US)
- [Retail Execution Visit Assistant | Get Retail Execution Orders By Visit](https://help.salesforce.com/s/articleView?id=ai.agent_ref_get_retail_execution_orders_by_visit.htm&language=en_US)