---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 238322e526af41997e26fb52563b89ef1cd52551760a91b7111e85a3e2ca83c3
title: Promotion Audience
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/referral_promotion_audience.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.referral_promotion_audience.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0532a4eddbdaae098ba4625cd8982d66f4b462e59f316ca023886df061f8bd3b
description: B2C referral promotions can be targeted either towards your entire customer base or towards specific customer groups. Before you use the B2C Referral Promotion guided flow to design a promotion, decide the promotion’s target audience. If you want to target a specific customer group, you can filter the target audience by using a Data 360 segment or a campaign.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Promotion Audience

B2C referral promotions can be targeted either towards your entire customer base or towards specific customer groups. Before you use the B2C Referral Promotion guided flow to design a promotion, decide the promotion’s target audience. If you want to target a specific customer group, you can filter the target audience by using a Data 360 segment or a campaign.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Referral Marketing</td></tr></tbody></table>

## Find Out The Customers Who Are Most Likely to Refer Their Friends

Before you filter your audience, use the [Customer Likelihood to Referring](https://help.salesforce.com/s/articleView?id=mktg.referral_likelihood_of_referring_predictions_app_assets.htm&release=264.0.0&type=5 "The template configuration that you created to predict the likelihood of advocates referring their friends installs a CRM Analytics app. The Advocates' Likelihood to Refer app template contains preconfigured recipes that generate datasets, a model, and a dashboard.") dashboard to find out the customers who are most likely to refer their friends. The dashboard scores customers on their probability to refer and provides demographic insights on the probability to refer.

## Segment Target Audience by Using Data 360 Segment

You can segment on contacts in your org in Data 360. With Data 360, you can segment the contacts by using the data available in your org and by using the data from external sources. If your company uses Marketing Cloud Next as the promotion communication method, you must select Data 360 segments as the target audience for promotions.

Before you create a promotion that’s targeted towards a segment, ensure that the segment’s status is Active.

To learn how to create Data 360 segments, see [Segmentation](https://help.salesforce.com/s/articleView?id=data.c360_a_create_a_segment.htm&language=en_US).

## Segment Target Audience by Using Campaign

You can also filter your promotion’s target audience by using campaigns. In a campaign, add the contacts who you want to include as the promotion’s target audience.

To learn how to create campaigns and add contacts as campaign members, see [Working with Campaigns](https://help.salesforce.com/s/articleView?id=sales.campaigns_landing_page.htm&language=en_US) and [Manage Campaign Members](https://help.salesforce.com/s/articleView?id=sales.campaigns_members_landing_page.htm&language=en_US).

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-referral_marketing-264-0-0-production-enus/1fcdb600-30a8-4eeb-a7c1-9486e9b9f569/images/icon_important.png)

Important To create a campaign to filter contacts, ask your admin to select the Marketing User permission in your User record.

## What Happens if the Target Audience is Filtered Outside Salesforce

You can create a campaign and then work with your admin to:

- Map the filtered target audience to the contacts in the org
- Add the filtered contacts as members by using reports or the Data Import Wizard

## What Happens After Segments or Campaigns are Created

After you create segments or campaigns, you can select a segment or campaign members as a promotion’s target audience in the Rewards and Limits step of the Referral Promotion Guided Setup.