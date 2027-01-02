---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d11eb7288ae055fc3ade22e472f4cf28c5f0b4af189f8d773241a182d6fb1fdb
title: Alert + Inbox Messages
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_inbox_messages/mc_engagement_inbox_messages_android_alert_messages.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_inbox_messages_android_alert_messages.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d50fa99f35b721a1774d51311bf74e779b5728bf80c4cb7062fc4a927e5dac77
products:
  - Marketing Cloud Engagement
---
# Alert + Inbox Messages

The Alert + Inbox feature is designed to enable users to tap on an inbox push notification and get redirected to the corresponding inbox message. The inbox data is added to the push notification payload. Because of restrictions on the payload size, you can't add all inbox fields to the push payload. However, users are still redirected to the message without issues, and all fields become available when they return to the inbox.


**SDK v12**


When an Alert + Inbox push notification arrives, the SDK adds the message to the inbox right away. If the app is in the foreground, the SDK also starts a refresh, so an open inbox list updates automatically.

Until the refresh completes, the message has a `notificationMessage` with the push title, alert, and subtitle, but no `subject`. To show the push content until then, fall back to `notificationMessage`.

```kotlin
val title = message.subject?.text ?: message.notificationMessage?.title
val subtitle = message.subtitle?.text ?: message.notificationMessage?.subtitle
val body = message.inboxMessage?.text ?: message.notificationMessage?.alert
```

The refresh replaces the message with the full server copy. The message `id` and its read and deleted status stay the same.

### Mark Inbox Read When a Notification Is Clicked

By default, if a user taps the notification for an Alert + Inbox message, the SDK marks the inbox message as read. To change this behavior, call `setMarkMessageReadOnInboxNotificationOpen` on [InboxFeatureConfig.Builder](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/12.0/inboxfeaturemodule/com.salesforce.marketingcloud.inboxfeature.config/-inbox-feature-config/-builder/index.html).


**SDK v11 and earlier**


Initially, these fields aren't available in the Alert + Inbox Message dictionary:

- `sendDateUtc`
- `startDateUtc`
- `endDateUtc`
- `subject`

### Mark Inbox Read When a Notification Is Clicked

By default, if a user taps the notification for an Alert + Inbox message, the SDK marks the inbox message as read. To change this behavior, set the value of [markMessageReadOnInboxNotificationOpen](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/11.0/sdk/com.salesforce.marketingcloud/-marketing-cloud-config/mark-message-read-on-inbox-notification-open.html) in [MarketingCloudConfig](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/11.0/sdk/com.salesforce.marketingcloud/-marketing-cloud-config/index.html).



**important:** The SDK doesn't automatically present URLs from `Alert+CloudPage` push messages. To handle the URLs from these messages, [customize notification handling](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/mc_engagement_push_notifications/mc_engagement_push_notifications_android_customize.md) for the app.
