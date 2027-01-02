---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d91f0ad96be7024e352597bb6897fd6d3130d02191ba246e55285b9a686c49ca
title: Push Notifications for iOS
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_push_notifications/mc_engagement_push_notifications_ios.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_push_notifications_ios.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ce78c8a0dc08e253afcbbfe9996d0afecc08d55dee2abdd028d10ff1cec9c88c
products:
  - Marketing Cloud Engagement
---
# Push Notifications for iOS

Use the Salesforce Engagement SDK to send push notifications to your iOS app users. Push notifications help you engage users with timely messages, promotions, and updates.

## Prerequisites

Before you implement push notifications, complete these tasks:

- [Integrate the SDK for iOS](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/mc_engagement_integrate_ios/mc_engagement_integrate_ios.md)
- [Configure the SDK](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/mc_engagement_integrate_ios/mc_engagement_integrate_ios_configure.md)
- Enable push notifications in your Apple Developer account
- Configure your iOS app in Marketing Cloud Engagement

## Getting Started

Start by [configuring your iOS app to receive and display push notifications](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_push_notifications_ios_enable.md).

## Customization

You can customize the content and behaviors of the notifications that you send. The SDK supports these customizations for iOS push notifications:

- [Custom Sounds](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_push_notifications_ios_sounds_customize.md)
- [Interactive Push Notifications](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_push_notifications_ios_interactive_notifications.md)
- [Rich Media Notifications](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_push_notifications_ios_rich_notifications.md)

## Handling Notification Data

Push notifications can include URLs, custom data, and other information that require special handling to deep link into your app, open web content, or trigger specific functionality. The SDK provides methods to extract and process this data:

- [Handle URLs in Push Notifications](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_push_notifications_ios_urls_handle.md)
- [Handle OpenDirect URLs](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_push_notifications_ios_opendirect_urls_handle.md)
- [Handle Custom Keys](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_push_notifications_ios_custom_keys_handle.md)

## Analytics

To track the delivery and performance of your notifications, [enable push analytics](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_push_notifications_ios_push_analytics_enable.md) in your app.
