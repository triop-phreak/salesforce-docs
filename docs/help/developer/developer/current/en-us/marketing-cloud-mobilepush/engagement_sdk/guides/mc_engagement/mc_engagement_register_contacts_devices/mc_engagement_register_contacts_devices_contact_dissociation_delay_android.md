---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 37adea3c1244c2541082f86311ae397e64eb3422eae42620153a942d076341c0
title: Delay Registrations Until Contact Key is Set on Android
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_register_contacts_devices/mc_engagement_register_contacts_devices_contact_dissociation_delay_android.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_register_contacts_devices_contact_dissociation_delay_android.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: de3c4635c50ea9bac4815a77874b1111f374a391ff23529143d1b5f370e4e3da
products:
  - Marketing Cloud Engagement
---
# Delay Registrations Until Contact Key is Set on Android

Delaying registrations helps mitigate the possibility of contacts being disassociated from devices. This configuration only registers users when they’re identified. Your application is responsible for configuring the SDK to delay registration until the contact key is set.

**important:** Use this configuration mode only in situations where devices must be tied to a specific contact key that represents an individual user. Don’t use this configuration if you intend to set a generic contact key for your devices and users, or if you plan to send messages to unknown or anonymous users.



To delay registration on Android apps, use the `setDelayRegistrationUntilContactKeyIsSet` method.


**SDK v10+**

This code example shows how to delay registration on Android apps that use SDK version 10 or higher.

```
SFMCSdk.configure(applicationContext as Application, SFMCSdkModuleConfig.build {
  engagementModuleConfig = MarketingCloudConfig.builder().apply {
    // Other configuration values
    setDelayRegistrationUntilContactKeyIsSet(true) // default = false
  }.build(applicationContext)
}) {
  // Handle initialization status
}
```


**SDK v8**

This code example shows how to delay registration on Android apps that use SDK version 8.

```
SFMCSdk.configure(applicationContext as Application, SFMCSdkModuleConfig.build {
  pushModuleConfig = MarketingCloudConfig.builder().apply {
    // Other configuration values
    setDelayRegistrationUntilContactKeyIsSet(true) // default = false
  }.build(applicationContext)
}) {
  // Handle initialization status
}
```


**SDK v7**

This code example shows how to delay registration on Android apps that use SDK version 7.

```
MarketingCloudSdk.init(applicationContext as Application, MarketingCloudConfig.builder().apply {
  // Other configuration values
  setDelayRegistrationUntilContactKeyIsSet(true) // default = false
}.build(applicationContext)) {
  // Handle initialization status
}
```


