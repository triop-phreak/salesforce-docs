---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8d7ac5aba7519c9471c19007d632b4f5962d20d3e794e33c99bc6ac997722a0c
title: Create Benefits for a Rebate Type
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/user_rebates_create_benefits.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.user_rebates_create_benefits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ffe04292c950650edbe64c61a281dc6bf6da92c923a80bb72f2b3324f2a5b2b7
description: Add benefits to a rebate type to define qualifying ranges and benefit values for each range. View and edit benefits from the Benefits tab on a Rebate Type record.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Create Benefits for a Rebate Type

Add benefits to a rebate type to define qualifying ranges and benefit values for each range. View and edit benefits from the Benefits tab on a Rebate Type record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions that have Rebate Management enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d5114e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5114e66 ">To create a Program Rebate Type Benefit</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5114e66 ">Rebate Management Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. Open the record of a rebate program, and select the **Benefits** related list on the Related tab. Or, from App Launcher search, enter Program Rebate Type Benefits, and then select **Program Rebate Type Benefits**.
2. From the Program Rebate Type Benefits page or the Benefits related list area, click **Add Benefit**.
3. Provide these details, and then save your changes.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d5114e131">Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d5114e134">Value</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5114e131 ">Name</td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d5114e134 ">Name of the benefit.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5114e131 ">Rebate Type</td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d5114e134 ">Name of the rebate type to which you associate a benefit. When you create
                  benefits from the Related tab of a rebate type, this value defaults to the
                  current rebate type.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5114e131 ">Status</td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d5114e134 ">
                  <p>Status of the benefit.</p>
                  <ul>
                    <li>Active</li>

                    <li>Inactive</li>

                  </ul>
                  <p style="margin-bottom:0;">Only active benefits are considered for payout calculations.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5114e131 ">Minimum Range Value</td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d5114e134 ">The minimum quantity or revenue to qualify a transaction for a benefit
                  tier. The measure is specified in the Benefit Qualifier Field of the rebate
                  type.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5114e131 ">Maximum Range Value</td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d5114e134 ">The maximum quantity or revenue to qualify a transaction for a benefit
                  tier. The measure is specified in the Benefit Qualifier Field of the rebate
                  type.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5114e131 ">Product</td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d5114e134 ">If the benefit structure varies by product, select a product.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5114e131 ">Applied Benefit</td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d5114e134 ">The benefit value applied for calculating the payout. The unit of measure
                  is specified in the Measure Type of a rebate type. The value to which the
                  benefit is applied is specified in the Measure Field of a rebate type.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5114e131 ">Maximum Measure Field Value</td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d5114e134 ">To cap the benefit for a tier at a certain quantity or amount, specify a
                  value.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5114e131 ">Effective Start Date</td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d5114e134 ">The date from which the benefit is effective for payout calculations. The
                  date must be between the start and end dates of the rebate program.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5114e131 ">Effective End Date</td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d5114e134 ">The date until when the benefit is effective for payout calculations. The
                  date must be between the start and end dates of the rebate program.</td>

              </tr>
            </tbody>
          </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-channel_revenue_mgmt-264-0-0-production-enus/e1aae3a3-d5b8-4769-83ab-f86a6670b993/images/icon_note.png)

Note

- You can’t change a benefit that has payouts associated with it.
- The maximum range value of a tier can’t overlap with the minimum range value for the next tier.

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
| Gold Tier | $10,000 | Leave it blank | $50,000 | 8 |

- For the silver tier: A 5% rebate is offered on the current transaction amount when the total transaction amount is less than $9,999.
- For the gold tier: An 8% rebate is offered on the current transaction amount when the total transaction amount is more than $10,000.

If a member records a total transaction amount of $70,000 in a payout period, the Gold Tier benefits apply to $50,000. So, the member is eligible for a payout of $4,000 (8% of $50,000).

#### See Also

- [How Are Rebate Payouts Calculated?](https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_how_are_payouts_calculated.htm&release=264.0.0&type=5 "Review the necessary steps to calculate rebate payouts for the members in a rebate program. Transaction Journal records are used as the input for calculation, and the output is stored in Rebate Member Payout records.")
- [Run a Rebate Program for AMER and LATAM Partners (Example)](https://help.salesforce.com/s/articleView?id=xcloud.user_rebates_run_rebate_program_example.htm&release=264.0.0&type=5 "This example shows how an automotive company creates a rebate program to reward its partners in the AMER and LATAM regions.")