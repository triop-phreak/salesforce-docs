---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eba05758ad330e0959692996e4ec10e934a633e5b991a03aea8da7cbf623b87c
title: Integrate the iOS Extension SDK
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_next/mc_next_integrate_ios_extension/mc_next_integrate_ios_extension.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_next_integrate_ios_extension.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e6f0e7c95bdae826c80f17f8176fa6e48b0df5847456344b735b47c96a10de01
products:
  - Marketing Cloud Engagement
---
# Integrate the iOS Extension SDK

The iOS Extension SDK for Marketing Cloud Next adds support for rich notifications, push delivery tracking, and carousel templates to your iOS app. Use the extension SDK to enable these advanced push notification features.

The extension SDK works with the Mobile App Messaging SDK through Service Extensions and Content Extensions. These extensions run separately from your main app and handle notification delivery events and rich media content.

## Prerequisites

Before you integrate the iOS Extension SDK, complete these requirements:

- [Integrate the Mobile App Messaging SDK for iOS](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/mc_next_integrate_ios/mc_next_integrate_ios.md) in your main app
- Add Service and Content Extension targets to your Xcode project

## Integration Steps

Follow these steps to integrate the iOS Extension SDK:

1. [Configure the Service Extension](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_next_integrate_ios_extension_configure_service.md) to set up notification delivery tracking.
2. [Configure the Content Extension](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_next_integrate_ios_extension_configure_content.md) to enable rich media notifications.
3. [Enable App Groups](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_next_integrate_ios_extension_enable_app_groups.md) to allow communication between the extensions and your app.
4. [Configure Carousel Click Actions](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_next_integrate_ios_extension_handle_carousel.md) to respond when a user taps on a carousel image.

## See Also

- [iOS Extension SDK releases](https://github.com/salesforce-marketingcloud/extension-sdk-ios/releases)
- _Apple Developer Documentation_: [UNNotificationServiceExtension](https://developer.apple.com/documentation/usernotifications/unnotificationserviceextension)
- _Apple Developer Documentation_: [UNNotificationContentExtension](https://developer.apple.com/documentation/usernotificationsui/unnotificationcontentextension)
