---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ba66ae50f1efa667e75dcee9b46e6e0d8b0b4716658cdabe69ceabec5af6ec24
title: Guidelines for Requesting Row-Level Formulas
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/rd_dc_genai_report_formula_generation_row_level_tips.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.rd_dc_genai_report_formula_generation_row_level_tips.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f1f10a5d560a71b989c97da1c8bac84f7e113ada141f7da33902f24a0dab88f2
description: A row-level formula evaluates each record in a report, with the results of the formula shown in each report row. Learn more about row-level formulas to help you request useful formulas from Einstein Report Formula Generation.
products:
  - Cross Cloud
release: "264"
---
# Guidelines for Requesting Row-Level Formulas

A row-level formula evaluates each record in a report, with the results of the formula shown in each report row. Learn more about row-level formulas to help you request useful formulas from Einstein Report Formula Generation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <strong>Einstein 1 Sales Edition</strong> and <strong>Einstein 1 Service Edition</strong>.</td></tr></tbody></table>

Here are some tips to help with phrasing your requests to Einstein.

- Each report supports one row-level formula.
- Describe the formula you want in simple terms in your natural language.
- Be as specific as you can about the details of the formula.
- Name the fields and functions, if possible, and define your concepts. For example, if you want your formula to contain a logical evaluation, name a function such as IF or CASE.
- Often a question about your business is the best approach. Here are a few examples.
    - How many days did it take each opportunity to close?
    - Which cases had agent work time less than 10 minutes?
    - As defined by a customer satisfaction (CSAT) score, which customers are satisfied or upset?
- Einstein can generate Number, Date, DateTime, Text, or Boolean row-level formula types.
- Einstein can use these types of operators and functions in row-level formulas.
    - Math and logical operators (such as +, -, >, <)
    - Math functions (such as MAX and MIN)
    - Logical functions (such as IF, AND, OR)
- Einstein can’t use aggregation functions, such as SUM, AVG, UNIQUE, and MEDIAN in row-level formulas.
- A row-level formula can't reference bucket fields or summary formulas.

To give you more ideas about how to create useful formulas, here are some common requests and the responses they generate. Keep in mind that your field names can be different than those shown in the table.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d63261e133">Your Request</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d63261e136">Einstein's Response</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Your Request" class="slds-cell-wrap" style="vertical-align:top;" headers="d63261e133 ">Calculate profit margin as a percentage</td>

            <td data-label="Einstein's Response" class="slds-cell-wrap" style="vertical-align:top;" headers="d63261e136 ">
              <p>This formula calculates the profit margin as a percentage by subtracting the
                Total Product Amount from the Cost, dividing the result by the Cost, and then
                multiplying by 100 to convert it into a
                percentage.</p>
              <p style="margin-bottom:0;">(ssot__SalesOrder__dlm.ssot__GrandTotalAmount__c -
                ssot__SalesOrder__dlm.ssot__Cost__c) / ssot__SalesOrder__dlm.ssot__Cost__c *
                100</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Your Request" class="slds-cell-wrap" style="vertical-align:top;" headers="d63261e133 ">Create a Full Name field that combines the contact first name and last name
              fields</td>

            <td data-label="Einstein's Response" class="slds-cell-wrap" style="vertical-align:top;" headers="d63261e136 ">
              <p>This formula combines the contact's first name and last name fields with a
                space in between to create a full name. </p>
              <p style="margin-bottom:0;">ssot__Individual__dlm.ssot__FirstName__c
                + ' ' + ssot__Individual__dlm.ssot__LastName__c</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Your Request" class="slds-cell-wrap" style="vertical-align:top;" headers="d63261e133 ">Help me group any opportunity amounts larger than 100,000 as BIG, for amounts
              that are bigger than 10,000 as MEDIUM, SMALL for the rest.</td>

            <td data-label="Einstein's Response" class="slds-cell-wrap" style="vertical-align:top;" headers="d63261e136 ">
              <p>This formula classifies opportunities based on their amount. It assigns 'BIG'
                to opportunities with an amount larger than 100,000, 'MEDIUM' to those larger than
                10,000 but less than or equal to 100,000, and 'SMALL' to the rest.
              </p>
              <p style="margin-bottom:0;">IF(Opportunity_Sales__dlm.Amount__c &gt; 100000, 'BIG',
                IF(Opportunity_Sales__dlm.Amount__c &gt; 10000, 'MEDIUM', 'SMALL'))</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Your Request" class="slds-cell-wrap" style="vertical-align:top;" headers="d63261e133 ">Is the Close Date past due?</td>

            <td data-label="Einstein's Response" class="slds-cell-wrap" style="vertical-align:top;" headers="d63261e136 ">
              <p>This formula checks if the Close Date and Time of an Agent Work record is
                before today's date, indicating the task is past due. It returns TRUE if the Close
                Date is in the past, otherwise FALSE. </p>
              <p style="margin-bottom:0;">IF(IF(apa_AgentWork__dlm.CloseDateTime__c
                &lt; TODAY(), TRUE, FALSE), "TRUE", "FALSE")</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Your Request" class="slds-cell-wrap" style="vertical-align:top;" headers="d63261e133 ">Number of days between start date and close date</td>

            <td data-label="Einstein's Response" class="slds-cell-wrap" style="vertical-align:top;" headers="d63261e136 ">
              <p>Calculates the number of days between the start date (RequestDateTime) and the
                close date (CloseDateTime).</p>
              <p style="margin-bottom:0;">apa_AgentWork__dlm.CloseDateTime__c -
                apa_AgentWork__dlm.RequestDateTime__c</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Your Request" class="slds-cell-wrap" style="vertical-align:top;" headers="d63261e133 ">Sum total answer time for each row so that handle time and speed to answer are
              considered</td>

            <td data-label="Einstein's Response" class="slds-cell-wrap" style="vertical-align:top;" headers="d63261e136 ">
              <p>This formula calculates the total answer time for each row by summing the
                handle time and speed to answer. </p>
              <p style="margin-bottom:0;">apa_AgentWork__dlm.HandleTimeSeconds__c +
                apa_AgentWork__dlm.SpeedToAnswerSeconds__c</p>
            </td>

          </tr>
        </tbody>
      </table>

#### See Also

- [_Salesforce Help_: Evaluate Each Record in Reports with Row-Level Formulas](https://help.salesforce.com/s/articleView?id=analytics.reports_formulas_row_level.htm&type=5&language=en_US)
- [_Salesforce Help_: Formula Operators and Functions by Context](https://help.salesforce.com/s/articleView?id=platform.customize_functions.htm&type=5&language=en_US)