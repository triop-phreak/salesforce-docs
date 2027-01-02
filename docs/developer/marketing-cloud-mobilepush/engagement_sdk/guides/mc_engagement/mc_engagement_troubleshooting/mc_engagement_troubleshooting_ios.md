---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eb47d61c213d36c314a94ef4415dd7abaa7d041ea2a7c880448f43014ff4ce62
title: Troubleshoot Issues on iOS Apps
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_troubleshooting/mc_engagement_troubleshooting_ios.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_troubleshooting_ios.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fb14726528caf1f77ac919feba74d14f928f5103ebcef47e25e3317b574c9386
products:
  - Marketing Cloud Engagement
---
# Troubleshoot Issues on iOS Apps

Find solutions to common issues when you implement the Salesforce Engagement SDK in your iOS app.

- [Troubleshoot the "No Such Module: 'SFMCSDK'" Error](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_troubleshooting_ios_sfmcsdk_module.md) — Resolve a missing `SFMCSDK` module during a CocoaPods build.
- [Troubleshoot App Submission Errors](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_troubleshooting_ios_submission_errors.md) — Resolve errors from Xcode or Apple's app review during app submission.
- [Troubleshoot APNs Server Configuration](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_troubleshooting_apns_server_config.md) — Configure your Apple Push Notification service connection for development and production builds.
- [Troubleshoot Push Message Display](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_troubleshooting_ios_push_display.md) — Diagnose why push messages don't appear in your app.
- [Troubleshoot Multiple Push SDKs](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_troubleshooting_ios_multiple_sdks.md) — Configure the SDK to coexist with SDKs from other push providers.
- [Troubleshoot Data Merges](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_troubleshooting_ios_data_merge.md) — Merge tags and attributes when you upgrade from SDK version 7.x.
- [Troubleshoot Data Protection](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_troubleshooting_ios_data_protection.md) — Fix file access issues caused by iOS Data Protection settings.
- [Handle Crashes](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_troubleshooting_ios_keychain_crash.md) — Fix keychain-related crashes in SDK versions 8.0.13 and earlier.
- [Troubleshoot MarketingCloudSDK.bundle Inclusion](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_troubleshooting_ios_bundle_incl_crash.md) — Fix crashes caused by a missing SDK bundle in versions 8.0.13 and earlier.
- [Troubleshoot Silent Push Notifications](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_troubleshooting_ios_silent_push.md) — Configure your app to receive and process silent push notifications.
- [Troubleshoot Push Delivery Analytics](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_troubleshooting_ios_push_analytics.md) — Resolve issues with missing or inaccurate push delivery analytics.

## Review Additional Troubleshooting Guidance

Refer to these articles when you test your app, or to troubleshoot message delivery issues.

- _Apple Developer_: [Technical Note TN2265: Troubleshooting Push Notifications](https://developer.apple.com/library/archive/technotes/tn2265/_index.html)
- _Download_: [APNs Debugging Provisioning File](https://developer.apple.com/library/ios/technotes/tn2265/tn2265_PersistentConnectionLogging.zip)
- _Apple Developer_: [APNs Port Functionality Information](https://support.apple.com/en-gb/102266)

## See Also

- [Troubleshoot Issues in iOS Service Extensions](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_troubleshooting_ios_extension.md)
