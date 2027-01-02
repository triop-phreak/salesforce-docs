---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fcb78cecbf64a57b9b138249d632e460292de32f138bfa3ee2cb971b368af0ff
title: Troubleshoot Push Delivery Analytics on Android
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_troubleshooting/mc_engagement_troubleshooting_android_push_delivery_analytics.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_troubleshooting_android_push_delivery_analytics.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 21f996baf199ec9006a3295bef9b6c5897a9d38e51cbc931aea619c3e8036b93
products:
  - Marketing Cloud Engagement
---
# Troubleshoot Push Delivery Analytics on Android

When encountering issues with push delivery analytics, consider these common problems and their resolutions:

- Missing Push Delivery Analytics

  - :

    - First confirm that push delivery analytics is enabled in the Engagement UI. If disabled, your Engagement admin must enable it for the SDK to send delivery events.
    - If push delivery events and analytics aren't appearing in your Engagement reports, verify whether you're sending supported message types. Push delivery analytics are only available for Push and Alert + Inbox messages. In-App, Geofence, Proximity, and silent pushes aren't tracked.

- Multiple Push Provider Implementation Problems

  - : If you're using multiple push providers, ensure that no fields or keys are removed from the push payload before passing it to [SFMC `PushMessageManager.handleMessage`](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/MarketingCloudSdk/9.0/-marketing%20-cloud%20-s-d-k/com.salesforce.marketingcloud.messages.push/-push-message-manager/index.html#-1329426742%2FFunctions%2F165651098). The SDK requires the complete push payload to process push delivery events. If any keys or fields are missing, the SDK logs a warning and doesn't process the push delivery event.

## See Also

- [Troubleshoot Issues on Android Apps](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_troubleshooting_android.md)
- [Troubleshoot Multiple Push SDKs on Android](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_troubleshooting_android_multiple_push_sdks.md)
