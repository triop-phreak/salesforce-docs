---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dfbe9625d22381dbb97746a909d91d6d17b981ccbbacbb14e367f88f03397eda
title: Handle URLs in Messages
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_handle_urls.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_handle_urls.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 729cbf2d24079c180e090a2fed97884b493965fd0b86717860f04ab10e4c9091
products:
  - Marketing Cloud Engagement
---
# Handle URLs in Messages

For security reasons, the Engagement SDK doesn’t automatically handle URLs sent in Push Notifications, In-App Messages, or Inbox Messages. Instead, your app’s code must handle the URLs that are passed to the SDK. Use the SDK’s URL handling methods to manage and process the URLs in your app.

**important:** The SDK doesn’t automatically present URLs from `Alert+CloudPage` push notifications.

For more information about handling URLs from push notifications and in-app messages, see:

- [Customize Push Notification Handling for Android Apps](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_push_notifications/mc_engagement_push_notifications_android_custom_notification.md)
- [Required Methods for Button Actions in Android Apps For In App Message](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_in-app_messages/mc_engagement_in-app_messages_android.md)

## Handle Custom Keys

Marketers use custom keys to provide metadata for personalization and tracking information within a push notification. Here are some example use cases for custom keys:

- A marketer uses AMPscript or a merge field to send metadata about a contact’s loyalty level.
- A marketer sends an ID value for the app to retrieve additional data.
- A marketer sends image URLs with the push notification to allow a developer to build and include a carousel of images for a rich push notification.

The Engagement SDK doesn’t automatically act on the custom keys delivered with the push notification. Your app’s code must handle the key-value pairs that it passes to the SDK. The SDK offers methods to facilitate custom key handling. See [NotificationMessage](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/MarketingCloudSdk/9.0/-marketing%20-cloud%20-s-d-k/com.salesforce.marketingcloud.notifications/-notification-message/index.html).

## See Also

- [Customize Push Notification Functionality for Android Apps](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_push_notifications/mc_engagement_push_notifications_android_customize.md)
- [Customize Push Notification Functionality for iOS Apps](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_push_notifications/mc_engagement_push_notifications_ios_customize.md)
