---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3a813aac092cf9e0e0849c3cdbe16a88667bf90e5abbb6d4770014be313d0f8b
title: Runtime Toggles
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_next/mc_next_runtime_toggles.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_next_runtime_toggles.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: acbc21d09e6a34d30a55fd2de5320d61fcd61af70e87c4613460302f14eed798
products:
  - Marketing Cloud Engagement
---
# Runtime Toggles

To dynamically enable or disable specific functionalities of the SDK without reinitializing it, use Runtime Toggles, also known as Feature Toggles. Runtime Toggles help you fine-tune your application’s behavior and adapt to changing requirements.

The Mobile App Messaging SDK supports runtime toggles for Analytics features.

## API Usage

To interact with the Runtime Toggles, the SDK provides APIs for each feature to set and get the status of toggled feature. Use this code example to enable and disable analytics for Android apps.

```kotlin
MobileAppMessaging.requestSdk { mamSdk ->
  mamSdk.getAnalyticsManager().areAnalyticsEnabled()
  mamSdk.getAnalyticsManager().enableAnalytics()
  mamSdk.getAnalyticsManager().disableAnalytics()
}
```

Use this code example to enable and disable analytics for iOS apps.

```swift
MobileAppMessaging.requestSdk { mam in
  //Analytics
  mam?.setAnalyticsEnabled(_: Bool)
  mam?.isAnalyticsEnabled()
}
```

## See Also

- [Analytics](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_next_analytics/mc_next_analytics.md)
