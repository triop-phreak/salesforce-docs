---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b35646c467077296f46e7c08a65f489399cc0f6ea2b114a3a9e89be8e5297b83
title: Track Cart
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_analytics/mc_engagement_analytics_android_recommendations_integrate_cart_track.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_analytics_android_recommendations_integrate_cart_track.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d1788b89d2f12097a82c67ba6bffc3c403b2d300b83ec4c7b59b867519410b51
products:
  - Marketing Cloud Engagement
---
# Track Cart

To track the contents of an in-app shopping cart, use [`trackCartContents()`](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/11.0/sdk/com.salesforce.marketingcloud.analytics/-analytics-manager/track-cart-contents.html). For more information about this method's general use with Einstein Recommendations, see _Salesforce Help_: [Track Items in Shopping Cart](https://help.salesforce.com/articleView?id=mktg.mc_ctc_track_cart.htm).

Use the analytics manager to track cart contents with items, quantities, and prices.


**SDK v10**


For SDK version 10, use this example.

```java
MarketingCloudSdk.requestSdk { engagementSdk ->
    val analyticsManager = engagementSdk.analyticsManager

    val cartItem = PiCartItem("Burger", 2, 2.99, "burger_123")
    val cart = PiCart(listOf(cartItem))

    analyticsManager.trackCartContents(cart)
}
```


**SDK v8**


For SDK version 8, use this example.

```java
SFMCSdk.requestSdk { sdk ->
  sdk.mp {
    val analyticsManager = it.analyticsManager


    val cartItem = PiCartItem("Burger", 2, 2.99, "burger_123")
    val cart = PiCart(listOf(cartItem))

    analyticsManager.trackCartContents(cart)
  }
}
```


**SDK v7**


For SDK version 7, use this example.

```java
MarketingCloudSdk.requestSdk {
  val analyticsManager = it.analyticsManager

  val cartItem = PiCartItem("Burger", 2, 2.99, "burger_123")
  val cart = PiCart(listOf(cartItem))

  analyticsManager.trackCartContents(cart)
}
```


