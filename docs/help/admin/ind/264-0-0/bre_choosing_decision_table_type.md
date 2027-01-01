---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 887531ddff460f558517db5c274d825ecd226bd90f541390dffcdc1f6fa451db
title: How to Choose Between Standard and Advanced Decision Table Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/bre_choosing_decision_table_type.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.bre_choosing_decision_table_type.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 874962fd01364c24db6cea73438886629adcd08108e461082317dbd3e1161373
description: Optimize your rule management based on the size and complexity of data by selecting the right decision table type. This categorization improves system performance and storage efficiency, ensuring fast and scalable decision-making processes. Customize your tables to improve flexibility and resource allocation.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# How to Choose Between Standard and Advanced Decision Table Types

Optimize your rule management based on the size and complexity of data by selecting the right decision table type. This categorization improves system performance and storage efficiency, ensuring fast and scalable decision-making processes. Customize your tables to improve flexibility and resource allocation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions for clouds that have Business Rules Engine enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d16349e71">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e71 ">To create, edit, and activate a decision table:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e71 ">Rule Engine Designer</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e71 ">To run decision tables:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e71 ">
            <p>Rule Engine Designer </p>
            <p style="margin-bottom:0;">OR</p>
            <p style="margin-bottom:0;">Rule Engine Runtime</p>
          </td>

        </tr>
      </tbody>
    </table>

## Complex Rule in Decision Tables

A rule is complex if it uses only OR conditions. This is because the decision table looks through all the fields in a database to find the match, increasing latency and affecting performance. AND conditions, in contrast, specify which fields to check, making the lookup faster.

## Differences Between Standard and Advanced Tables

These are the key differences between standard and advanced decision table types.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d16349e134">Support</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d16349e137">Standard</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d16349e140">Advanced</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Support" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e134 ">Number of Rows</td>

          <td data-label="Standard" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e137 ">A maximum of 100,000 rows can be processed. It can be extended if required.</td>

          <td data-label="Advanced" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e140 ">A maximum of 2 million rows can be processed. It can be extended if required.</td>

        </tr>
        <tr class="">
          <td data-label="Support" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e134 ">Number of Active Decision Tables</td>

          <td data-label="Standard" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e137 ">20 decision tables can be simultaneously active in an org. It can be extended if
            required.</td>

          <td data-label="Advanced" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e140 ">40 decision tables can be simultaneously active in an org. It can be extended if
            required.</td>

        </tr>
        <tr class="">
          <td data-label="Support" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e134 ">Rule Complexity</td>

          <td data-label="Standard" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e137 ">
            <p>Complex rules that use only OR conditions.</p>
            <p style="margin-bottom:0;">Simple rules that use only AND conditions
              or a combination of AND and OR conditions.</p>
          </td>

          <td data-label="Advanced" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e140 ">
            <p>Simple rules that use only AND conditions or a combination of AND and OR conditions.
              The rule must meet these criteria:</p><a name="bre_choosing_decision_table_type__ul_nfg_hpb_rdc"><!-- --></a>
            <ul id="bre_choosing_decision_table_type__ul_nfg_hpb_rdc">
              <li>At least one AND condition,</li>

              <li>At least one Required input condition column,</li>

              <li>At least one input condition column that uses the Equals operator.</li>

            </ul>
            <p>Example: (1 OR 2) AND (3 OR 4) this is not supported in Advanced decision tables as
              there is no Required input condition.</p>
            <p style="margin-bottom:0;">Example: 1 AND (2 OR (3 OR 4)) is supported in Advanced decision tables where at least one input column is Required and uses the Equals operator.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Support" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e134 ">Number of AND and OR Conditions</td>

          <td data-label="Standard" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e137 ">The maximum number of logical conditions, including both AND and OR, is 30.</td>

          <td data-label="Advanced" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e140 ">The maximum number of OR conditions is 10 and the maximum number of AND conditions is
            31.</td>

        </tr>
        <tr class="">
          <td data-label="Support" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e134 ">CSV File</td>

          <td data-label="Standard" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e137 ">You can’t upload ‌data as CSV files.</td>

          <td data-label="Advanced" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e140 ">You can upload data as CSV files.</td>

        </tr>
        <tr class="">
          <td data-label="Support" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e134 ">Null Values</td>

          <td data-label="Standard" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e137 ">You get the option to include Null Values when you create a decision table.</td>

          <td data-label="Advanced" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e140 ">The Consider Null Values for Lookup option isn't supported. Blank cells in optional
            input columns always act as wildcards and match any value. See <a href="https://help.salesforce.com/s/articleView?id=ind.bre_null_values_dt.htm&amp;release=264.0.0&amp;type=5" title="How decision tables treat null and blank input cells depends on the table type. In standard decision tables, use the Consider Null Values for Lookup option to control how rows with null values are matched during lookup. In advanced decision tables, Consider Null Values for Lookup isn't supported. Blank cells in optional input columns always act as wildcards and match any supplied value.">How Null Values Work in Decision
              Tables</a>.</td>

        </tr>
        <tr class="">
          <td data-label="Support" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e134 ">Standard Objects</td>

          <td data-label="Standard" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e137 ">Not Available</td>

          <td data-label="Advanced" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e140 ">Standard objects like Account, Lead, Contact, Opportunity, and Case are
            available.</td>

        </tr>
      </tbody>
    </table>

## When to Use Standard and Advanced Decision Tables

Here are some scenarios to help you choose between standard and advanced decision tables.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d16349e283">Scenario</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d16349e286">Description</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d16349e289">Decision Table Type</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e283 ">Less volume and high complexity</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e286 ">If you have 100,000 or less rows with complex rules.</td>

          <td data-label="Decision Table Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e289 ">Standard</td>

        </tr>
        <tr class="">
          <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e283 ">Less volume and less complexity</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e286 ">If you have 100,000 or less rows with simple rules.</td>

          <td data-label="Decision Table Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e289 ">Standard, Advanced</td>

        </tr>
        <tr class="">
          <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e283 ">Large Volume and less complexity</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e286 ">If you have more than 100,000 rows with simple rules.</td>

          <td data-label="Decision Table Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e289 ">Advanced</td>

        </tr>
        <tr class="">
          <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e283 ">
            <p style="margin-bottom:0;">Large Volume and high complexity</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e286 ">If you have more than 100,000 rows and complex rules.</td>

          <td data-label="Decision Table Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e289 "><a name="bre_choosing_decision_table_type__ul_wcd_ymb_rdc"><!-- --></a>
            <ul id="bre_choosing_decision_table_type__ul_wcd_ymb_rdc">
              <li>Advanced - Simplify your rules that use at least one ‘AND’ condition and then use
                advanced decision tables.</li>

              <li>Standard - If you can’t simplify the rules, contact Salesforce admin to extend the row
                limits for standard decision tables. </li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/images/icon_note.png)

Note If you use a custom condition type with a standard decision table, all inputs are required.

These ‌additional features are available only in advanced decision table type. If you want to use any of these features, you must use the advanced decision table type.

 
| Features | Description |
| --- | --- |
| CSV Data Upload | If you want to upload data through a CSV file. |
| Standard Objects | If you want to use standard objects like Account, Lead, Contact, Opportunity, and Case |

When you need complex rules and want to access features that are available only in advanced decision tables, simplify your rules that use at least one AND condition. Then, use the advanced decision tables.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/images/icon_example.png)

Example

Standard Decision Table

A bank wants to offer a special loan to customers who meet at least one of these criteria:

- Condition 1: The customer has a credit score greater than 700.
- Condition 2: The customer has been an active user of the bank for more than 5 years till 2024.
- Condition 3: The customer has a monthly income greater than $5,000.
- Condition 4: The customer holds investments worth more than $100,000 in the bank.

The decision to offer the loan is based on OR conditions across these criteria. The decision table condition logic for this scenario is 1 OR 2 OR 3 OR 4.

To determine loan eligibility, review the sample customer details. Each criteria is captured as an input condition field and the loan eligibility output is captured as a result field in the decision table. Customers are eligible if any one of the conditions is met.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:16.666666666666664%">
              <col style="width:16.666666666666664%">
              <col style="width:16.666666666666664%">
              <col style="width:16.666666666666664%">
              <col style="width:16.666666666666664%">
              <col style="width:16.666666666666664%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="5" style="vertical-align:top;" id="d16349e459">Input</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d16349e462">Output</th>
              </tr>
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d16349e468">Customer ID</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d16349e471">Credit Score (Condition 1)</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d16349e474">Joining Date (Condition 2)</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d16349e477">Monthly Income (Condition 3)</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d16349e480">Investments (Condition 4)</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d16349e484">Loan Eligibility</th>
              </tr>
            </thead>
            <tbody>

              <tr class="">
                <td data-label="Customer ID" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e459 d16349e468 ">C001</td>

                <td data-label="Credit Score (Condition 1)" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e459 d16349e471 ">720</td>

                <td data-label="Joining Date (Condition 2)" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e459 d16349e474 ">11.11.2023</td>

                <td data-label="Monthly Income (Condition 3)" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e459 d16349e477 ">$4,800</td>

                <td data-label="Investments (Condition 4)" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e459 d16349e480 ">$90,000</td>

                <td data-label="Loan Eligibility" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e462 d16349e484 ">Yes</td>

              </tr>
              <tr class="">
                <td data-label="Customer ID" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e459 d16349e468 ">C002</td>

                <td data-label="Credit Score (Condition 1)" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e459 d16349e471 ">680</td>

                <td data-label="Joining Date (Condition 2)" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e459 d16349e474 ">03.03.2015</td>

                <td data-label="Monthly Income (Condition 3)" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e459 d16349e477 ">$5,200</td>

                <td data-label="Investments (Condition 4)" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e459 d16349e480 ">$80,000</td>

                <td data-label="Loan Eligibility" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e462 d16349e484 ">Yes</td>

              </tr>
              <tr class="">
                <td data-label="Customer ID" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e459 d16349e468 ">C003</td>

                <td data-label="Credit Score (Condition 1)" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e459 d16349e471 ">680</td>

                <td data-label="Joining Date (Condition 2)" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e459 d16349e474 ">07.10.2021</td>

                <td data-label="Monthly Income (Condition 3)" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e459 d16349e477 ">$4,800</td>

                <td data-label="Investments (Condition 4)" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e459 d16349e480 ">$90,000</td>

                <td data-label="Loan Eligibility" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e462 d16349e484 ">No</td>

              </tr>
              <tr class="">
                <td data-label="Customer ID" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e459 d16349e468 ">C004</td>

                <td data-label="Credit Score (Condition 1)" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e459 d16349e471 ">690</td>

                <td data-label="Joining Date (Condition 2)" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e459 d16349e474 ">01.05.2022</td>

                <td data-label="Monthly Income (Condition 3)" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e459 d16349e477 ">$4,500</td>

                <td data-label="Investments (Condition 4)" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e459 d16349e480 ">$150,000</td>

                <td data-label="Loan Eligibility" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e462 d16349e484 ">Yes</td>

              </tr>
            </tbody>
          </table>

As the rule in this scenario uses only OR conditions, it’s considered complex, and a standard decision table type must be used.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/images/icon_example.png)

Example

Advanced Decision Table

A utility company wants to reward residential customers who cut energy use. They are offering financial incentives to customers who use less energy, use energy-efficient technology, or join energy-saving programs.

A customer’s eligibility for the energy-saving incentive is determined by these criteria:

- Condition 1: Energy Consumption Reduction: The customer reduces their energy consumption by at least 15% compared to the previous year.
- Condition 2: Energy-Efficient Technology: The customer has installed an energy-efficient heat pump.
- Condition 3: Participation in Utility Programs: The customer participates in at least one utility energy-saving program, such as a demand response program or time-of-use pricing.
- Condition 4: Annual Energy Usage: The customer uses less than 20,000 kWh annually.

The decision to award the incentive is based on a combination of AND and OR conditions. The decision table condition rule logic for this scenario is 1 AND (2 OR 3) AND 4. To get the energy-saving incentive, a customer must satisfy these conditions:

- 1 and 4
- Either 2 or 3

Review some of the sample customer details based on which the customer’s eligibility is determined. Each criteria is captured as an input condition field and the incentive eligibility output is captured as a result field in the decision table.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:16.666666666666664%">
              <col style="width:16.666666666666664%">
              <col style="width:16.666666666666664%">
              <col style="width:16.666666666666664%">
              <col style="width:16.666666666666664%">
              <col style="width:16.666666666666664%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="5" style="vertical-align:top;" id="d16349e643">Input</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d16349e646">Output</th>
              </tr>
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d16349e652">Customer ID</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d16349e655">Energy Reduction &lt;15% (Condition 1)</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d16349e658">Installed Heat Pump (Condition 2)</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d16349e661">Participated in Utility Program (Condition 3)</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d16349e664">Annual Energy Usage &lt; 20,000 kWh (Condition 4)</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d16349e668">Incentive Eligibility</th>
              </tr>
            </thead>
            <tbody>

              <tr class="">
                <td data-label="Customer ID" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e643 d16349e652 ">C001</td>

                <td data-label="Energy Reduction <15% (Condition 1)" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e643 d16349e655 ">Yes</td>

                <td data-label="Installed Heat Pump (Condition 2)" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e643 d16349e658 ">Yes</td>

                <td data-label="Participated in Utility Program (Condition 3)" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e643 d16349e661 ">Yes</td>

                <td data-label="Annual Energy Usage < 20,000 kWh (Condition 4)" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e643 d16349e664 ">Yes</td>

                <td data-label="Incentive Eligibility" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e646 d16349e668 ">Yes</td>

              </tr>
              <tr class="">
                <td data-label="Customer ID" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e643 d16349e652 ">C002</td>

                <td data-label="Energy Reduction <15% (Condition 1)" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e643 d16349e655 ">Yes</td>

                <td data-label="Installed Heat Pump (Condition 2)" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e643 d16349e658 ">No</td>

                <td data-label="Participated in Utility Program (Condition 3)" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e643 d16349e661 ">Yes</td>

                <td data-label="Annual Energy Usage < 20,000 kWh (Condition 4)" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e643 d16349e664 ">Yes</td>

                <td data-label="Incentive Eligibility" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e646 d16349e668 ">Yes</td>

              </tr>
              <tr class="">
                <td data-label="Customer ID" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e643 d16349e652 ">C003</td>

                <td data-label="Energy Reduction <15% (Condition 1)" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e643 d16349e655 ">Yes</td>

                <td data-label="Installed Heat Pump (Condition 2)" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e643 d16349e658 ">Yes</td>

                <td data-label="Participated in Utility Program (Condition 3)" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e643 d16349e661 ">No</td>

                <td data-label="Annual Energy Usage < 20,000 kWh (Condition 4)" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e643 d16349e664 ">Yes</td>

                <td data-label="Incentive Eligibility" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e646 d16349e668 ">Yes</td>

              </tr>
              <tr class="">
                <td data-label="Customer ID" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e643 d16349e652 ">C004</td>

                <td data-label="Energy Reduction <15% (Condition 1)" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e643 d16349e655 ">No</td>

                <td data-label="Installed Heat Pump (Condition 2)" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e643 d16349e658 ">Yes</td>

                <td data-label="Participated in Utility Program (Condition 3)" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e643 d16349e661 ">Yes</td>

                <td data-label="Annual Energy Usage < 20,000 kWh (Condition 4)" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e643 d16349e664 ">Yes</td>

                <td data-label="Incentive Eligibility" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e646 d16349e668 ">No</td>

              </tr>
              <tr class="">
                <td data-label="Customer ID" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e643 d16349e652 ">C005</td>

                <td data-label="Energy Reduction <15% (Condition 1)" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e643 d16349e655 ">Yes</td>

                <td data-label="Installed Heat Pump (Condition 2)" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e643 d16349e658 ">No</td>

                <td data-label="Participated in Utility Program (Condition 3)" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e643 d16349e661 ">Yes</td>

                <td data-label="Annual Energy Usage < 20,000 kWh (Condition 4)" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e643 d16349e664 ">No</td>

                <td data-label="Incentive Eligibility" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e646 d16349e668 ">No</td>

              </tr>
            </tbody>
          </table>

As the rule in this scenario uses a combination of AND and OR conditions, it’s considered simple, and an advanced decision table type must be used.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/images/icon_example.png)

Example

Advanced Decision Table

A health insurance company wants to offer a wellness incentive to customers who meet specific health criteria. The eligibility for the wellness incentive is determined by these criteria:

- Condition 1: The customer has completed an annual health check-up.
- Condition 2: The customer has a BMI (Body Mass Index) within the healthy range (18.5 - 24.9).
- Condition 3: The customer participates in a fitness program.
- Condition 4: The customer has a non-smoker status.

The customer must have completed an annual health check-up, and must either have a BMI within the healthy range, or participate in a fitness program, or be a non-smoker.

The decision to award the wellness incentive is based on a combination of AND and OR conditions. The decision table condition rule logic for this scenario is 1 AND (2 OR (3 OR 4)).

Review some of the sample customer details based on which the customer’s eligibility is determined. Each criterion is captured as an input condition field and the incentive eligibility output is captured as a result field in the decision table.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:16.666666666666664%">
              <col style="width:16.666666666666664%">
              <col style="width:16.666666666666664%">
              <col style="width:16.666666666666664%">
              <col style="width:16.666666666666664%">
              <col style="width:16.666666666666664%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="5" style="vertical-align:top;" id="d16349e839">Input</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d16349e842">Output</th>
              </tr>
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d16349e848">Customer ID</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d16349e851">Annual Health Check-up (Condition 1)</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d16349e854">BMI within Healthy Range (Condition 2)</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d16349e857">Participates in Fitness Program (Condition 3)</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d16349e860">Non-Smoker Status (Condition 4)</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d16349e864">Wellness Incentive Eligibility</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Customer ID" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e839 d16349e848 ">C001</td>

                <td data-label="Annual Health Check-up (Condition 1)" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e839 d16349e851 ">Yes</td>

                <td data-label="BMI within Healthy Range (Condition 2)" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e839 d16349e854 ">Yes</td>

                <td data-label="Participates in Fitness Program (Condition 3)" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e839 d16349e857 ">No</td>

                <td data-label="Non-Smoker Status (Condition 4)" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e839 d16349e860 ">Yes</td>

                <td data-label="Wellness Incentive Eligibility" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e842 d16349e864 ">Yes</td>

              </tr>
              <tr class="">
                <td data-label="Customer ID" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e839 d16349e848 ">C002</td>

                <td data-label="Annual Health Check-up (Condition 1)" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e839 d16349e851 ">Yes</td>

                <td data-label="BMI within Healthy Range (Condition 2)" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e839 d16349e854 ">No</td>

                <td data-label="Participates in Fitness Program (Condition 3)" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e839 d16349e857 ">Yes</td>

                <td data-label="Non-Smoker Status (Condition 4)" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e839 d16349e860 ">No</td>

                <td data-label="Wellness Incentive Eligibility" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e842 d16349e864 ">Yes</td>

              </tr>
              <tr class="">
                <td data-label="Customer ID" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e839 d16349e848 ">C003</td>

                <td data-label="Annual Health Check-up (Condition 1)" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e839 d16349e851 ">Yes</td>

                <td data-label="BMI within Healthy Range (Condition 2)" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e839 d16349e854 ">No</td>

                <td data-label="Participates in Fitness Program (Condition 3)" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e839 d16349e857 ">No</td>

                <td data-label="Non-Smoker Status (Condition 4)" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e839 d16349e860 ">Yes</td>

                <td data-label="Wellness Incentive Eligibility" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e842 d16349e864 ">Yes</td>

              </tr>
              <tr class="">
                <td data-label="Customer ID" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e839 d16349e848 ">C004</td>

                <td data-label="Annual Health Check-up (Condition 1)" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e839 d16349e851 ">Yes</td>

                <td data-label="BMI within Healthy Range (Condition 2)" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e839 d16349e854 ">Yes</td>

                <td data-label="Participates in Fitness Program (Condition 3)" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e839 d16349e857 ">Yes</td>

                <td data-label="Non-Smoker Status (Condition 4)" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e839 d16349e860 ">No</td>

                <td data-label="Wellness Incentive Eligibility" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e842 d16349e864 ">Yes</td>

              </tr>
              <tr class="">
                <td data-label="Customer ID" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e839 d16349e848 ">C005</td>

                <td data-label="Annual Health Check-up (Condition 1)" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e839 d16349e851 ">No</td>

                <td data-label="BMI within Healthy Range (Condition 2)" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e839 d16349e854 ">Yes</td>

                <td data-label="Participates in Fitness Program (Condition 3)" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e839 d16349e857 ">Yes</td>

                <td data-label="Non-Smoker Status (Condition 4)" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e839 d16349e860 ">Yes</td>

                <td data-label="Wellness Incentive Eligibility" class="slds-cell-wrap" style="vertical-align:top;" headers="d16349e842 d16349e864 ">No</td>

              </tr>
            </tbody>
          </table>

As the rule in this scenario uses a combination of AND and OR conditions, and at least one input column is required and uses the Equals operator, it’s considered simple, and an advanced decision table type must be used.