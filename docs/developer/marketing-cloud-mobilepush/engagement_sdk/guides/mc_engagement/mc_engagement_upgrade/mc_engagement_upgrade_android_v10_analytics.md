---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b017a74785f178c6c546009e2c40229b9064a0e8260813cda477cd0afd7d71a7
title: Analytics in Android Apps That Use SDK Version 10
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_upgrade/mc_engagement_upgrade_android_v10_analytics.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_upgrade_android_v10_analytics.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1041c9302cd7c1811351396f6beceff55ce65f50570ae23eb1beaceacd473db2
products:
  - Marketing Cloud Engagement
---
# Analytics in Android Apps That Use SDK Version 10

The processes for enabling and using analytics features have been updated in version 10 of the SDK. To upgrade your app to version 10 of the SDK, first [update the initialization code](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_upgrade_android_v10.md). Then, use these code examples to update the analytics code in your app.

## Enable Analytics

Use this code example to enable analytics during SDK initialization.

```kotlin
SFMCSdk.configure(applicationContext as Application, SFMCSdkModuleConfig.build {
  engagementModuleConfig = MarketingCloudConfig.builder().apply {
    // Other configuration values
    setAnalyticsEnabled(true) // Enable ET Analytics, default = false
    setPiAnalyticsEnabled(true) // Enable Predictive Intelligence Analytics, default = false

    /*
      To explicitly control PI analytic attribution setUseLegacyPiIdentifier to false
      and set a value for the Predictive Intelligence Identifier in the SDK’s AnalyticsManager.
    */
    setUseLegacyPiIdentifier(false)
  }.build(applicationContext)
}) {
  // TODO handle initialization status
}
```

## Analytics Attribution

Use this code example to set the Predictive Intelligence Identifier in the SDK’s AnalyticsManager.

```kotlin
MarketingCloudSdk.requestSdk { engagementSdk ->
  val analyticsManager = engagementSdk.analyticsManager

  // Set the PI ID
  analyticsManager.piIdentifier = "developer@salesforce.com"

  // Clear the PI ID
  analyticsManager.piIdentifier = null
}
```

## Track Cart Contents

Use this code example to track the contents of an in-app shopping cart.

```kotlin
MarketingCloudSdk.requestSdk { engagementSdk ->
  val analyticsManager = engagementSdk.analyticsManager

  val cartItem = PiCartItem("Burger", 2, 2.99, "burger_123")
  val cart = PiCart(listOf(cartItem))

  analyticsManager.trackCartContents(cart)
}
```

## Track Cart Conversion

Use this code example to track the conversion of an in-app shopping cart.

```kotlin
MarketingCloudSdk.requestSdk { engagementSdk ->
  val analyticsManager = engagementSdk.analyticsManager

  val cartItem = PiCartItem("Burger", 2, 2.99, "burger_123")
  val cart = PiCart(listOf(cartItem))
  val order = PiOrder(cart, "ABC1234", 4.99, .2)

  analyticsManager.trackCartConversion(order)
}
```

## Track Page Views

Use this code example to track the page views in your app.

```kotlin
MarketingCloudSdk.requestSdk { engagementSdk ->
  val analyticsManager = engagementSdk.analyticsManager

  // trackPageView() requires a String representing the in-app URL to be tracked.
  // Additional overloaded methods are available. See the Javadoc for details.
  analyticsManager.trackPageView("url")
  analyticsManager.trackPageView("url", "title")
  analyticsManager.trackPageView("url", "title", "item")
  analyticsManager.trackPageView("url", "title", "item", "searchTerms")
}
```

## Track Inbox Message Opens

Use this code example to track the opens of an inbox message.

```kotlin
MarketingCloudSdk.requestSdk { engagementSdk ->
  val analyticsManager = engagementSdk.analyticsManager

  analyticsManager.trackInboxOpenEvent(message as InboxMessage)
}
```
