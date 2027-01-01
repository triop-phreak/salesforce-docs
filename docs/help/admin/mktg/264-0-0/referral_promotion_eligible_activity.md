---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aac082383988bfb9f03384e06be3c61e968cac1db5bc14842fc6b65a8848df2c
title: Eligible Activities for Promotions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/referral_promotion_eligible_activity.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.referral_promotion_eligible_activity.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1d0783b179f4627a4207ae10236fb3f0bd881c4bee2e5dd256eb8c821b8070f2
description: A promotion rewards advocates and their referred friends when an eligible activity is completed. Before you create a referral promotion, decide the promotion's eligible activities for advocates and their referred friends. Eligible activities are represented as journal subtypes in Salesforce.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Eligible Activities for Promotions

A promotion rewards advocates and their referred friends when an eligible activity is completed. Before you create a referral promotion, decide the promotion's eligible activities for advocates and their referred friends. Eligible activities are represented as journal subtypes in Salesforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Referral Marketing</td></tr></tbody></table>

## Journal Type and Journal Subtype Usage

- Journal type—Used to identify activities that belong to advocates and their referred friends.
- Journal subtype—Used to uniquely identify the type of activity completed by advocates and their friends.

## Default Journal Type and Journal Subtype

Referral Marketing comes with one journal type: Referral. There’s also a set of journal subtypes associated with the Referral journal type by default.

- Advocate Enrollment—Used to identity an activity where an advocate has joined a promotion.
    
    You can't reward advocates for joining a promotion.
- Referral Sign Up—Used to identify an activity where a referred friend signs up with the brand.
- Referral Purchase—Used to identify an activity where a referred friend completes a purchase after signing up with the brand.
- Advocate Purchase—Used to identify an activity where an advocate completes a purchase.
- Advocate Reward—Used to identify the activity where the referral promotion rewards the advocate.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-referral_marketing-264-0-0-production-enus/1fcdb600-30a8-4eeb-a7c1-9486e9b9f569/images/icon_tip.png)

Tip To view the journal types and subtypes that are available in your org, you can access the list views from the App Launcher.

## Eligible Activities of Your Promotion

Apart from the Advocate Enrollment journal subtype, you can use any of the other journal subtypes to identify the activities for which you want to reward advocates and their referred friends.

The journal subtypes that are provided by default don't always relate to the activities that you want to qualify for rewards. You can create journal subtypes and name them based on the activities you want to qualify for rewards. The journal subtypes that you create must be associated with the Referral journal type.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-referral_marketing-264-0-0-production-enus/1fcdb600-30a8-4eeb-a7c1-9486e9b9f569/images/icon_example.png)

Example The marketing manager of a bank wants to reward referred friends for opening an account and wants to reward advocates when their friends complete their first credit card transaction. For these two eligible activities, the marketing manager creates two journal subtypes: Referred Friend Opened Bank Account and Referred Friend Completed First Bank Transaction.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-referral_marketing-264-0-0-production-enus/1fcdb600-30a8-4eeb-a7c1-9486e9b9f569/images/icon_example.png)

Example The marketing manager at a retail brand wants to reward advocates when their referred friends sign up, and reward friends after they complete a purchase of US$75 or above. For the advocate's eligible activity, the marketing manager decides to reuse the Referral Sign Up journal type. For the friend's eligible activity, the marketing manager creates a journal subtype named Friend's Order Value is $75.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-referral_marketing-264-0-0-production-enus/1fcdb600-30a8-4eeb-a7c1-9486e9b9f569/images/icon_tip.png)

Tip Often brands tend to run multiple referral promotions where advocates and their friends are rewarded for the same activity across promotions. Marketing teams can create a set of journal subtypes that represent all the activities for which the brand's referral promotions can offer rewards and reuse the journal subtypes across similar promotions.