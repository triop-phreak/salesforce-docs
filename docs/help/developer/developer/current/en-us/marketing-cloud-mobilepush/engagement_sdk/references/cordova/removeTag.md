---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fed80f09937b1cd0464150eecff0e5cd9dad79aa1ac26e0f6d24998c436c8db9
title: removeTag
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/cordova/removeTag.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/removeTag.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5638dbd2c18054d04846f5e383f0e9b683bf9411b0f56c56f3046a1314d0bbd5
products:
  - Marketing Cloud Engagement
---
# removeTag

Remove a tag from the device's registration.

## Syntax

`MCCordovaPlugin.removeTag(tag, [successCallback], [errorCallback])`

## Kind

Static method of `MCCordovaPlugin`.

## Parameters

| Parameter               | Type       | Description                                                              |
| ----------------------- | ---------- | ------------------------------------------------------------------------ |
| `tag`                   | `string`   | The tag to be removed from the list of tags in the registration.         |
| `successCallback`       | `function` |                                                                          |
| `successCallback.saved` | `boolean`  | Whether the value passed in for `tag` was cleared from the registration. |
| `errorCallback`         | `function` |                                                                          |
