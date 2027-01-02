---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d0cdce29239a5cb61d5149dd4bc9d90a399a092eba0ab66b91a9e2fa61832609
title: Delay Registrations Until Contact Key is Set on iOS
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_register_contacts_devices/mc_engagement_register_contacts_devices_contact_dissociation_delay_ios.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_register_contacts_devices_contact_dissociation_delay_ios.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3af952d7fb6ed8170d3265a72f7a90a254e8dc6fb3a718d65f1a4b8b4b9bad84
products:
  - Marketing Cloud Engagement
---
# Delay Registrations Until Contact Key is Set on iOS

Delaying registrations helps mitigate the possibility of contacts being disassociated from devices. This configuration only registers users when they’re identified. Your application is responsible for configuring the SDK to delay registration until the contact key is set.

**important:** Use this configuration mode only in situations where devices must be tied to a specific contact key that represents an individual user. Don’t use this configuration if you intend to set a generic contact key for your devices and users, or if you plan to send messages to unknown or anonymous users.

To delay registration on iOS apps, use the [setDelayRegistrationUntilContactKeyIsSet](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/marketingcloudsdkconfigbuilder.html) method in version 11 of the SDK, or its equivalent in earlier versions of the SDK.


**SDK v10+**

This code example shows how to delay registration on iOS apps that use SDK version 10 or higher.

```swift
let engagementConfiguration = MarketingCloudSdkConfigBuilder(appId: appId)
    .setAccessToken(accessToken)
    .setMarketingCloudServerUrl(appEndpoint)
    .setDelayRegistrationUntilContactKeyIsSet(true) // default = false
    .build()
```


**SDK v8**

This code example shows how to delay registration on iOS apps that use SDK version 8.

```swift
let mobilePushConfiguration = PushConfigBuilder(appId: appId)
    .setAccessToken(accessToken)
    .setMarketingCloudServerUrl(appEndpoint)
    .setDelayRegistrationUntilContactKeyIsSet(true) // default = false
    .build()
```

**important:** In the Objective-C SDK 8.x for iOS, use the configuration builder with `setDelayRegistrationUntilContactKeyIsSet:@(YES)`


**SDK v7**

This code example shows how to delay registration on iOS apps that use SDK version 7.

```swift
let builder = MarketingCloudSDKConfigBuilder()
    .sfmc_setApplicationId(appID)
    .sfmc_setAccessToken(accessToken)
    .sfmc_setMarketingCloudServerUrl(appEndpoint)
    .sfmc_setDelayRegistration(untilContactKeyIsSet: true as NSNumber) // default = false
    .sfmc_build()!
```

**important:** In the Objective-C SDK version 7.x for iOS, use the configuration builder with `sfmc_setDelayRegistrationUntilContactKeyIsSet:@(YES)`.


