---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9d6becc740b926fa0560241548bea6e8b50f256ea56b36c0737abbd296b1c784
title: Include Only Opted-in Contacts in a Filtered List
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_mp_creating_successful_mobilepush_lists.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_mp_creating_successful_mobilepush_lists.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: df71949333b6c93fa43f6dc5b0031731942feb0e5a8e65deb9cc1076618abd83
description: Just because a contact is active doesn’t mean that they have opted in to receive MobilePush notifications.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Include Only Opted-in Contacts in a Filtered List

Just because a contact is active doesn’t mean that they have opted in to receive MobilePush notifications.

Contacts receive a push message when they are active in Marketing Cloud Engagement and meet the criteria for the list you're sending to.

An active contact is not automatically opted in to receive notifications for your app. For example, if you build a filtered list where **status = active** and **platform = iPhone OS**, the initial list includes contacts who won’t receive the message because they’re not opted in. MobilePush doesn’t send to devices that have opted out. Therefore, the number of active contacts may not be the same as your sendable contact list.

To ensure that you only include the contacts who are opted in to receive your app’s messages, build your filtered list using the following information:

- Opt In Status: Opted In
- Platform: \[Include either iPhone OS or Android OS\]
- Application: \[Your app name\]
- Status: Active