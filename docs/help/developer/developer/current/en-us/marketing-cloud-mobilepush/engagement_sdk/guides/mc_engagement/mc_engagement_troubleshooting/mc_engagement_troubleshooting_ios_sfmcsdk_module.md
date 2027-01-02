---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1c708d3163169c321f17a73286c2b8005e928fa42f509b076539042b075e7502
title: Troubleshoot the "No Such Module 'SFMCSDK'" Error
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_troubleshooting/mc_engagement_troubleshooting_ios_sfmcsdk_module.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_troubleshooting_ios_sfmcsdk_module.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e44c25a8f9d9a560af2d6d3fe1eaa79a0312eca02e4f733ea6728836a126c9be
products:
  - Marketing Cloud Engagement
---
# Troubleshoot the "No Such Module 'SFMCSDK'" Error

If Xcode can't find required modules for the Salesforce Engagement SDK, it reports this build error: "No such module 'SFMCSDK'".

The required dependencies for the SDK include the `SFMCSDK` module automatically. Don't install this module manually.

## Resolve This Issue

Complete these steps to resolve this error.

1. Confirm that your Podfile contains the pods listed in [Implement the SDK with CocoaPods](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/mc_engagement_integrate_ios/engagement_sdk_guide_integrate_ios_cocoapods.md) for your SDK version.
2. Run `pod install`.

## See Also

- [Implement the SDK with CocoaPods](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/mc_engagement_integrate_ios/engagement_sdk_guide_integrate_ios_cocoapods.md)
