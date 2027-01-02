---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f9d6afcc26d66474d03d4fe38972f64c378f2692ad3705af15d5b76dd609ef79
title: Analytics
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_next/mc_next_analytics/mc_next_analytics.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_next_analytics.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f6a95fccd9a4e7f5a9e78d14efe8c3398387d8a58bac36517ef838602c8b51d7
products:
  - Marketing Cloud Engagement
---
# Analytics

The SDK tracks user interactions with your app and collects analytics data automatically. Enable analytics to measure engagement with push notifications, in-app messages, and other messaging campaigns.

Analytics run in the background and capture events when users interact with SDK features. The data helps you understand campaign performance and user behavior.

## Enable Analytics

Enable analytics for your mobile app based on your platform:

- [Enable and Use Analytics on Android](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_next_analytics_android.md)
- [Enable and Use Analytics on iOS](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_next_analytics_ios.md)

## What Analytics Track

When you enable analytics, the SDK automatically collects information about these events:

- Push notification opens and dismissals
- In-app message impressions and interactions
- App launches and sessions
- Custom events you define

The SDK sends this data to Marketing Cloud Next. You can view the data in reports and use it to measure the effectiveness of your campaigns.
