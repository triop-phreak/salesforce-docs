---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ce2546f741c3b63e45e7717cd114b02a45a9ce702877cdd5fc8416147cf02a00
title: Apple Privacy Manifest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_integrate_ios/engagement_sdk_guide_integrate_ios_privacy_manifest.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/engagement_sdk_guide_integrate_ios_privacy_manifest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1037de13b885ad9b8b990c5b1ffa41816debf2b3edf27bcb10ef6c4f1ce7fdc9
products:
  - Marketing Cloud Engagement
---
# Apple Privacy Manifest

A privacy manifest is a file that details the privacy practices of an app or its third-party SDKs. In iOS version 17 and later, Apple requires SDKs to provide a privacy manifest.

Your app must include this information in its privacy manifest:

- The types of data your app collects. Apple provides a list of data categories.
- The reasons for collecting the data.
- The privacy manifest for all third-party SDKs that the app uses.

## Required Reason API Usage

Apple provides a list of the [required reason APIs](https://developer.apple.com/documentation/bundleresources/privacy_manifest_files/describing_use_of_required_reason_api) for data usage. Apple requires the Salesforce Engagement SDK to declare the APIs it uses so that a developer can verify that the APIs are being used for the expected reasons.

The privacy manifest for version 8.1.2 and later of the Engagement SDK uses the `NSPrivacyAccessedAPICategoryUserDefaults` Required Reason API to persist SDK settings related to data migration, SDK privacy mode, and API sync retry timestamp.

## Collected Data Type Declaration

Apple requires that third-party SDKs, including the Engagement SDK, to declare the types of [data collected](https://developer.apple.com/documentation/bundleresources/describing-data-use-in-privacy-manifests) in privacy manifest files.

Version 9.0.0 and later of the SDK use the `NSPrivacyCollectedDataTypePurposeAnalytics` Collected Data Type, which is declared in the SDK’s privacy manifest. The SDK uses `NSPrivacyCollectedDataTypePurposeAnalytics` to gather data that helps understand the effectiveness of existing features, plan new features, or measure audience size and characteristics. Data isn't linked to users or used for tracking.
