---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3d5390582b878dae3284ab90586fcc13be3ae11e5cc755a3d8a169a8dd81b463
title: Eligible Activities for Promotions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/b2b_referral_promotion_prereq_eligible_activties.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.b2b_referral_promotion_prereq_eligible_activties.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4aa4c03429878f96a10dfb7e3fbd82ad4d00355e10900f361cb063276955a069
description: A promotion rewards advocates and their referred parties when an eligible activity is completed. Before you create a referral promotion, decide the promotion's eligible activities for advocates and their referred parties. Eligible activities are represented as journal subtypes in Salesforce.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Eligible Activities for Promotions

A promotion rewards advocates and their referred parties when an eligible activity is completed. Before you create a referral promotion, decide the promotion's eligible activities for advocates and their referred parties. Eligible activities are represented as journal subtypes in Salesforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Referral Marketing</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, and <strong>Unlimited</strong>&nbsp;Editions with Partner Ecosystem Management - Members or Partner Ecosystem Management - Login. <a href="https://help.salesforce.com/s/articleView?id=sales.b2b_referral_prm.htm&amp;language=en_US" target="_blank">Learn more about Referral Marketing with Partner Ecosystem management.</a></td></tr></tbody></table>

## Journal Type and Journal Subtype Usage

- Journal type—Used to identify activities that belong to advocates and their referred parties.
- Journal subtype—Used to uniquely identify the type of activity completed by advocates and their referred parties.

## Default Journal Type and Journal Subtype

B2B Referral Management comes with one journal type: Referral. There’s also a set of journal subtypes associated with the Referral journal type by default.

- Advocate Enrollment—Used to identity an activity where an advocate has joined a promotion.
    
    You can't reward advocates for joining a promotion.
- Referral Lead Creation—Used to identify an activity where an advocate refers a business and a lead record is created.
- Referral Qualification—Used to identify an activity where the referred lead qualifies.
- Advocate Reward—Used to identify the activity where the referral promotion rewards the advocate.
- Referred Party Reward—Used to identify the activity where the referral promotion rewards the referred party.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-referral_marketing-264-0-0-production-enus/1fcdb600-30a8-4eeb-a7c1-9486e9b9f569/images/icon_tip.png)

Tip To view the journal types and subtypes that are available in your org, you can access the list views from the App Launcher.

## Eligible Activities of Your Promotion

Apart from the Advocate Enrollment journal subtype, you can use any of the other journal subtypes to identify the activities for which you want to reward advocates and their referred parties.

The journal subtypes that are provided by default don't always relate to the activities that you want to qualify for rewards. You can create journal subtypes and name them based on the activities you want to qualify for rewards. The journal subtypes that you create must be associated with the Referral journal type.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-referral_marketing-264-0-0-production-enus/1fcdb600-30a8-4eeb-a7c1-9486e9b9f569/images/icon_example.png)

Example A commercial cleaning service company wants to reward partner real estate management companies for referring new building customers, and also for signing multi-year contracts with their referred party. For these two activities, the partner manager creates two journal subtypes: New Building Referral Secured and Referred Building Signs Multi-Year Contract.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-referral_marketing-264-0-0-production-enus/1fcdb600-30a8-4eeb-a7c1-9486e9b9f569/images/icon_example.png)

Example A digital marketing agency wants to incentivize its current partners to refer new businesses, and also to reward those new businesses for signing up for a comprehensive annual marketing package. For these two distinct actions, the agency's partner manager creates two journal subtypes: Client Referral of New Business and New Client Annual Package Enrollment.