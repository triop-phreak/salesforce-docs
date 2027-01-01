---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ab6272cf8df6d26a94e91f7549ea336ffde658068e55290d975162b37591ae21
title: How Do the Fields Work Together in a Rebate Type?
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/user_rebates_create_program_rebate_type.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.user_rebates_create_program_rebate_type.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1df23c328810c25e145bd77f67c6c24719567cde7f9f4c79943c8f8093b3790e
description: Review the fields in a Program Rebate Type record and understand how they work together to create an incentive structure. You can create a rebate type from the Related tab of a Rebate Program record.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# How Do the Fields Work Together in a Rebate Type?

Review the fields in a Program Rebate Type record and understand how they work together to create an incentive structure. You can create a rebate type from the Related tab of a Rebate Program record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions that have Rebate Management enabled.</td></tr></tbody></table>

Make sure your admin has given you read and edit access to the Program Rebate Type object and a page layout with the relevant fields.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d51709e69">Field</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d51709e72">Description</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d51709e75">Key Considerations</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51709e69 ">Calculation Type</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d51709e72 ">Decide how to process transaction journal records. You can either calculate
            payouts on aggregated transaction records for a period, or for each transaction
            record.</td>

          <td data-label="Key Considerations" class="slds-cell-wrap" style="vertical-align:top;" headers="d51709e75 ">
            <p>Select Aggregate Based to aggregate the eligible transactions by a member or by
              member and product.</p>
            <p>Select Per Transaction to process payout for each eligible transaction.</p>
            <p>Select Custom if the admin creates a formula to process payouts.</p>
            <p style="margin-bottom:0;">Select Growth Based to aggregate the eligible transactions based on the current
              period and the same period from the previous year.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51709e69 ">Calculation Definition</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d51709e72 ">Select an active data processing engine definition to process the eligible
            transactions as per the calculation type.</td>

          <td data-label="Key Considerations" class="slds-cell-wrap" style="vertical-align:top;" headers="d51709e75 ">
            <p>The admin clones a predefined Data Processing Engine definition, or creates one
              from scratch. For more information, see <a href="https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_dpe_templates.htm&amp;release=264.0.0&amp;type=5" title="Rebate Management has Data Processing Engine (DPE) templates to help you aggregate transactions by different criteria and manage other rebate processes. Examples of processes are: converting order records into transaction journal records, validating ship-and-debit transactions, and calculating payouts at the parent-account level.">Data Processing Engine Templates with
                Rebate Management</a>.</p>
            <p style="margin-bottom:0;">To view the Calculation Definition field, you must have the View Setup and
              Configuration system permission.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51709e69 ">Aggregation Object</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d51709e72 ">The object that stores the aggregated values after the data processing engine
            runs.</td>

          <td data-label="Key Considerations" class="slds-cell-wrap" style="vertical-align:top;" headers="d51709e75 ">Use the default Rebate Member Product Aggregate object, or a custom object
            defined by the admin.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51709e69 ">Measure Type</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d51709e72 ">The type of payout benefit you want to offer.</td>

          <td data-label="Key Considerations" class="slds-cell-wrap" style="vertical-align:top;" headers="d51709e75 ">
            <ul>
              <li>Amount per Unit: Amount per unit of the quantity specified in the Measure
                Field.</li>

              <li>Percentage of Revenue: Percentage of revenue specified in the Measure
                Field.</li>

              <li>Fixed Amount: A flat amount benefit as per the benefit tier setup.</li>

              <li>Custom: Customize the payout based on a formula.</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51709e69 ">Measure Field</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d51709e72 ">The field in the specified aggregation object based on which the payout benefit
            is generated.</td>

          <td data-label="Key Considerations" class="slds-cell-wrap" style="vertical-align:top;" headers="d51709e75 ">
            <p>If the measure type is Amount per Unit and the benefit qualifier field is:</p>
            <ul>
              <li>Specified: The rebate amount is calculated by multiplying the measure field’s
                value with the benefit value.</li>

              <li>Not specified: The rebate amount is the measure field’s value.</li>

            </ul>
            <p>If the measure type is Percentage of Revenue and the benefit qualifier field
              is:</p>
            <ul>
              <li>Specified: The rebate amount is calculated by multiplying the measure field’s
                value with the benefit value and then dividing it by 100.</li>

              <li>Not specified: The rebate amount is the measure field’s value.</li>

            </ul>
            <p>If the measure type is Fixed Amount and the benefit qualifier field is:</p>
            <ul>
              <li>Specified: The rebate amount is equal to the benefit value.</li>

              <li>Not specified: The rebate amount is zero.</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51709e69 ">Benefit Qualifier Field</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d51709e72 ">The field in the selected aggregation object based on which the qualifying
            benefit value is fixed.</td>

          <td data-label="Key Considerations" class="slds-cell-wrap" style="vertical-align:top;" headers="d51709e75 ">To use the Stepped calculation method, select the same values for Measure Field
            and Benefit Qualifier Field.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51709e69 ">Calculation Method</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d51709e72 ">The calculation method for tiered benefits with measure type of Amount per Unit
            and Percentage of Revenue.</td>

          <td data-label="Key Considerations" class="slds-cell-wrap" style="vertical-align:top;" headers="d51709e75 ">
            <ul>
              <li>Retrospective: The full qualified benefit value is applied to the quantity or
                amount in the Measure Field.</li>

              <li>Stepped: The benefit value is apportioned based on the qualifying tiers.</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51709e69 ">Product Filter Type</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d51709e72 ">The filter criteria to apply for the products associated with the rebate
            type.</td>

          <td data-label="Key Considerations" class="slds-cell-wrap" style="vertical-align:top;" headers="d51709e75 ">
            <ul>
              <li>Include Products: Includes transactions containing the selected products for
                rebate amount calculations</li>

              <li>Exclude Products: Excludes transactions containing the selected products from
                rebate amount calculations</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51709e69 ">Unit of Measure</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d51709e72 ">The default unit of measure associated with the program rebate type.</td>

          <td data-label="Key Considerations" class="slds-cell-wrap" style="vertical-align:top;" headers="d51709e75 ">Optionally, convert the transactions in the Transaction Journal to this unit of
            measure before processing.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51709e69 ">Calculation Basis</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d51709e72 ">The basis for rebate payout or accrual amount calculation.</td>

          <td data-label="Key Considerations" class="slds-cell-wrap" style="vertical-align:top;" headers="d51709e75 ">
            <ul>
              <li>Payout: Benefit setup is used to calculate the rebate payout amount.</li>

              <li>Accrual: Calculates accrual amount based on the accrual rate. If the accrual
                rate isn’t provided, the benefit setup is used.</li>

              <li>Payout and Accrual: Benefit setup is used for rebate payout, and accrual rate is
                used for accrual amount calculation.</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51709e69 ">Accrual Rate</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d51709e72 ">The rate you want to accrue at for the rebate program member.</td>

          <td data-label="Key Considerations" class="slds-cell-wrap" style="vertical-align:top;" headers="d51709e75 ">This rate is in the same unit as the specified measure type, such as percent or
            amount.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d51709e69 ">Integratable</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d51709e72 ">A checkbox that determines whether the rebate type record is of type
            template.</td>

          <td data-label="Key Considerations" class="slds-cell-wrap" style="vertical-align:top;" headers="d51709e75 ">When selected, the record is available for integration with any standard or
            custom object such as a quote, contract, opportunity, or order. Eligible and applied
            rebates can be viewed for these objects.</td>

        </tr>
      </tbody>
    </table>

Rebate payout source calculations use BigDecimal for precision-safe rounding, ensuring that stored values, UI display, and API responses remain aligned. Decimal precision is applied consistently across all rebate payout source calculations.

For example, if the total transaction amount is 5,070.75 and a 10% benefit is applied, the rebate is calculated as 507.08, not 507.07. The value remains consistent across stored records, UI display, and API responses.

This feature is available by default for orgs created in Winter ’26. For orgs created before Winter ’26, contact your Salesforce representative to turn on the org value Rebate Management: Big Decimal Precision Enabled (set to 1). Users using the previous calculation method can continue with their existing behavior without making any changes.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-channel_revenue_mgmt-264-0-0-production-enus/e1aae3a3-d5b8-4769-83ab-f86a6670b993/images/icon_example.png)

Example

Here's an example that explains the difference between Retrospective and Stepped calculation methods.

As per a rebate type, when the transaction quantity is 50 units or less, a member gets a $10 rebate per unit. And, when the transaction quantity is 51 units or more, the member gets a $20 rebate per unit. For the month of January, the member records a total transaction quantity of 75 units.

- If the calculation method is Retrospective, the member is eligible for the second benefit. The total payout is $1500.
- If the calculation method is Stepped, the member is eligible for the second benefit. But the total payout is $500 for the first 50 units and $300 for the next 15 units.

#### See Also

- [How Are Rebate Payouts Calculated?](https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_how_are_payouts_calculated.htm&release=264.0.0&type=5 "Review the necessary steps to calculate rebate payouts for the members in a rebate program. Transaction Journal records are used as the input for calculation, and the output is stored in Rebate Member Payout records.")
- [Run a Rebate Program for AMER and LATAM Partners (Example)](https://help.salesforce.com/s/articleView?id=xcloud.user_rebates_run_rebate_program_example.htm&release=264.0.0&type=5 "This example shows how an automotive company creates a rebate program to reward its partners in the AMER and LATAM regions.")
- [How Are Accruals Calculated?](https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_how_are_accruals_calculated.htm&release=264.0.0&type=5 "Define the calculation basis of a rebate type and add an accrual rate to specify how to calculate accruals for members. Be better prepared with your finances for an ongoing period by accruing on a regular basis, even though the actual payout is settled at the end of a period. You can view the accrual and payout amounts of a member for each payout period.")