---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d99c25063813fc2fe629a9d6ad4e571f9d6a722d320d4a3dea57b10645cba5e0
title: Adjust Payout Amounts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/user_rebates_payout_adjustments.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.user_rebates_payout_adjustments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0a00023539638221b954fa3f5761799be2cefe0153d1423964feadde76e1c439
description: Adjust payout amounts for a member and get the updates approved. Program managers can adjust the system-calculated payout amount for a period to reverse or roll back the payouts for a member. Typical use cases include changes in incentive terms, or when the payout amounts are adjusted for other amounts such as enrollment fee, or previous balance. Adjustments can be submitted for approval using the standard approval flow.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Adjust Payout Amounts

Adjust payout amounts for a member and get the updates approved. Program managers can adjust the system-calculated payout amount for a period to reverse or roll back the payouts for a member. Typical use cases include changes in incentive terms, or when the payout amounts are adjusted for other amounts such as enrollment fee, or previous balance. Adjustments can be submitted for approval using the standard approval flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer </strong>Editions that have Rebate Management enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d27742e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d27742e63 ">To adjust payouts</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d27742e63 ">Rebate Management Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. On a Rebate Program Member Payout record, click **New** on the Adjustments related list.
2. Provide the following details:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27742e115">Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27742e118">Description</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27742e121">Example Value</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d27742e115 ">Name</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27742e118 ">Name of the adjustment record.</td>

                <td data-label="Example Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d27742e121 ">Adjustment for participation fee.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d27742e115 ">Member Payout</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27742e118 ">This field is autopopulated when you create adjustments from the Adjustments related
                  list of a member payout record.</td>

                <td data-label="Example Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d27742e121 ">Acme Jan FY21 Payout</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d27742e115 ">Adjustment Amount</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27742e118 ">The amount to be adjusted from the current payout amount. Enter a positive or
                  negative value.</td>

                <td data-label="Example Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d27742e121 ">-250</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d27742e115 ">Comment</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27742e118 ">Reason for adjustment.</td>

                <td data-label="Example Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d27742e121 ">Deducting the annual fee for participating in rebate programs.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d27742e115 ">Status</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27742e118 ">
                  <p>Status of the adjustment.</p>
                  <ul>
                    <li>Under Review: An adjustment is created with this status.</li>

                    <li>Approved: If the adjustment is approved, the status is changed to approved.</li>

                    <li>Rejected: If the adjustment is rejected, the status is changed to rejected.</li>

                  </ul>
                </td>

                <td data-label="Example Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d27742e121 ">Under Review</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d27742e115 ">Approval Date</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27742e118 ">Autopopulated when the approval process is triggered and the adjustment is
                  processed.</td>

                <td data-label="Example Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d27742e121 ">This field is blank when the record is created.</td>

              </tr>
            </tbody>
          </table>
3. Click **Save**.

![The New Rebate Payout Adjustment page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-channel_revenue_mgmt-264-0-0-production-enus/e1aae3a3-d5b8-4769-83ab-f86a6670b993/channel_revenue_mgmt/images/adjust_payout_amounts.png)

After an adjustment is approved through an approval process, view the updated payout amount on the Payouts tab of a Member record. You can’t make further updates to an adjustment after it’s approved or rejected.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-channel_revenue_mgmt-264-0-0-production-enus/e1aae3a3-d5b8-4769-83ab-f86a6670b993/images/icon_note.png)

Note

You can’t create adjustments for payouts in Approved or Rejected statuses.