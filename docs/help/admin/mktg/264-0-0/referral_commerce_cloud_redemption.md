---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 90d10f1500cebae1faaed7eb778ee4c97ac1488f27e58d4d84dd61a987f57051
title: Voucher Redemption for Order Payment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/referral_commerce_cloud_redemption.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.referral_commerce_cloud_redemption.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f13413c196d9414d2ec2fa56e31c8f1add0e5c1fc24a1ff82ba1ead410b699a0
description: Referral program members can use their issued vouchers to pay for orders. Members can pay for an order with vouchers, and other payment methods.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Voucher Redemption for Order Payment

Referral program members can use their issued vouchers to pay for orders. Members can pay for an order with vouchers, and other payment methods.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Referral Marketing</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-referral_marketing-264-0-0-production-enus/1fcdb600-30a8-4eeb-a7c1-9486e9b9f569/images/icon_note.png)

Note Before members use points and vouchers to place orders, admins must ensure that your referral program points and vouchers are active payment methods for the site in Business Manager. Admins must also ensure that a value is specified in the Cost per Unit field of the referral program's non-qualifying Referral Program Currency record. This value is also stored in the customer's record on the site.

## Redeem Vouchers for an Order

Members can view the vouchers that they can apply for an order on the Redeem Vouchers section of the payment page. The B2C Commerce site admin defines the number of vouchers members can redeem for an order.

After a member applies a voucher, the member can view the value that's deducted from their payable amount in the order summary. By default, the available voucher value is redeemed for an order.

## Review Payment Details

After an order is placed, members' can view the points redeemed and the voucher value used in the order receipt.

B2C Commerce admins can view the points redeemed and the voucher value used for an order by reviewing the payment details of an order in Business Manager.

## How are Redeemed Vouchers Updated?

After a voucher is redeemed for an order, here's how the Voucher record is updated in Referral Marketing:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8815e105">Scenario</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8815e108">Fields</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d8815e105 ">Member redeemed the complete value for a voucher that's not partially
              redeemable.</td>

            <td data-label="Fields" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d8815e108 ">The Voucher record is moved to the Redeemed status.</td>

          </tr>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d8815e105 ">Member partially redeemed a voucher that's not partially redeemable.</td>

          </tr>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d8815e105 ">Member redeemed the complete value for a voucher that's partially redeemable.</td>

          </tr>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d8815e105 ">Member partially redeemed a voucher that's partially redeemable.</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d8815e108 ">The partially redeemed amount is deducted from the voucher and the member can redeem
              the remaining voucher amount for subsequent orders.</td>

          </tr>
        </tbody>
      </table>

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-referral_marketing-264-0-0-production-enus/1fcdb600-30a8-4eeb-a7c1-9486e9b9f569/images/icon_tip.png)

Tip The details of the redeemed or partially redeemed vouchers are also associated with the Redemption type transaction journals as Transaction Journal Voucher Redemption records.