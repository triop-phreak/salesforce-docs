---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a811072964a4a83c30b8bf66ebd7a820f9c923eb02225e255a9bb18005aa457d
title: Opt-outs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_mp_opt_outs.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_mp_opt_outs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aaf342b8bb94a3ea8f47670efbccaf891b0022f8a3eeb2942097891fb05a8b70
description: If a contact deletes your app or disables notifications for your app on their device, they are opted out of receiving messages that you create in MobilePush.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Opt-outs

If a contact deletes your app or disables notifications for your app on their device, they are opted out of receiving messages that you create in MobilePush.

## How Contacts Opt Out

After downloading your app, contacts also have to enable notifications. If they don’t enable notifications, they don’t receive your push notifications and messages.

If a contact deletes your app or disables notifications for your app on their device, they are opted out.

## How MobilePush Opts Out Contacts

MobilePush updates a device's status to opted out immediately after it receives notification of the opt-out. However, it can take a while for Apple or Google to send the opt-out notification to MobilePush, based on their own criteria for how many sends must fail for a contact to be marked as opted out.

Sends that occur between the time the user opts out and the time that MobilePush receives the opt-out notification do not display for the user but count toward your total messages sent. This is because MobilePush has no way of knowing the date that the user opted out, even after we receive the opt-out notification.

#### See Also

- [Restrict Data Processing for Marketing Cloud Engagement](https://help.salesforce.com/s/articleView?id=xcloud.restriction_of_processing_marketing.htm&language=en_US)