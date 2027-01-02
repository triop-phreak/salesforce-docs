---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c3288525efcdf77667e4944905b796059e88e18fcb95247013f2ae28903d9b4c
title: Migrate iOS Apps to Version 10 of the SDK using CocoaPods
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_upgrade/mc_engagement_upgrade_ios_v10_cocoapods.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_upgrade_ios_v10_cocoapods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7e89ef6b453eedd20626476c11c1cf77a19f6a643fd2f26c3d489f3f2fd19442
products:
  - Marketing Cloud Engagement
---
# Migrate iOS Apps to Version 10 of the SDK using CocoaPods

To migrate your iOS apps to version 10 of the SDK using CocoaPods, remove the existing SDK imports and add these imports:

```swift
import MarketingCloudSDK
import PushFeatureSDK
```
