---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 76b8d2e9cf9e05c3f00683cf165da43c0e8c289b36d92703b8d01a4b7a7a5494
title: Referral Event Business API
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/referral_program_config_activities_api.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.referral_program_config_activities_api.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3bebaaac962b473d1b6e17fd37d5550bd9aa0725c50fdf7fb8f4134ec185cbb5
description: Use the Referral Event Business API to create tracking records for referral activities that advocates and their referred friends complete during the last three stages of promotions. The API also automates the issuing of rewards after advocates and their referred friends complete eligible activities. For each activity, a transaction journal is created and other records are created or updated. Integrate the API with any site or external website where advocates and their referred friends perform the activities. For example, you can integrate the API with your ecommerce site, point of sale (POS), or customer portal.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Referral Event Business API

Use the Referral Event Business API to create tracking records for referral activities that advocates and their referred friends complete during the last three stages of promotions. The API also automates the issuing of rewards after advocates and their referred friends complete eligible activities. For each activity, a transaction journal is created and other records are created or updated. Integrate the API with any site or external website where advocates and their referred friends perform the activities. For example, you can integrate the API with your ecommerce site, point of sale (POS), or customer portal.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Referral Marketing</td></tr></tbody></table>

## About the Referral Event Business API

To learn more about the Referral Event Business API’s resource, request body, and response body, see [Referral Event](https://developer.salesforce.com/docs/atlas.en-us.referral_marketing.meta/referral_marketing/connect_resources_referral_event.htm) in the Referral Marketing Developer Guide.

## Stage 3

During the first and second stages, the promotion only interacts with the advocates. In the third stage, advocates refer their friends. To track an advocate’s referral, run the API with these fields:

- `eventType`—Specify the event type as Refer.
- `referralCode`—Specify the code of the advocate who referred their friend and the code of the promotion that the activity is a part of, separated by a hyphen.
- `activityDateTime`—Specify the date and time when the advocate referred their friend.
- `firstName`—Specify the first name of the referred friend.
- `lastName`—Specify the last name of the referred friend.
- `email`—Specify the email address of the referred friend.

If a contact exists for the friend in the org, specify the contact ID of the friend instead of the first name, last name, and email address.

## Stage 4

After advocates refer their friends in the third stage, the referred friends engage with the brand for the first time. The ways of engagement can differ based on your business requirements or industry. To track a referred friend engaging with the brand, run the API with these fields:

- `eventType`—Specify the event type as Enrollment.
- `referralCode`—Specify the code of the advocate who referred their friend and the code of the promotion that the activity is a part of, separated by a hyphen.
- `contactId`—Specify the ID of the friend’s Contact record.
- `activityDateTime`—Specify the date and time when the friend signed up.

If a contact doesn’t exist for the friend, specify the first name, last name, and email address of the friend instead of the contact ID.

## Stage 5

After referred friends engage with the brand for the first time, they must complete an activity. The activity varies based on your promotion's goals and industry. To track the completion of an activity by a referred friend, run the API with these fields:

- `eventType`—Specify the event type as Purchase.
- `referralCode`—Specify the code of the advocate who referred their friend and the code of the promotion that the activity is a part of, separated by a hyphen.
- `contactId`—Specify the ID of the friend’s contact record.
- `activityDateTime`—Specify the date and time when the friend completed their first purchase.

If a contact doesn’t exist for the friend, specify the first name, last name, and email address of the friend instead of the contact ID.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-referral_marketing-264-0-0-production-enus/1fcdb600-30a8-4eeb-a7c1-9486e9b9f569/images/icon_tip.png)

Tip To ensure that the Referral Event Business API doesn’t create duplicate contacts for advocates and duplicate contacts and person accounts for referred friends, create matching rules and duplicate rules on the Contact and Person Account objects.

#### See Also

- [_Salesforce Help_: Matching Rules and Duplicate Rules for Contacts and Person Accounts](https://help.salesforce.com/s/articleView?id=mktg.referral_setup_optional_duplicate_rules.htm&language=en_US)