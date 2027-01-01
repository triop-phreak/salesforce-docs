---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b4cfece43f8c1f4e10a111d373a73b57681d07312b7d952536812415589c1b80
title: Activity Plan Record Sharing Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_event_management_activity_plan_record_sharing_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_activity_plan_record_sharing_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: de82fc72fd26b6f0e4f57e9a15afd31a88006f98f88108ccf727c40a38b6d22e
description: Learn more about how activity plans are shared with users, such as the event organizer.
products:
  - Life Sciences
release: "264"
---
# Activity Plan Record Sharing Rules

Learn more about how activity plans are shared with users, such as the event organizer.

By default, activity plans and provider activity goals are not shared with non-admin users, like sales reps. To share these records with sales reps, run the Share Provider Activity Goals Based on Activity Plan Type job. The system creates Provider Activity Goal Share records and Activity Plan Share records of Life Sciences Commercial Auto Share type, and shares them with the territories aligned to the participant account.

## Prerequisite

Before you run the Share Provider Activity Goals Based on Activity Plan Type job, change the provider activity goal sharing settings from Controlled by Parent to Private. You can find the sharing settings in Setup.

## How Sharing Works

If activity plans already exist, changing the sharing settings from Controlled by Parent to Private also changes the sharing access of the associated provider activity goals, goal measure, and goal limits. To ensure that access is not lost, the batch job shares the activity plans, provider activity goals and associated records based on activity plan type.

If the activity plan type is Event Management Limit, the batch job shares provider activity goals and activity plans with the territories aligned with the account.

If the activity plan type is anything other than Event Management Limit, the batch job shares provider activity goals, and associated goal measures and goal limits, based on the parent activity plan shares.

When provider activity goals are shared, all associated activity plan objects such as provider activity goal measure, provider activity goal limit, are shared accordingly.

## How Sharing Works for Manual Shares

Additionally, to ensure that provider activity goals inherit the sharing settings of existing activity plans that were shared manually with users, turn on the Include Records of All Sharing Types in Workflows toggle in Life Sciences for Customer Engagement Setup.

When enabled, this setting considers all sharing types, including manual shares, for all Life Sciences processes. When turned off, Life Sciences workflows only consider the Life Sciences Commercial Auto Share sharing type.

When the Share Provider Activity Goals Based on Activity Plan Type batch job is run after the Include Records of All Sharing Types in Workflows toggle is turned on, the batch job replicates all sharing types, including manual shares, in the provider activity goal sharing settings.

When the toggle is turned off, the batch job only replicates Life Sciences Commercial Auto Share sharing type settings for provider activity goal sharing settings. For more information, see [Get Your Org Ready for the Customer Engagement Managed Package](https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_get_org_ready.htm&release=264.0.0&type=5 "Complete tasks before you install the Life Sciences Cloud for Customer Engagement managed package in your org. The package installation process fails when you don’t complete these prerequisite tasks.").