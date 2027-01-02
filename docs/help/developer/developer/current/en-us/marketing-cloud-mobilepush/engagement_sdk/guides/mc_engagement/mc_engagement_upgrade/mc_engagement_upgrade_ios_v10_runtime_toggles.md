---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4c26f706a469ff03d7e9ec1c849281df0617e3cda32f0eb33982e565f6dc1e7e
title: Set Runtime Toggles in iOS Apps That Use SDK Version 10
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_upgrade/mc_engagement_upgrade_ios_v10_runtime_toggles.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_upgrade_ios_v10_runtime_toggles.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 26609399da22043d916d51bc8257c35030d70342140cf1b85224c07b4686f538
products:
  - Marketing Cloud Engagement
---
# Set Runtime Toggles in iOS Apps That Use SDK Version 10

The process of modifying runtime toggles has changed in version 10 of the SDK. To upgrade your app to version 10 of the SDK, first [update the initialization code](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_upgrade_ios_v10.md). Then, use this code example to update the runtime toggles code in your app.

```swift
MarketingCloudSdk.requestSdk { mc in
  //Analytics
  mc?.setAnalyticsEnabled(_: Bool)
  mc?.isAnalyticsEnabled()

  mc?.setPiAnalyticsEnabled(_: Bool)
  mc?.isPiAnalyticsEnabled()

  //Messaging
  mc?.setLocationEnabled(_: Bool)
  mc?.isLocationEnabled()

  mc?.setInboxEnabled(_: Bool)
  mc?.isInboxEnabled()
}
```
