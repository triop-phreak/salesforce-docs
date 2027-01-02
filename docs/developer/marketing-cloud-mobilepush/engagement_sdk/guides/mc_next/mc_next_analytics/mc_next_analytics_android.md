---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 965d5909b40a0fa3d7f8e86567394d074767e440d0a7215621112991bf04dfa1
title: Enable and Use Analytics on Android
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_next/mc_next_analytics/mc_next_analytics_android.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_next_analytics_android.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0c4dc41b99be07b0e46dc68c67a7487e37bef5bd719eb051a8b2d67db6045094
products:
  - Marketing Cloud Engagement
---
# Enable and Use Analytics on Android

Enable analytics in your mobile app using [`MobileAppMessagingConfig.builder()`](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/11.0/mobileappmessaging/com.salesforce.marketingcloud.mobileappmessaging/-mobile-app-messaging-config/-builder/index.html) to set the necessary parameters.

- To implement analytics in your mobile app, set the [`analyticsEnabled`](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/11.0/mobileappmessaging/com.salesforce.marketingcloud.mobileappmessaging/-mobile-app-messaging-config/-builder/analytics-enabled.html) parameter to `true`.

```kotlin
  SFMCSdk.configure(applicationContext as Application, SFMCSdkModuleConfig.build {
    mamModuleConfig = MobileAppMessagingConfig.builder().apply {
      analyticsEnabled(true) // Enable analytics, default = false
    }.build()
}) {
  // Handle initialization status
}
```
