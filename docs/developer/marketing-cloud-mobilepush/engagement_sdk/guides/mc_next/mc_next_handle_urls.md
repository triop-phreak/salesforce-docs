---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 45f2cc458815e994c227de8fab417bfcf5c5b598878cf35bf744e8ae611724bf
title: Handle URLs in Messages
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_next/mc_next_handle_urls.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_next_handle_urls.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c38c84731565e85b973071fd6411f0d66aa0455c0ad6ee2d7f9bf87bedf7a9ff
products:
  - Marketing Cloud Engagement
---
# Handle URLs in Messages

For security reasons, the Mobile App Messaging SDK doesn’t automatically handle URLs that you send in Push Notifications. Instead, your app’s code must handle the URLs it passes to the SDK. Use the SDK’s URL handling methods to manage and process the URLs in your app.

## Handle Custom Keys

Marketers use custom keys to provide metadata for personalization and tracking information within a push notification. Here are some example use cases for custom keys:

- A marketer uses a merge field to send metadata about a user’s loyalty level.
- A marketer sends an ID value for the app to retrieve additional data.
- A marketer sends image URLs with the push notification to allow a developer to build and include a carousel of images for a rich push notification.

The Mobile App Messaging SDK doesn’t automatically act on the custom keys delivered with the push notification. Your app’s code must handle the key-value pairs that it passes to the SDK. The SDK offers methods to facilitate custom key handling. See [NotificationMessage](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/11.0/pushmodelsmodule/com.salesforce.marketingcloud.pushmodels/-notification-message/index.html).

## See Also

- [Customize Push Notification Functionality for Android Apps](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_next_push_notifications/mc_next_push_notifications_android.md)
- [Customize Push Notification Functionality for iOS Apps](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_next_push_notifications/mc_next_push_notifications_ios.md)
