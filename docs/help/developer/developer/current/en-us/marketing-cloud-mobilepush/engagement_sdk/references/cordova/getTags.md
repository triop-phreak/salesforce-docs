---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 26552e7dc2ccd1ec003f31de81522d05e2030dd534d8cfeec36e9d97b4b4e3d3
title: getTags
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/cordova/getTags.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/getTags.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bd600a46c15b689c4ee8ed96739028b788bbf4486ca0ec1a994184f842ba01d2
products:
  - Marketing Cloud Engagement
---
# getTags

Returns the tags currently set on the device.

## Syntax

`MCCordovaPlugin.getTags(successCallback, [errorCallback])`

## Kind

Static method of `MCCordovaPlugin`.

## Parameters

| Parameter              | Type             | Description                                        |
| ---------------------- | ---------------- | -------------------------------------------------- |
| `successCallback`      | `function`       |                                                    |
| `successCallback.tags` | `Array.<string>` | The array of tags currently set in the native SDK. |
| `errorCallback`        | `function`       |                                                    |

## See Also

- [Android SDK Reference](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/MarketingCloudSdk/8.0/-marketing%20-cloud%20-s-d-k/com.salesforce.marketingcloud.registration/-registration-manager/get-tags.html)
- _SDK Reference for iOS_: [tags() Method](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/ios-sdk-v11/mce-sdk/classes/marketingcloudsdk.md#tags)
