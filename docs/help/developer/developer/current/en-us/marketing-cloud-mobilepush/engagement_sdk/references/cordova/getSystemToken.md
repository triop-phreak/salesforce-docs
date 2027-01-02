---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 49cf64d2c13163eb33def9226b6719c6a82e800e13915ac4b8eca1f5f65aa166
title: getSystemToken
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/cordova/getSystemToken.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/getSystemToken.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 495bfb9cd8a2387e759616672eb33e17021ba42616acf9a135c191052f8e1555
products:
  - Marketing Cloud Engagement
---
# getSystemToken

This method returns the token used by Engagement to send push messages to the device.

## Syntax

`MCCordovaPlugin.getSystemToken(successCallback, [errorCallback])`

## Kind

Static method of `MCCordovaPlugin`.

## Parameters

| Parameter               | Type       | Description                        |
| ----------------------- | ---------- | ---------------------------------- |
| `successCallback`       | `function` |                                    |
| `successCallback.token` | `string`   | The token used for push messaging. |
| `errorCallback`         | `function` |                                    |

## See Also

- [Android SDK Reference](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/MarketingCloudSdk/8.0/-marketing%20-cloud%20-s-d-k/com.salesforce.marketingcloud.registration/-registration-manager/get-system-token.html)
- _SDK Reference for iOS_: [accessToken() Method](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/ios-sdk-v11/mce-sdk/classes/marketingcloudsdk.md#accesstoken)
