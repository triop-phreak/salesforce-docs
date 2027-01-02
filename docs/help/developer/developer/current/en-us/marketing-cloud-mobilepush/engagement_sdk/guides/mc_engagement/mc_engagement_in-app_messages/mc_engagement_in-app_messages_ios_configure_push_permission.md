---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bbc138b98ad2e83e6525350299cdb457054ef5b15bf91a5d94750efa6c1e9a61
title: Configure Push Permission Authorization for In-App Messages on iOS
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_in-app_messages/mc_engagement_in-app_messages_ios_configure_push_permission.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_in-app_messages_ios_configure_push_permission.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bab99619ce2bf93f7576942179b55955dc71a3e2fa14a396e747f43c59bdb0dc
products:
  - Marketing Cloud Engagement
---
# Configure Push Permission Authorization for In-App Messages on iOS

Push Primers are a type of in-app message that educates users about the benefits of push notifications before requesting system-level permission. When a user taps the permission button in a Push Primer, the SDK triggers the standard iOS notification authorization request.

Use this configuration to control which specific push notification permissions are requested when the user interacts with a Push Primer. For example, you can request only alerts and sounds while excluding badges, or customize the combination based on your app’s needs.

To customize which permissions are requested, such as alerts, sounds, or badges, use the `setNotificationAuthorizationOptions` method during SDK initialization. If you don’t explicitly configure these options, the SDK requests permissions for alerts, sounds, and badges by default.

This code example shows how to configure push permission authorization to request only alerts and sounds.

```swift
func configureSdk() -> Bool {
    ...

    // Configure In-App Messaging Feature with custom authorization options
    let iamFeatureConfiguration = InAppMessagingFeatureConfigBuilder()
        .setEventDelegate(self)
        .setURLHandlingDelegate(self)
        .setInAppMessageFont(name: "HelveticaNeue")
        .setNotificationAuthorizationOptions([.alert, .sound])
        .build()
    configBuilder = configBuilder
        .setInAppMessagingFeature(config: iamFeatureConfiguration)

    ...
}
```
