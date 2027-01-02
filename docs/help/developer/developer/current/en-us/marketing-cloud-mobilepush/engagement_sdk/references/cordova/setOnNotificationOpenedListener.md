---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0c5074c52f3c68d279f75bf02061898211e5a1b225df55b8d3e0af4ee7802f1c
title: setOnNotificationOpenedListener
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/cordova/setOnNotificationOpenedListener.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/setOnNotificationOpenedListener.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 07b8992ede0317513832ccdac97bcad1db29a58eaf239cd0763215a0aa012f91
products:
  - Marketing Cloud Engagement
---
# setOnNotificationOpenedListener

Sets a listener for notification opened events.

**note:** This method is available in MobilePush SDK version 6.1.0 and later.

## Syntax

`MCCordovaPlugin.setOnNotificationOpenedListener(notificationOpenedListener)`

## Kind

Static method of `MCCordovaPlugin`.

## Parameters

| Parameter                          | Type                                       | Description |
| ---------------------------------- | ------------------------------------------ | ----------- |
| `notificationOpenedListener`       | function                                   |             |
| `notificationOpenedListener.event` | MCCordovaPlugin~notificationOpenedCallback |             |
