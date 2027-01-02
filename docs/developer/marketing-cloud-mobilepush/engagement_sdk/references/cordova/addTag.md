---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e8aea54cadf97704038cf970e66b2bd652656f6ac6a4b6b0249602fffdc6a4fa
title: addTag
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/cordova/addTag.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/addTag.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7ecc476f8003abf241e5bf33a06c2fd18295fea61961aee9ceb1bf683fa412d9
products:
  - Marketing Cloud Engagement
---
# addTag

Add a tag to the device's registration.

## Syntax

`MCCordovaPlugin.addTag(tag, [successCallback], [errorCallback])`

## Kind

Static method of `MCCordovaPlugin`.

## Parameters

| Parameter               | Type       | Description                                                          |
| ----------------------- | ---------- | -------------------------------------------------------------------- |
| `tag`                   | `string`   | The tag to add to the list of tags in the registration.              |
| `successCallback`       | `function` |                                                                      |
| `successCallback.saved` | `boolean`  | Whether the value passed in for `tag` was saved in the registration. |
| `errorCallback`         | `function` |                                                                      |

## See Also

- [Android SDK Reference](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/MarketingCloudSdk/8.0/-marketing%20-cloud%20-s-d-k/com.salesforce.marketingcloud.registration/-registration-manager/-editor/add-tag.html)
- _SDK Reference for iOS_: [addTag() Method](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/ios-sdk-v11/mce-sdk/classes/marketingcloudsdk.md#addtag_)
