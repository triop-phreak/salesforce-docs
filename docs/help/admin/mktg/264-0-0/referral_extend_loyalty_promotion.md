---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e8a66f60e41d8e7ea2a755a450a84605819ac875f3f8cd63338c225cd0d8f5d6
title: Run Referral Promotions As Part of the Company's Loyalty Program
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/referral_extend_loyalty_promotion.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.referral_extend_loyalty_promotion.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4389c78bbd70f3fc6f313a2801eadcee4f0f259bde442a2ee500411ce5632e00
description: In orgs that have both Loyalty Management and Referral Marketing, marketing managers can run referral promotions as part of the company's loyalty program. Your company can run a referral promotion that's targeted towards members of the company's loyalty program. With loyalty program members as advocates of your referral promotion, you can generate high-quality referrals from customers who are already trust your brand. The referral promotion increases the engagement of loyalty program members with the brand by offering members rewards for the referrals.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Run Referral Promotions As Part of the Company's Loyalty Program

In orgs that have both Loyalty Management and Referral Marketing, marketing managers can run referral promotions as part of the company's loyalty program. Your company can run a referral promotion that's targeted towards members of the company's loyalty program. With loyalty program members as advocates of your referral promotion, you can generate high-quality referrals from customers who are already trust your brand. The referral promotion increases the engagement of loyalty program members with the brand by offering members rewards for the referrals.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Referral Marketing</td></tr></tbody></table>

## Prerequisites for Creating a Promotion

Based on your referral promotion's requirements, here are a few prerequisites that you've to complete before you create a referral promotion for a loyalty program:

 
| Business Scenario | Things to Keep in Mind |
| --- | --- |
| Create a promotion using the Refer a Friend referral promotion template | There are no prerequisites. You can create the promotion from your loyalty program. |
| Create a promotion that offers the same vouchers as the company's referral program | From your referral program, clone the voucher definition that you want to use and change the voucher definition's loyalty program to the loyalty program for which you want to run the referral promotion. |
| Create a promotion using a referral promotion template | From your referral program, clone the promotion template that you want to use and change the promotion template's loyalty program to the loyalty program for which you want to create the referral promotion. |

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-referral_marketing-264-0-0-production-enus/1fcdb600-30a8-4eeb-a7c1-9486e9b9f569/images/icon_tip.png)

Tip If you can't find the New Referral Promotion button on your loyalty program's Promotion related list, ask the admin to add the button to the Promotion page layout that you’re viewing.

## Things to Keep in Mind After Creating a Promotion

Based on your referral promotion's requirements, here are a few things to keep in mind after you create a referral promotion for a loyalty program:

 
| Business Scenario | Things to Keep in Mind |
| --- | --- |
| View a promotion's journey | On the Loyalty Management app, the app's Promotion page layout is used to display Promotion records. If you want to view a referral promotion's journey, open the promotion from the Referral Marketing app. |
| View advocates who have joined for a promotion and their referrals | On the Loyalty Management app, the app's Promotion page layout is used to display Promotion records. If you want to view the advocates of a promotion and view the promotion's referrals, open the promotion from the Referral Marketing app. |
| View the vouchers that a member has received for their referrals | After a voucher is issued to a member for their referral, you can view the voucher on the member's Loyalty Program Member record and Person Account record. |
| View the voucher that a referred friend has received | After a voucher is issued to a referred friend, you can view the voucher on the friend's Person Account record. |