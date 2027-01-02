---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 15c883215136899e8279d89d5ffe86b07ecaf75cc67e5422fc898a52ab210b11
title: Implement Inbox Messaging on Android
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_inbox_messages/mc_engagement_inbox_messages_android.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_inbox_messages_android.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 88140c44496bbb4656b878f8ece3489728d3d4bd05634b5fed84d1169cf88b7e
products:
  - Marketing Cloud Engagement
---
# Implement Inbox Messaging on Android

The Salesforce Engagement SDK for Android provides convenience methods for refreshing the app inbox and managing messages, including retrieving, reading, and deleting them. Enable inbox messaging during SDK initialization to access message properties, manage Alert + Inbox notifications, and customize message handling for your app users.

Enable Inbox Messaging during the SDK initialization process. The configuration varies based on your SDK version.


**SDK v12**


In version 12 and later, inbox messaging is part of the Inbox feature module. The `marketingcloudsdk` dependency includes the module, so you don't add a separate dependency. To initialize the module, pass an `InboxFeatureConfig` object as `inboxFeatureModuleConfig`. If you don't pass this configuration, the SDK doesn't initialize the Inbox feature module.

```
SFMCSdk.configure(applicationContext as Application, SFMCSdkModuleConfig.build {
  engagementModuleConfig = MarketingCloudConfig.builder().apply {
    // Other configuration values
  }.build(applicationContext)
  inboxFeatureModuleConfig = InboxFeatureConfig.builder()
    .setInboxEnabled(true) // default = true
    .setMarkMessageReadOnInboxNotificationOpen(true) // default = true
    .build()
}) {
  // Handle initialization status
}
```

To manage inbox messages, get the `InboxMessageManager` from `InboxFeature.requestSdk`.

```
InboxFeature.requestSdk { inboxFeature ->
  val inboxMessageManager = inboxFeature.getInboxMessageManager()
  // Use the inbox message manager
}
```

The methods that get messages and counts are annotated `@WorkerThread`, so call them off the main thread. If the Inbox feature module fails to initialize, the SDK doesn't call the `requestSdk` callback. Check `InboxFeature.isReady()` before you show your inbox UI.

To turn inbox messaging on or off at run time, call `enableInbox` or `disableInbox` on `InboxFeature`. The SDK saves the runtime choice, and it overrides the `setInboxEnabled` configuration value on later app launches.

To record that a user opened an inbox message, call `trackMessageOpenEvent(message)` on the `InboxMessageManager`. In version 12, this method replaces `AnalyticsManager.trackInboxOpenEvent`.

For more information about inbox message management methods, see [InboxMessageManager Method Reference](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/12.0/inboxfeaturemodule/com.salesforce.marketingcloud.inboxfeature/-inbox-message-manager/index.html).


**SDK v10 and v11**


```
SFMCSdk.configure(applicationContext as Application, SFMCSdkModuleConfig.build {
  engagementModuleConfig = MarketingCloudConfig.builder().apply {
    // Other configuration values
    setInboxEnabled(true) // Enable Inbox messaging, default = false
  }.build(applicationContext)
}) {
  // Handle initialization status
}
```

For more information about inbox message management methods, see [InboxMessageManager Method Reference](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/11.0/sdk/com.salesforce.marketingcloud.messages.inbox/-inbox-message-manager/index.html).


**SDK v8 and v9**


```
SFMCSdk.configure(applicationContext as Application, SFMCSdkModuleConfig.build {
  pushModuleConfig = MarketingCloudConfig.builder().apply {
    // Other configuration values
    setInboxEnabled(true) // Enable Inbox messaging, default = false
  }.build(applicationContext)
}) {
  // Handle initialization status
}
```


**SDK v7**


```
MarketingCloudSdk.init(applicationContext as Application, with(MarketingCloudConfig.builder()) {
  // Other configuration values
  setInboxEnabled(true) // Enable Inbox messaging, default = false
}.build(applicationContext)) {
  // Handle initialization status
}
```



To upgrade an app to version 12, see [Upgrade Android to SDK Version 12](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/mc_engagement_upgrade/mc_engagement_upgrade_android_v12.md).

## Public Properties

[Access inbox message properties](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_inbox_messages_android_public_properties.md) to retrieve and manage messages. The SDK provides convenience methods for getting all messages, unread messages, read messages, and deleted messages. Each message object contains properties like ID, subject, dates, custom keys, and message type information.

## Alert + Inbox Messages

[Configure Alert + Inbox message handling](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_inbox_messages_android_alert_messages.md) to enable users to tap on inbox push notifications and get redirected to the corresponding inbox message. Control whether inbox messages are automatically marked as read when users tap notifications.

## See Also

- [Enable and Use Analytics](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/mc_engagement_analytics/mc_engagement_analytics_android_implement.md)
- [Handle URLs and Custom Keys](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/mc_engagement_handle_urls.md)
