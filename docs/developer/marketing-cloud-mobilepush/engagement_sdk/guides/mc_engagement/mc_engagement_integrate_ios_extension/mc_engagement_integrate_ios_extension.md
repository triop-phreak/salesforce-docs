---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6251a2856b6494ad446302ef31f66ca338e3db0e76715b6597a48c332e197926
title: Integrate the Salesforce Engagement SDK Extension for iOS
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_integrate_ios_extension/mc_engagement_integrate_ios_extension.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_integrate_ios_extension.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e7d4d487f99e450012fe08c8db1256e9a6c2042bd17392e6f26e13b297c30135
products:
  - Marketing Cloud Engagement
---
# Integrate the Salesforce Engagement SDK Extension for iOS

The iOS Extension SDK extends the capabilities of your push notifications by enabling these features:

- **Push delivery tracking**: Monitor when notifications reach user devices
- **Rich media support**: Display images and videos in push notifications
- **Carousel template**: Present multiple pieces of content users can swipe through
- **Custom notification UI**: Create interactive notification experiences

## Prerequisites

Complete these prerequisites before you install the iOS SDK Extension:

- Install Xcode 12 or later
- Create an Apple Developer account with the ability to create app extensions
- [Integrate version 9 or later of the SDK into your iOS app](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/mc_engagement_integrate_ios/mc_engagement_integrate_ios.md)

## Integration Steps

Follow these steps to integrate the iOS Extension SDK into your app:

1. [Configure the Service Extension](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_integrate_ios_extension_configure_service.md) — Set up the Notification Service Extension to handle push delivery events and rich media
2. [Configure the Content Extension](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_integrate_ios_extension_configure_content.md) — Set up the Notification Content Extension to show carousel templates
3. [Enable App Groups](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_integrate_ios_extension_enable_app_groups.md) — Configure app groups to share data between your app and its extensions
4. [Handle Carousel Click Actions](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_integrate_ios_extension_handle_carousel.md) — Process user interactions with carousel notifications in your main app
