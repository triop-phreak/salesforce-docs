---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c99d2ae63402e993ecabef04a9c618dd907fba67f4325b3fcaafdc1f3f37ce6c
title: Personalize Mobile Experiences
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/einstein-personalization/einstein-personalization/guides/mobile-integration/configure-mobile-personalization/personalize-mobile-experiences.md
canonical_url: https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/personalize-mobile-experiences.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: af914e9ce1eeced6faf1e6476f861175423861a959d8e1379ddaf1cf2f37d540
products:
  - Salesforce Personalization
---
# Personalize Mobile Experiences

The Personalization module of the Engagement Mobile SDK enables you to query the Personalization service and receive targeted content within your iOS and Android applications.

While the Personalization module processes these requests to return personalized content, the Data 360 module handles the capture of customer interactions. By integrating both modules, you can send engagement data to Data 360 to build behavior profiles and use that data to drive real-time personalization decisions in your app.

## Prerequisites

The Personalization module depends on the underlying Data 360 module for identity resolution, consent management, and behavioral data collection. Therefore, integrate your mobile app with the Data 360 module. For procedure, see [Data 360 Engagement Mobile SDK](https://developer.salesforce.com/docs/data/data-cloud-engagement-mobile-sdk/guide/c360a-api-engagement-mobile-sdk.html).

**note:** The Engagement Mobile SDK provides methods to capture interactions and personalize content. Call these methods in your application's code at the appropriate moments in the user journey to track events and retrieve personalized experiences.

## Pro-Code Mobile Personalization

Pro-code integration gives you full control over the Decisioning API. You write native iOS or Android code to call `fetchDecisions()` directly, parse responses, track engagement, and render personalized content in your own UI components. For more information, see [Pro-Code Mobile Personalization](https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/personalize-mobile-experiences-procode.md).

- [iOS Integration](https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/personalize-mobile-experiences-ios.md)
- [Android Integration](https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/personalize-mobile-experiences-android.md)

## Low-Code Mobile Personalization

Low-code integration uses pre-built SDK plugins that handle fetching, rendering, and engagement tracking for you. Drop a `ContentZone` component into your app, configure it with the content zone identifier, and the SDK takes care of the rest for out-of-the-box components. Custom components and custom styling require additional setup. For more information, see [Low-Code Mobile Personalization](https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/personalize-mobile-experiences-lowcode.md).

- [iOS Integration](https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/personalize-mobile-experiences-lowcode-ios.md)
- [Android Integration](https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/personalize-mobile-experiences-lowcode-android.md)
- [React Native Integration](https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/personalize-mobile-experiences-lowcode-reactnative.md)
- [Flutter Integration](https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/personalize-mobile-experiences-lowcode-flutter.md)

## Low-Code vs. Pro-Code

Both paths build on the same underlying SDKs. Use this comparison to choose the approach that fits your use case:

|                         | Low-code                                                                                                                                                                             | Pro-code                                                                                                 |
| :---------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------- |
| **Rendering**           | Built-in (Banner, Recommendations) or custom components                                                                                                                              | Fully custom - you build the UI                                                                          |
| **Engagement tracking** | Automatic for out-of-the-box components, assisted for custom components (the SDK provides tracking APIs)                                                                             | Manual                                                                                                   |
| **Setup effort**        | Lower                                                                                                                                                                                | Higher                                                                                                   |
| **Flexibility**         | High - override any component or build your own, and change the personalization point or content served at any time without code changes, within the components allowed by that zone | Full control at code time, but low flexibility at runtime                                                |
| **Best for**            | Standard content zones, rapid integration - custom components can also handle highly custom layouts                                                                                  | Multiple personalization points in a single request, or a zone lifecycle that isn't tied to UI rendering |
