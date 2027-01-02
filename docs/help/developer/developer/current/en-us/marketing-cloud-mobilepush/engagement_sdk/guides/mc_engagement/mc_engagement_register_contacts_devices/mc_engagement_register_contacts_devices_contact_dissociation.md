---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 928168ef5c0168cbad16c9900946fd24a429de5ac0102aa1a783ef53b090732f
title: Contact Dissociation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_register_contacts_devices/mc_engagement_register_contacts_devices_contact_dissociation.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_register_contacts_devices_contact_dissociation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ac39298795cb602e0ce2305913564d59bff233f63e10bca4651c80f8be14adc8
products:
  - Marketing Cloud Engagement
---
# Contact Dissociation

Sometimes, a contact can become dissociated from any known device. As a result, this contact is no longer targetable by marketers. Contacts who are dissociated from all known devices are sometimes called orphaned contacts.

## Common Causes

When a user launches an app for the first time, the SDK initialization process begins. After a successful initialization, the SDK submits a registration request to Marketing Cloud. At this stage, the user is anonymous in Marketing Cloud because the app hasn’t set the contact key for them yet. Marketing Cloud assigns a random GUID as the contact key for these anonymous users. This process allows developers to capture information about anonymous users, and enables marketers to send messages to users who aren’t logged in or identified.

After the app identifies the user and sets their contact key, Marketing Cloud creates a contact associated with the device. As part of this process, Marketing Cloud automatically migrates the existing device from the anonymous contact represented by the random GUID and assigns the device to the new contact. The anonymous contact still exists, but has no devices associated with it.

Some apps support multiple users. In these apps, different users can log into the same app on the same device, and each user is assigned a unique contact key. However, in Marketing Cloud, a device can only be linked to one contact at a time. Consequently, when a new user logs in and a new contact key is assigned, the contact key of the previously logged-in user is dissociated from the device.

Marketers have the option to maintain or delete these dissociated anonymous contacts for billing purposes.

## Avoid Contact Dissociation

Depending on your app’s design or usage, it can be difficult to avoid having dissociated contacts. For example, if your goal is to target anonymous users, you could choose to not set a contact key. In such cases, if these anonymous users eventually create an account, their previous anonymous GUID becomes dissociated from any devices. However, you can minimize the likelihood of dissociated contacts by implementing a strategy such as delaying registrations in SDK configuration.

## Delay Registrations Until Contact Key is Set

Delaying registrations helps mitigate the possibility of contacts being disassociated from devices. This configuration only registers users when they're identified. Your application is responsible for configuring the SDK to delay registration until the contact key is set.

**important:** Use this configuration mode only in situations where devices must be tied to a specific contact key that represents an individual user. Don't use this configuration if you intend to set a generic contact key for your devices and users, or if you plan to send messages to unknown or anonymous users.



To delay registration on Android apps, use the `setDelayRegistrationUntilContactKeyIsSet` method.

<details>
<summary>View code example for SDK version 10 or later</summary>

```java
SFMCSdk.configure(applicationContext as Application, SFMCSdkModuleConfig.build {
  engagementModuleConfig = MarketingCloudConfig.builder().apply {
    // Other configuration values
    setDelayRegistrationUntilContactKeyIsSet(true) // default = false
  }.build(applicationContext)
}) {
  // Handle initialization status
}
```

</details>

<details>
<summary>View code example for SDK version 8</summary>

```java
SFMCSdk.configure(applicationContext as Application, SFMCSdkModuleConfig.build {
  pushModuleConfig = MarketingCloudConfig.builder().apply {
    // Other configuration values
    setDelayRegistrationUntilContactKeyIsSet(true) // default = false
  }.build(applicationContext)
}) {
  // Handle initialization status
}
```

</details>

<details>
<summary>View code example for SDK version 7</summary>

```java
MarketingCloudSdk.init(applicationContext as Application, MarketingCloudConfig.builder().apply {
  // Other configuration values
  setDelayRegistrationUntilContactKeyIsSet(true) // default = false
}.build(applicationContext)) {
  // Handle initialization status
}
```

</details>

To delay registration on iOS apps, use the [setDelayRegistrationUntilContactKeyIsSet](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/marketingcloudsdkconfigbuilder.html) method.

<details>
<summary>View code example for SDK version 10 or later</summary>

```swift
let engagementConfiguration = MarketingCloudSdkConfigBuilder(appId: appId)
    .setAccessToken(accessToken)
    .setMarketingCloudServerUrl(appEndpoint)
    .setDelayRegistrationUntilContactKeyIsSet(true) // default = false
    .build()
```

</details>

<details>
<summary>View code example for SDK version 8</summary>

```swift
let mobilePushConfiguration = PushConfigBuilder(appId: appId)
    .setAccessToken(accessToken)
    .setMarketingCloudServerUrl(appEndpoint)
    .setDelayRegistrationUntilContactKeyIsSet(true) // default = false
    .build()
```

**important:** In the Objective-C SDK 8 for iOS, use the configuration builder with `setDelayRegistrationUntilContactKeyIsSet:@(YES)`

</details>

<details>
<summary>View code example for SDK version 7</summary>

```swift
let builder = MarketingCloudSDKConfigBuilder()
    .sfmc_setApplicationId(appID)
    .sfmc_setAccessToken(accessToken)
    .sfmc_setMarketingCloudServerUrl(appEndpoint)
    .sfmc_setDelayRegistration(untilContactKeyIsSet: true as NSNumber) // default = false
    .sfmc_build()!
```

**important:** In the Objective-C SDK version 7 for iOS, use the configuration builder with `sfmc_setDelayRegistrationUntilContactKeyIsSet:@(YES)`.

</details>
