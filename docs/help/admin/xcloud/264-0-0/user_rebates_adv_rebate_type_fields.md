---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 11a64623b7efae481719b7d1cf8c765a83a3ee1fb1db6675e8923c6c5a5ce4c4
title: Rebate Type Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/user_rebates_adv_rebate_type_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.user_rebates_adv_rebate_type_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9db04c2fc488be842a03539dcdc710fa9fba8a51b3cda7d211e721cf96015205
description: Review the fields in a Program Rebate Type record and understand how they work together to create an incentive structure. You can create a rebate type from the Related tab of a Rebate Program record.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Rebate Type Fields

Review the fields in a Program Rebate Type record and understand how they work together to create an incentive structure. You can create a rebate type from the Related tab of a Rebate Program record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions that have Rebate and Accrual Management Advanced enabled.</td></tr></tbody></table>

Make sure your admin has given you read and edit access to the Program Rebate Type object and a page layout with the relevant fields.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12353e66">Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12353e69">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12353e72">Key Considerations</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d12353e66 ">Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12353e69 ">A unique name for the program rebate type.</td>

            <td data-label="Key Considerations" class="slds-cell-wrap" style="vertical-align:top;" headers="d12353e72 ">-</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d12353e66 ">Status</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12353e69 ">
              <p>Set the status of the program rebate type. </p><a name="user_rebates_adv_rebate_type_fields__ul_sn2_kwx_xjc"><!-- --></a>
              <ul id="user_rebates_adv_rebate_type_fields__ul_sn2_kwx_xjc">
                <li>Active</li>

                <li>Inactive</li>

              </ul>
            </td>

            <td data-label="Key Considerations" class="slds-cell-wrap" style="vertical-align:top;" headers="d12353e72 ">-</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d12353e66 ">Rebate Program</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12353e69 ">The rebate program to which the program rebate type is associated with.</td>

            <td data-label="Key Considerations" class="slds-cell-wrap" style="vertical-align:top;" headers="d12353e72 ">-</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d12353e66 ">Product Filter Type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12353e69 ">The filter criteria to apply for the products associated with the rebate type. </td>

            <td data-label="Key Considerations" class="slds-cell-wrap" style="vertical-align:top;" headers="d12353e72 "><a name="user_rebates_adv_rebate_type_fields__ul_kbz_nwx_xjc"><!-- --></a>
              <ul id="user_rebates_adv_rebate_type_fields__ul_kbz_nwx_xjc">
                <li>Include Products: Includes transactions containing the selected products for
                  rebate amount calculations. </li>

                <li>Exclude Products: Excludes transactions containing the selected products from
                  rebate amount calculations</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d12353e66 ">Calculation Type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12353e69 ">Determines how to process transaction journal records for payouts.</td>

            <td data-label="Key Considerations" class="slds-cell-wrap" style="vertical-align:top;" headers="d12353e72 "><a name="user_rebates_adv_rebate_type_fields__ul_ugf_xdn_ykc"><!-- --></a>
              <ul id="user_rebates_adv_rebate_type_fields__ul_ugf_xdn_ykc">
                <li>Aggregate Based: Aggregates eligible transactions for the period (by member,
                  or by member and product) and calculates the payout on the aggregated total. Use
                  for volume- and revenue-based tiered rebates. </li>

                <li>Per Transaction: Calculates a payout for each transaction record as it's
                  processed, without period aggregation. Also called Process Per Transaction Per
                  Member. Use for flat per-transaction rebates that pay out immediately. </li>

                <li>Growth Based: Compares the current period's volume or revenue with the same
                  period in the prior year, and pays out based on the growth achieved. Also called
                  Year Over Year Growth Aggregate Based. </li>

              </ul>
              <p style="margin-bottom:0;">When Calculation Type is set to Growth Based, you must populate Growth
                Qualifier Dimension, Growth Measure Dimension, and Growth Frequency. Without
                these, the engine cannot establish a baseline period to calculate
                growth.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d12353e66 ">Measure Type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12353e69 ">The type of accrual benefit you want to offer. </td>

            <td data-label="Key Considerations" class="slds-cell-wrap" style="vertical-align:top;" headers="d12353e72 "><a name="user_rebates_adv_rebate_type_fields__ul_pn4_pwx_xjc"><!-- --></a>
              <ul id="user_rebates_adv_rebate_type_fields__ul_pn4_pwx_xjc">
                <li>Amount per Unit: Amount per unit of the quantity specified in the Measure
                  Field. </li>

                <li>Percentage of Revenue: Percentage of revenue specified in the Measure
                  Field.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d12353e66 ">Measure Field</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12353e69 ">The field in the specified aggregation object based on which the accrual or
              payout is calculated.</td>

            <td data-label="Key Considerations" class="slds-cell-wrap" style="vertical-align:top;" headers="d12353e72 ">
              <p>If the measure type is Amount per Unit and the benefit qualifier field is: </p><a name="user_rebates_adv_rebate_type_fields__ul_wdn_qwx_xjc"><!-- --></a>
              <ul id="user_rebates_adv_rebate_type_fields__ul_wdn_qwx_xjc">
                <li>Specified: The rebate amount is calculated by multiplying the measure field's
                  value with the benefit value. </li>

                <li>Not specified: The rebate amount is the measure field's value. </li>

              </ul>
              <p>If the measure type is Percentage of Revenue and the benefit qualifier field
                is: </p><a name="user_rebates_adv_rebate_type_fields__ul_b5x_swx_xjc"><!-- --></a>
              <ul id="user_rebates_adv_rebate_type_fields__ul_b5x_swx_xjc">
                <li>Specified: The rebate amount is calculated by multiplying the measure field's
                  value with the benefit value and then dividing it by 100. </li>

                <li>Not specified: The rebate amount is the measure field's value. </li>

              </ul>
              <p>If the measure type is Fixed Amount and the benefit qualifier field is:
              </p><a name="user_rebates_adv_rebate_type_fields__ul_awh_5wx_xjc"><!-- --></a>
              <ul id="user_rebates_adv_rebate_type_fields__ul_awh_5wx_xjc">
                <li>Specified: The rebate amount is equal to the benefit value. </li>

                <li>Not specified: The rebate amount is zero.</li>

              </ul>
              <p style="margin-bottom:0;">Only Number and Currency type fields from the Transaction Journal can be
                configured as the Measure Field.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d12353e66 ">Benefit Qualifier Field</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12353e69 ">The field in the selected aggregation object based on which the qualifying
              benefit value is fixed.</td>

            <td data-label="Key Considerations" class="slds-cell-wrap" style="vertical-align:top;" headers="d12353e72 ">
              <p>To use the Stepped calculation method, select the same values for Measure Field
                and Benefit Qualifier Field. </p>
              <p style="margin-bottom:0;">Only Number and Currency type fields from the
                Transaction Journal can be configured as the Benefit Qualifier Field. When the
                Benefit Qualifier Field differs from the Measure Field, the engine ingests two
                input records — one for tier qualification and one for the measure.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d12353e66 ">Calculation Method</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12353e69 ">The calculation method for tiered benefits with measure type of Amount per Unit
              and Percentage of Revenue. The Advanced engine accurately handles high-volume
              transactions that cross tier thresholds within a single run.</td>

            <td data-label="Key Considerations" class="slds-cell-wrap" style="vertical-align:top;" headers="d12353e72 "><a name="user_rebates_adv_rebate_type_fields__ul_l4m_vwx_xjc"><!-- --></a>
              <ul id="user_rebates_adv_rebate_type_fields__ul_l4m_vwx_xjc">
                <li>Retrospective: The full qualified benefit value is applied to the quantity or
                  amount in the Measure Field. </li>

                <li>Stepped: The benefit value is apportioned based on the qualifying tiers.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d12353e66 ">Unit of Measure</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12353e69 ">The default unit of measure associated with the program rebate type.</td>

            <td data-label="Key Considerations" class="slds-cell-wrap" style="vertical-align:top;" headers="d12353e72 ">Optionally, convert the transactions in the Transaction Journal to this unit of
              measure before processing.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d12353e66 ">Calculation Basis</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12353e69 ">The basis for calculation.</td>

            <td data-label="Key Considerations" class="slds-cell-wrap" style="vertical-align:top;" headers="d12353e72 ">
              <p>Select one of these values:</p><a name="user_rebates_adv_rebate_type_fields__ul_mng_22n_ykc"><!-- --></a>
              <ul id="user_rebates_adv_rebate_type_fields__ul_mng_22n_ykc">
                <li>Accrual: The engine calculates accrued amounts only. </li>

                <li>Payout: The engine calculates payout amounts only. </li>

                <li>Payout and Accrual : The engine calculates both, producing separate output
                  records for each. In all cases, the engine uses benefit tier values to calculate
                  amounts based on transaction data processed in Data Cloud. </li>

              </ul>
              <p style="margin-bottom:0;"> If Calculation Basis is set to Payout and Accrual, ensure the parent Rebate
                Program has both Accrual Periods and Payout Periods defined and
                generated.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d12353e66 ">Aggregation Criteria</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12353e69 ">Defines how transactions are grouped for accrual calculations. (e.g., by Member
              only, or by Member and Product).</td>

            <td data-label="Key Considerations" class="slds-cell-wrap" style="vertical-align:top;" headers="d12353e72 ">
              <p>Configured via Program Rebate Type Aggregation Field records. </p>
              <p style="margin-bottom:0;">For Advanced
                rebate types, Aggregation Criteria must always include Member. Without
                Member-level aggregation, transaction rollups cannot be executed.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d12353e66 ">Source Matching Field</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12353e69 ">Field used to find the related rebate program member for a transaction journal
              record.</td>

            <td data-label="Key Considerations" class="slds-cell-wrap" style="vertical-align:top;" headers="d12353e72 ">The Advanced engine uses this field to link Transaction Journals to members in
              Data Cloud.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d12353e66 ">Accrual Calculation Method</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12353e69 ">The method for calculating accrual.</td>

            <td data-label="Key Considerations" class="slds-cell-wrap" style="vertical-align:top;" headers="d12353e72 "><a name="user_rebates_adv_rebate_type_fields__ul_g2d_xwx_xjc"><!-- --></a>
              <ul id="user_rebates_adv_rebate_type_fields__ul_g2d_xwx_xjc">
                <li>Retrospective: The rebate is applied to all units once a higher tier is
                  reached. The new rate applies to all units, not just the additional ones. </li>

                <li>Stepped: The rebate is calculated for each tier separately.</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

Here's an example that explains the difference between Retrospective and Stepped accrual calculation methods.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-channel_revenue_mgmt-264-0-0-production-enus/e1aae3a3-d5b8-4769-83ab-f86a6670b993/images/icon_example.png)

Example

As per a rebate type, when the transaction quantity is 50 units or less, a member gets a $10 accrual per unit. When the transaction quantity is 51 units or more, the member gets a $20 accrual per unit. For the month of January, the member records a total transaction quantity of 75 units.

If the calculation method is Retrospective, the member qualifies for the second benefit tier. The $20 rate is applied to all 75 units, resulting in a total accrued amount of $1,500.

If the calculation method is Stepped, the accrual is calculated for each tier separately. The first 50 units are accrued at $10 per unit ($500), and the remaining 25 units are accrued at $20 per unit ($500), resulting in a total accrued amount of $1,000.