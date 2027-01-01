---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 864af5201586d568781129de4ae286040c1e033e8767cf559cf971ec5d8dda4e
title: "Agent Topic: Account Compliance"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/retail_agentforce_acc_compliance_topic.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.retail_agentforce_acc_compliance_topic.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f0edb3050720b5620f28c260a12fa3876797d52bb5f01c602023a384dc1ff2fc
description: Analyze store compliance by using past visits, audits, and customer tasks to identify ongoing retail execution issues and gaps. This topic helps users track consistency and adherence to promotional, shelf, and display standards.
products:
  - Consumer Goods
release: "264"
---
# Agent Topic: Account Compliance

Analyze store compliance by using past visits, audits, and customer tasks to identify ongoing retail execution issues and gaps. This topic helps users track consistency and adherence to promotional, shelf, and display standards.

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

Users can ask the assistant for a summary of a store's past compliance. The agent evaluates completed visits, related audits (store, product, and asset), and active customer tasks to generate a report on the store's consistency and compliance history.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d16092e78">User Input</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d16092e81">Action Used</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d16092e84">Agent Response</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d16092e78 ">Can you summarize how this store has performed in compliance over past
              visits?</td>

            <td data-label="Action Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d16092e81 ">
              <p>EmployeeCopilot__IdentifyRecordByName</p>
              <p>GetReVisitsByAccount</p>
              <p style="margin-bottom:0;">GetReCustomerTasksByAccount</p>
            </td>

            <td data-label="Agent Response" class="slds-cell-wrap" style="vertical-align:top;" headers="d16092e84 ">Summarizes key compliance issues such as noncompliance with promotional display
              guidelines (for example, missing displays), stock availability issues, and critical
              asset issues (such as temperature fluctuations in refrigerators). Provide
              improvements and resolutions and recommendations for future compliance.</td>

          </tr>
        </tbody>
      </table>

## Examples of Utterances That Trigger This Topic

- What does the visit history tell us about this store’s execution and compliance trends?
- Are there any recurring compliance gaps noted in the store’s audit history in the last one month?
- How consistent has this store been with display and stock compliance across visits in the last month?
- Give me a quick rundown of compliance issues flagged in previous store visits during the last month.
- Can you highlight any ongoing compliance challenges based on historical data for the past 2 weeks?
- What does the store’s last month performance say about its promotional and shelf compliance?
- Based on previous visits in the last 3 weeks, how well has this store adhered to compliance standards?
- Can you pull a compliance snapshot from the store’s historical visit data in the last 20 days?

## Follow-Up Utterances

- How is store compliance at PoS Beverages shelf?
- How is store compliance for promotion of Flashy Drinks?
- Is there any competitor activity or pricing that I should be aware of in this store?
- How is the OOS situation in the store?
- Are there any products on the shelf that have incorrect or missing facings reported?
- When is the latest store visits logged for this account?
- Are there any tasks assigned to Chantelle Rep that need attention today?
- Is there any visible competitive activity from Pizza Hut in this store?
- Was the snack shelf fully stocked, especially with Lopples and Frankies products?
- Given the current stock levels and competitor activity, are there any recommendations you'd suggest improving sales or execution in this store?

## Account Compliance Considerations

These considerations define how the [Get Retail Execution Visits By Account](https://help.salesforce.com/s/articleView?id=ai.agent_ref_get_retail_execution_visits_by_acc.htm&language=en_US) and [Get Retail Execution Customer Tasks By Account](https://help.salesforce.com/s/articleView?id=ai.agent_ref_get_retail_execution_customer_tasks.htm&language=en_US) actions in the topic filter visit data and tasks in the compliance summary.

- Visit Scope: The agent only retrieves visits with a Completed status within a given time frame.
- Configurable Visit Types: The visits are filtered based on visit types configured in the Account\_Visit\_History\_Visit\_Types custom system setting. The default types are Sales and Merchandizing.
- Included Survey and Audit Data: The visit data includes details from related store audits, product surveys, and asset audits.
- Task Status Filter: The agent retrieves customer tasks that are in the Initial or Released phases.
- Task Date Filtering: The agent supports optional date range filtering based on both the customer task's creation date and its due date.

#### See Also

- [Agents and Data Usage](https://help.salesforce.com/s/articleView?id=ai.agent_data_usage.htm&language=en_US)
- [Agentforce Platform | Identify Record by Name](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_identify_record_by_name.htm&language=en_US)
- [Retail Execution Visit Assistant | Get Retail Execution Visits By Account](https://help.salesforce.com/s/articleView?id=ai.agent_ref_get_retail_execution_visits_by_acc.htm&language=en_US)
- [Retail Execution Visit Assistant | Get Retail Execution Customer Tasks By Account](https://help.salesforce.com/s/articleView?id=ai.agent_ref_get_retail_execution_customer_tasks.htm&language=en_US)