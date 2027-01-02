---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2c54578acb5ac7dcdcec94e720f39dba3340bdffec42a175efbd9e154a712a03
title: Troubleshoot Push Delivery Analytics
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_troubleshooting/mc_engagement_troubleshooting_ios_push_analytics.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_troubleshooting_ios_push_analytics.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c4c5d167563f2116af28a377e42ce49e9efbd1e95ae12cb75128d85c97941026
products:
  - Marketing Cloud Engagement
---
# Troubleshoot Push Delivery Analytics

If you encounter issues with push delivery analytics, consider these common problems and their resolutions:

- Missing Push Delivery Analytics

  - : First, confirm that push delivery analytics is turned on in Marketing Cloud Engagement. If analytics is turned off, work with a Marketing Admin to turn it on.

    If push delivery events and analytics don’t appear in your reports, verify that you’re sending supported message types. Push delivery analytics are only available for Push and Alert + Inbox messages. In-app, location, and silent messages aren’t tracked.

- Multiple Push Provider Implementation Problems

  - : If you use multiple push providers, make sure that no fields or keys are removed from the push payload before you pass it to `SFMCNotificationService`, which your `NotificationService` class in the service extension inherits from. The SDK requires the complete push payload to process push delivery events. If any keys or fields are missing, the SDK logs a warning and doesn’t process the push delivery event.
