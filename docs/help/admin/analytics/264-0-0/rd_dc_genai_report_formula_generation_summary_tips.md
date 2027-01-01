---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f931a031a391fccd6d51c165fed792e1d62e93db931387e81dfabe84c90f9c44
title: Guidelines for Requesting Summary Formulas
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/rd_dc_genai_report_formula_generation_summary_tips.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.rd_dc_genai_report_formula_generation_summary_tips.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a85aa77a0ff3c071f739613f838eb52013dee505726abc770c085b171d7156e0
description: A summary formula evaluates a report's group subtotals and grand totals, with the results of the formula shown in summary rows. Learn more about summary formulas to help you request useful formulas from Einstein Report Formula Generation.
products:
  - Cross Cloud
release: "264"
---
# Guidelines for Requesting Summary Formulas

A summary formula evaluates a report's group subtotals and grand totals, with the results of the formula shown in summary rows. Learn more about summary formulas to help you request useful formulas from Einstein Report Formula Generation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <strong>Einstein 1 Sales Edition</strong> and <strong>Einstein 1 Service Edition</strong>.</td></tr></tbody></table>

Here are some tips to help with phrasing your requests to Einstein.

- A summary formula requires at least one group.
- Each report supports five summary formulas.
- Describe the formula you want in simple terms in your natural language.
- Be as specific as you can about the details of the formula.
- Name the fields and functions, if possible, and define your concepts. For example, if you want your formula to contain a logical evaluation, name a function such as IF.
- Often a question about your business is the best approach. Here are a few examples.
    - After deducting taxes and expenses, what are our net earnings?
    - What percentage of our opportunities are attributable to each lead source?
    - In which month did we do the most business last year?
- Einstein can generate Number or Boolean summary formula types.
- Einstein can use these types of operators and functions in summary formulas.
    - Math and logical operators (such as +, -, >, <)
    - Aggregation functions (SUM, AVG, MIN, MAX, UNIQUE, MEDIAN)
    - Logical functions (such as IF, AND, OR)
- Einstein can’t use date or date-time functions or fields in summary formulas.
- A summary formula can't reference another summary formula or a row-level formula.

To give you more ideas about how to create useful formulas, here are some common requests and the responses they generate. Keep in mind that your field names can be different than those shown in the table.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d80741e136">Your Request</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d80741e139">Einstein's Response</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Your Request" class="slds-cell-wrap" style="vertical-align:top;" headers="d80741e136 ">Calculate minimum list price per group</td>

            <td data-label="Einstein's Response" class="slds-cell-wrap" style="vertical-align:top;" headers="d80741e139 ">
              <p>This formula calculates the minimum list price from all sales
                orders.</p>
              <p style="margin-bottom:0;">ssot__SalesOrder__dlm.List_Price__c:MIN</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Your Request" class="slds-cell-wrap" style="vertical-align:top;" headers="d80741e136 ">What’s the win rate for each sales region?</td>

            <td data-label="Einstein's Response" class="slds-cell-wrap" style="vertical-align:top;" headers="d80741e139 ">
              <p>This formula calculates the ratio of won to closed opportunities, providing the
                percentage won for each sales region. </p>
              <p style="margin-bottom:0;">WON:SUM/CLOSED:SUM</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Your Request" class="slds-cell-wrap" style="vertical-align:top;" headers="d80741e136 ">Generate a formula that gives average price of all sales orders</td>

            <td data-label="Einstein's Response" class="slds-cell-wrap" style="vertical-align:top;" headers="d80741e139 ">
              <p>Calculates the average price of all sales orders by taking the average of the
                Grand Total Amount of all sales
                orders.</p>
              <p style="margin-bottom:0;">ssot__SalesOrder__dlm.ssot__GrandTotalAmount__c:AVG</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Your Request" class="slds-cell-wrap" style="vertical-align:top;" headers="d80741e136 ">If Sum of Amount is larger than 100,000, apply 15% off on it, otherwise 20%
              off.</td>

            <td data-label="Einstein's Response" class="slds-cell-wrap" style="vertical-align:top;" headers="d80741e139 ">
              <p>Calculates the discounted amount based on the sum of the Opportunity Amount
                column. If the sum of the Amount column is larger than 100,000, a MOD(15, discount)
                is applied. Otherwise, a MOD(20, discount) is applied.
              </p>
              <p style="margin-bottom:0;">IF(ssot__Account__dlm.ssot__AnnualRevenueAmount__c:SUM &gt; 100000,
                ssot__Account__dlm.ssot__AnnualRevenueAmount__c:SUM * (1 - 0.15),
                ssot__Account__dlm.ssot__AnnualRevenueAmount__c:SUM * (1 - 0.2))</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Your Request" class="slds-cell-wrap" style="vertical-align:top;" headers="d80741e136 ">Combine sum of pushcount and sum of amount</td>

            <td data-label="Einstein's Response" class="slds-cell-wrap" style="vertical-align:top;" headers="d80741e139 ">
              <p>This formula calculates the total sum of the Amount and PushCount fields from
                the Opportunity Sales data model.</p>
              <p style="margin-bottom:0;">Opportunity_Sales__dlm.Amount__c:SUM +
                Opportunity_Sales__dlm.PushCount__c:SUM</p>
            </td>

          </tr>
        </tbody>
      </table>

#### See Also

- [_Salesforce Help_: Evaluate Groups and Totals with Summary Formulas](https://help.salesforce.com/s/articleView?id=analytics.reports_builder_fields_formulas.htm&type=5&language=en_US)
- [_Salesforce Help_: Formula Operators and Functions by Context](https://help.salesforce.com/s/articleView?id=platform.customize_functions.htm&type=5&language=en_US)