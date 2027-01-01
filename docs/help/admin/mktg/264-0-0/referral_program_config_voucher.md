---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6c655f309113dcdc48169bd9cbacbe5d5409dd56a9f45e93d5cd752196a55a06
title: Voucher Redemption
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/referral_program_config_voucher.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.referral_program_config_voucher.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 10454884e64af7c1d41720bcef47dc8afa411a1985b938b887753f1c0d426325
description: Use the Redeem Voucher API to redeem the vouchers that advocates and their referred friends use. Integrate the Redeem Voucher API with one or more of your external systems where vouchers are redeemed. For example, you can integrate the API with the ecommerce site and POS system where customers use their voucher.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Voucher Redemption

Use the Redeem Voucher API to redeem the vouchers that advocates and their referred friends use. Integrate the Redeem Voucher API with one or more of your external systems where vouchers are redeemed. For example, you can integrate the API with the ecommerce site and POS system where customers use their voucher.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Referral Marketing</td></tr></tbody></table>

## Redeem Voucher Business API

To learn about the Redeem Voucher API’s resource, request body, and response body, see [Redeem Vouchers](https://developer.salesforce.com/docs/atlas.en-us.referral_marketing.meta/referral_marketing/connect_resources_redeem_voucher_referral_member.htm) in the Referral Marketing Developer Guide.

## Redeem Vouchers Issued to Advocates

To redeem a voucher that’s used by an advocate, run the API with the code of the redeemed voucher and the advocate’s membership number or Loyalty Program Member ID.

## Redeem Vouchers Issued to Referred Friends

To redeem a voucher that’s used by a referred friend, run the API with the code of the redeemed voucher and the referred friend’s Contact ID.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-referral_marketing-264-0-0-production-enus/1fcdb600-30a8-4eeb-a7c1-9486e9b9f569/images/icon_tip.png)

Tip If advocates and their referred friends are issued a fixed value voucher that’s partially redeemable, specify the amount that was redeemed. The amount remaining in the voucher is automatically calculated and can be used in a subsequent purchase. After the voucher is partially redeemed, the status of the voucher remains as Issued. If the redemption amount isn’t specified for a partially redeemable voucher, the complete voucher amount is redeemed and the voucher status is changed to Redeemed. If multiple currencies are enabled in the org, specify the currency that the amount is redeemed in.

## What Happens After Vouchers are Redeemed

 
| Redemption Scenario | What Happens |
| --- | --- |
| A single use voucher is redeemed | The status of the voucher is changed to Redeemed and the use date is updated to the current date. |
| A partially redeemable voucher wasn’t redeemed for its full amount | The redeemed value of the voucher is updated with the specified redemption amount and the remaining value of the voucher is automatically calculated. |
| A partially redeemable voucher was completely redeemed during the second use | The status of the voucher is changed to Redeemed and the use date is updated to the current date. The redeemed amount is updated with the value that was redeemed across the two purchases and the remaining value is updated to zero. |

## What Happens to Vouchers That Are Past Their Expiration Date

An automated process expires unredeemed and partially redeemed vouchers that are past their expiration date daily. The automated process can expire up to two million vouchers in a day.

If your brand requires to expire more than two million vouchers in a day, the admin can design a batch Apex job to expire the vouchers that the automated process didn’t expire.