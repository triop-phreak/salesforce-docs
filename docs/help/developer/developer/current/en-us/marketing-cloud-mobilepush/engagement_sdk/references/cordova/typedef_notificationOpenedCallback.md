---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 58a04a1a0ac38b8e407a466011ddddf36e2d041639207bee9dd1d20e460f1d41
title: MCCordovaPlugin~notificationOpenedCallback
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/cordova/typedef_notificationOpenedCallback.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/typedef_notificationOpenedCallback.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7e8e7ffb1e024f440eb604a2249a1da35d0585dba201a883c1a68f5e1c055fc8
products:
  - Marketing Cloud Engagement
---
# MCCordovaPlugin~notificationOpenedCallback

A callback function that’s called when a push message is opened.

## Kind

Inner typedef of `MCCordovaPlugin`.

## Parameters

| Parameter      | Type     | Description                                                                                                    |
| -------------- | -------- | -------------------------------------------------------------------------------------------------------------- |
| `timeStamp`    | `number` | Time since the epoch when the push message was opened.                                                         |
| `values`       | `Object` | The values of the notification message.                                                                        |
| `values.alert` | `string` | The alert text of the notification message.                                                                    |
| `values.title` | `string` | The title text of the notification message.                                                                    |
| `values.url`   | `string` | The URL associated with the notification message. The URL can either be a CloudPages URL or an OpenDirect URL. |
| `values.type`  | `string` | Indicates the type of notification message. Possible values: `cloudPage`, `openDirect`, or `other`.            |
