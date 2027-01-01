---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fabc60a94f97589c54c46dccee68d35733c06fd10396d131f9caf03a94bc1a82
title: Create Benefits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/user_rebates_adv_create_benefits.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.user_rebates_adv_create_benefits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0fb88e87b0b065a1bf726b64b504989695815913b2dbb6b861efdbe87cff823a
description: Add benefits to a rebate type to define qualifying ranges and benefit values for each range. View and edit benefits from the Benefits tab on a Rebate Type record.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Create Benefits

Add benefits to a rebate type to define qualifying ranges and benefit values for each range. View and edit benefits from the Benefits tab on a Rebate Type record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions that have Rebate and Accrual Management Advanced enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d13179e63">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d13179e63 ">To create a Program Rebate Type Benefit</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13179e63 ">Rebate and Accrual Management Advanced Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. Open the record of a rebate program, and select the Benefits related list on the Related tab. Or, from App Launcher search, enter Program Rebate Type Benefits, and then select Program Rebate Type Benefits.
2. From the Program Rebate Type Benefits page or the Benefits related list area, click Add Benefit.
3. Provide these details, and then save your changes.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d13179e116">Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d13179e119">Value</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d13179e116 ">Name</td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d13179e119 ">Name of the benefit.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d13179e116 ">Rebate Type</td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d13179e119 ">Name of the rebate type to which you associate a benefit. When you create
                  benefits from the Related tab of a rebate type, this value defaults to the
                  current rebate type.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d13179e116 ">Status</td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d13179e119 ">
                  <p>Status of the benefit. </p><a name="user_rebates_adv_create_benefits__ul_cc3_gmy_xjc"><!-- --></a>
                  <ul id="user_rebates_adv_create_benefits__ul_cc3_gmy_xjc">
                    <li>Active</li>

                    <li>Inactive</li>

                  </ul>
                  <p style="margin-bottom:0;">Only active benefits are considered for accrual calculations.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d13179e116 ">Minimum Range Value</td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d13179e119 ">The minimum quantity or revenue to qualify a transaction for a benefit
                  tier. The measure is specified in the Benefit Qualifier Field of the rebate
                  type.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d13179e116 ">Maximum Range Value</td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d13179e119 ">The maximum quantity or revenue to qualify a transaction for a benefit
                  tier. The measure is specified in the Benefit Qualifier Field of the rebate
                  type.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d13179e116 ">Product</td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d13179e119 ">
                  <p>If the benefit structure varies by product, select a product. </p>
                  <p style="margin-bottom:0;">When
                    benefit mappings are configured, the engine first looks for an exact match
                    between the benefit's mapped field value and the transaction data. If no exact
                    match is found, benefit will not be applied to the transaction.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d13179e116 ">Applied Benefit</td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d13179e119 ">The benefit value applied for calculating the accrual. The unit of measure
                  is specified in the Measure Type of a rebate type. The value to which the
                  benefit is applied is specified in the Measure Field of a rebate type.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d13179e116 ">Maximum Measure Field Value</td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d13179e119 ">To cap the benefit for a tier at a certain quantity or amount, specify a
                  value.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d13179e116 ">Effective Start Date</td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d13179e119 ">The date from which the benefit is effective for accrual calculations. The
                  date must be between the start and end dates of the rebate program.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d13179e116 ">Effective End Date</td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d13179e119 ">The date until when the benefit is effective for accrual calculations. The
                  date must be between the start and end dates of the rebate program.</td>

              </tr>
            </tbody>
          </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-channel_revenue_mgmt-264-0-0-production-enus/e1aae3a3-d5b8-4769-83ab-f86a6670b993/images/icon_note.png)

Note

- Ensure benefit effective dates fully cover all accrual periods defined for the program.
- You can't change a benefit that has accrual calculations associated with it.
- The maximum range value of a tier can't overlap with the minimum range value for the next tier.
- Calculated values remain aligned across the user interface, API responses, and stored records.
- The system defaults to 2 decimal places, but can be configured to support higher precision (up to 6) depending on your org's multicurrency settings.
- The Benefit type (Payout, Accrual, or Payout and Accrual) must match the Calculation Basis selected on the parent Program Rebate Type.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-channel_revenue_mgmt-264-0-0-production-enus/e1aae3a3-d5b8-4769-83ab-f86a6670b993/images/icon_example.png)

Example

A revenue-based rebate type has the following fields defined:

- Measure Type: Percentage of Revenue
- Measure Field: Total Transaction Amount
- Benefit Qualifier Field: Total Transaction Amount

Here are the two benefit tiers associated with the rebate type:

    
| Name | Minimum Range Value | Maximum Range Value | Maximum Measure Field Value | Applied Benefit |
| --- | --- | --- | --- | --- |
| Silver Tier | 0 | $9,999 | Leave it blank | 5 |
| Gold Tier | $10,000 | Leave it blank | Leave it blank | 8 |

- For the silver tier: A 5% accrual is calculated on the total transaction amount when the total transaction amount is $9,999 or less.
- For the gold tier: An 8% accrual is calculated on the total transaction amount when the total transaction amount is $10,000 or more.

If a member records a total transaction amount of $70,000 in an accrual period, the Gold Tier applies to $70,000. The member's accrued amount for this accrual period is $5,600 (8% of $70,000).