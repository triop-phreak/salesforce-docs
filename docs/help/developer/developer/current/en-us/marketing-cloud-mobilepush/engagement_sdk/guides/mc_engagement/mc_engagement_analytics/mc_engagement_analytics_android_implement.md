---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 62d4f5becf000cf269c7df4051386eeeffcf24cfd247b672b3e097a452af456c
title: Enable and Use Analytics on Android
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_analytics/mc_engagement_analytics_android_implement.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_analytics_android_implement.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3c0ac5bb40dfb03b41148654508117dbc241f946fd9e49cf31c5c065d9576754
products:
  - Marketing Cloud Engagement
---
# Enable and Use Analytics on Android

Enable analytics in your mobile app using [`MarketingCloudConfig.Builder()`](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/11.0/sdk/com.salesforce.marketingcloud/-marketing-cloud-config/-builder/index.html) to set the necessary parameters for tracking push notifications, inbox messages, and Einstein Recommendations events.

- To implement analytics in your mobile app, set the [`analyticsEnabled`](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/11.0/sdk/com.salesforce.marketingcloud/-marketing-cloud-config/-builder/set-analytics-enabled.html) parameter to `true`.
- To implement web and mobile analytics in your mobile app via Einstein Recommendations, set the [`piAnalyticsEnabled`](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/11.0/sdk/com.salesforce.marketingcloud/-marketing-cloud-config/-builder/set-pi-analytics-enabled.html) parameter to `true`.

Configure the SDK with analytics enabled during initialization.


**SDK v10+**


For SDK version 10 or higher, use this example.

```java
SFMCSdk.configure(applicationContext as Application, SFMCSdkModuleConfig.build {
  engagementModuleConfig = MarketingCloudConfig.builder().apply {
    // Other configuration values
    setAnalyticsEnabled(true) // Enable ET Analytics, default = false
    setPiAnalyticsEnabled(true) // Enable Predictive Intelligence Analytics, default = false

    /*
      To explicitly control PI analytic attribution set setUseLegacyPiIdentifier to false
      and set a value for the Predictive Intelligence Identifier in the SDK's AnalyticsManager.
    */
    setUseLegacyPiIdentifier(false)
  }.build(applicationContext)
}) {
  // Handle initialization status
}
```


**SDK v8 or 9**


For SDK version 8 or 9, use this example.

```java
SFMCSdk.configure(applicationContext as Application, SFMCSdkModuleConfig.build {
  pushModuleConfig = MarketingCloudConfig.builder().apply {
    // Other configuration values
    setAnalyticsEnabled(true) // Enable ET Analytics, default = false
    setPiAnalyticsEnabled(true) // Enable Predictive Intelligence Analytics, default = false

    /*
      To explicitly control PI analytic attribution set setUseLegacyPiIdentifier to false
      and set a value for the Predictive Intelligence Identifier in the SDK's AnalyticsManager.
    */
    setUseLegacyPiIdentifier(false)
  }.build(applicationContext)
}) {
  // Handle initialization status
}
```


**SDK v7**


For SDK version 7, use this example.

```java
MarketingCloudSdk.init(applicationContext as Application, MarketingCloudConfig.builder().apply {
  // Other configuration values
  setAnalyticsEnabled(true) // Enable ET Analytics, default = false
  setPiAnalyticsEnabled(true) // Enable Predictive Intelligence Analytics, default = false

  /*
     To explicitly control PI analytic attribution setUseLegacyPiIdentifier to false
     and set a value for the Predictive Intelligence Identifier in the SDK's AnalyticsManager.
   */
  setUseLegacyPiIdentifier(false)

}.build(applicationContext)) {
  // Handle initialization status
}
```



## Integrate Einstein Recommendations and Collect API

[Integrate Einstein Recommendations](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_analytics_android_recommendations_integrate.md) to attribute collected analytics to specific users and track cart contents, conversions, page views, and inbox message opens. Configure the PIID identifier and use the integration methods to connect your mobile app with Einstein Recommendations.
