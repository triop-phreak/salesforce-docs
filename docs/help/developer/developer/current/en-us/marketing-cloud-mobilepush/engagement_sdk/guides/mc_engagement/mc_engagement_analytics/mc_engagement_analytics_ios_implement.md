---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 68ed7cc739e8473a499aa18d9cba99507347e7ba67654bd0b195f77105b93715
title: Enable and Use Analytics on iOS
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_analytics/mc_engagement_analytics_ios_implement.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_analytics_ios_implement.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: be91b27db16b39b9e730bc1d42f0e17012642d40b47d83f439c9df534f3fad8c
products:
  - Marketing Cloud Engagement
---
# Enable and Use Analytics on iOS

Enable analytics in your configuration file using the `analytics:true` value. The SDK collects analytics in the background and when SDK methods are called to track push notifications, inbox messages, and Einstein Recommendations events.

## Track Push Notifications

[Track push notifications](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_analytics_ios_push_track.md) to ensure proper tracking by the SDK and Marketing Cloud Engagement analytics. Call the SDK in your push notification handler method to track open counts for your push messaging campaigns.

## Track Inbox Message Opens

[Track inbox message opens](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_analytics_ios_opens_track.md) to send open analytic values to Engagement. Call `trackMessageOpened` with an inbox message dictionary to record analytics when users select messages.

## Integrate Einstein Recommendations and Collect API

[Integrate Einstein Recommendations](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_analytics_ios_recommendations_integrate.md) to attribute collected analytics to specific users and track cart contents, conversions, and page views. Configure the PIID identifier and use the integration methods to connect your mobile app with Einstein Recommendations.
