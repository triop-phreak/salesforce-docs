---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8ee47864c6377e63ceca20ccfdeb5171045c8d6eec47b5827c40898bfb94876b
title: Configure Carousel Click Actions with the iOS Extension SDK
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_next/mc_next_integrate_ios_extension/mc_next_integrate_ios_extension_handle_carousel.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_next_integrate_ios_extension_handle_carousel.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0f274c9ef27456c7cb9e3cbdd1d31ca65dc15794300c67501c1ce20b9cfdda65
products:
  - Marketing Cloud Engagement
---
# Configure Carousel Click Actions with the iOS Extension SDK

Configure your app to specify what happens when a user taps a carousel image in a push notification.

## Prerequisites

Before you configure carousel click actions, complete these steps to integrate the extension SDK into your app:

1. [Configure the Service Extension](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_next_integrate_ios_extension_configure_service.md)
2. [Configure the Content Extension](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_next_integrate_ios_extension_configure_content.md)
3. [Enable App Groups](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_next_integrate_ios_extension_enable_app_groups.md)

## Handle URL Actions

When a carousel image has an associated URL action, tapping the image triggers the URL handling delegate in your app. Configure URL handling to respond to these tap events.

For instructions on configuring URL handling, see [Customize Push Notification Functionality for iOS Apps](https://developer.salesforce.com/docs/marketing/mobilepush/guide/customize-push-notifications-ios.html#handle-urls).

## See Also

- [Integrate the iOS Extension SDK](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_next_integrate_ios_extension.md)
