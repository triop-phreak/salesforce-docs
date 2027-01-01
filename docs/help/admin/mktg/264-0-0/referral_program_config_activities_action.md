---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7fc461c8832487e9c5c4fc2017c202a51d339f878fa5dd4bbb30ff0cd1acd05a
title: Referral Event Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/referral_program_config_activities_action.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.referral_program_config_activities_action.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aba9c608f4d726b982890a8996138cacc6310299722f34907dd633e81bf4000f
description: Use the Process Referral Event action in Flow Builder to create tracking records for referral activities that advocates and their referred friends complete during the last three stages of promotions. The action also automates the issuing of rewards after advocates and their referred friends complete eligible activities. For each activity, a transaction journal is created and other records are created or updated. Use the additional elements in Flow Builder to decide the eligibility criteria for referral activities. You can also add follow-up actions after the Process Referral action.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Referral Event Action

Use the Process Referral Event action in Flow Builder to create tracking records for referral activities that advocates and their referred friends complete during the last three stages of promotions. The action also automates the issuing of rewards after advocates and their referred friends complete eligible activities. For each activity, a transaction journal is created and other records are created or updated. Use the additional elements in Flow Builder to decide the eligibility criteria for referral activities. You can also add follow-up actions after the Process Referral action.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Referral Marketing</td></tr></tbody></table>

## Common Business Scenarios Supported by the Action

 
| Use Case | Example |
| --- | --- |
| The referral promotion has a daily referral limit for the advocates. | In the flow, add conditions before the action to check whether the advocate already met their daily referral limit. If yes, stop the flow instead of processing the advocate’s referral. |
| The referral promotion offers top advocates access to exclusive events. | In the flow, add conditions after the action to check if advocates meet the criteria to be eligible for an exclusive event. If yes, send them an email with the invite to the exclusive event. |
| The referral promotion belongs to an insurance company and the brand rewards friends only after they complete a credit card transaction. | In the flow, add conditions before the action to check whether the referred friend’s activity represents a credit card transaction. If yes, pass the activity on to the action to reward the friend. |
| The referral promotion belongs to a hotel chain that wants to boost bookings for a new location. | In the flow, add conditions before the action to check whether the referred friend has booked a stay at the new location. If yes, pass the activity on to the action to reward the advocate and the friend. |
| The referral promotion belongs to an automotive brand and the referred friend can sign up with the brand only when they visit one of the brand’s dealerships. | In the existing flow that manages dealership visits, add the action. |

## Stage 3

During the first and second stages, the promotion only interacts with the advocates. In the third stage, advocates refer their friends. To track an advocate’s referral, define the values for these fields:

- `Event Type`—Specify Refer as the event type.
- `Referral Code`—Specify the code of the advocate who referred their friend and the code of the promotion that the activity is a part of. Separate the codes with a hyphen.
- `Activity Date Time`—Specify the date and time when the advocate referred their friend.
- `Referral First Name`—Specify the first name of the referred friend.
- `Referral Last Name`—Specify the last name of the referred friend.
- `Referral Email`—Specify the email address of the referred friend.

If a contact exists for the friend in the org, specify the contact ID of the friend instead of the first name, last name, and email address.

## Stage 4

After advocates refer their friends in the third stage, the referred friends engage with the brand for the first time. The ways of engagement can differ based on your business requirements or industry. To track a referred friend engaging with the brand, define the values for these fields:

- `Event Type`—Specify Referral Sign Up as the event type.
- `Referral Code`—Specify the code of the advocate who referred their friend and the code of the promotion that the activity is a part of. Separate the codes with a hyphen.
- `Activity Date Time`—Specify the date and time when the friend signed up.
- `Referral Contact ID`—Specify the ID of the friend’s contact record.

If a contact doesn’t exist for the friend, specify the first name, last name, and email address of the friend instead of the contact ID.

## Stage 5

After referred friends engage with the brand for the first time, they must complete an activity. The activity varies based on your promotion's goals and industry. To track the completion of an activity by a referred friend, define the values for these fields:

- `Event Type`—Specify Referral Purchase as the event type.
- `Referral Code`—Specify the code of the advocate who referred their friend and the code of the promotion that the activity is a part of. Separate the codes with a hyphen.
- `Activity Date Time`—Specify the date and time when the friend completed their first purchase.
- `Contact ID`—Specify the ID of the friend’s contact record.

If a contact doesn’t exist for the friend, specify the first name, last name, and email address of the friend instead of the contact ID.

If you don’t want to run the action as part of a flow, you can run it as an invocable action or as part of an Apex class.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-referral_marketing-264-0-0-production-enus/1fcdb600-30a8-4eeb-a7c1-9486e9b9f569/images/icon_tip.png)

Tip To ensure that the Referral Event action doesn’t create duplicate contacts for advocates and duplicate contacts and person accounts for referred friends, create matching rules and duplicate rules on the Contact and Person Account objects.

#### See Also

- [_Referral Marketing Developer Guide_: Process Referral Event](https://developer.salesforce.com/docs/atlas.en-us.referral_marketing.meta/referral_marketing/referral_actions_create_referral_event.htm)
- [_Salesforce Help_: Matching Rules and Duplicate Rules for Contacts and Person Accounts](https://help.salesforce.com/s/articleView?id=mktg.referral_setup_optional_duplicate_rules.htm&language=en_US)