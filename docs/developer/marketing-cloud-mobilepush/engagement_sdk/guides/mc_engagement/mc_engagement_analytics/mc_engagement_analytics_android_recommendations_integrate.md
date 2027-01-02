---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5bafe2d5940775e6ee096d4e8c6b9cf8c264dcbb92c5434ec36eec903253019e
title: Integrate Einstein Recommendations and Collect API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_analytics/mc_engagement_analytics_android_recommendations_integrate.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_analytics_android_recommendations_integrate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 566ae6a44ed729acd4edf3a3275533dd2882c452511943201e1ea57b4bd09e2f
products:
  - Marketing Cloud Engagement
---
# Integrate Einstein Recommendations and Collect API

Einstein Recommendations analytics uses a unique identifier to attribute collected analytics to a specific user. By default, the SDK uses the Contact Key as this identifier, also known as the Predictive Intelligence Identifier (PIID). Your app can explicitly set this value.

For configuration information, see [`setPiIdentifier`](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/11.0/sdk/com.salesforce.marketingcloud.analytics/-analytics-manager/set-pi-identifier.html) and [`setUseLegacyPiIdentifier`](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/11.0/sdk/com.salesforce.marketingcloud/-marketing-cloud-config/use-legacy-pi-identifier.html).

**important:** If the PIID is unset or `null`, and the SDK is set to use the Legacy PIID, it uses the Contact Key instead.

Set or clear the PIID to control which user receives attribution for collected analytics. Use the analytics manager to manage the identifier.


**SDK v10**


For SDK version 10, use this example.

```java
MarketingCloudSdk.requestSdk { engagementSdk ->
  val analyticsManager = engagementSdk.analyticsManager

  // Set the PI ID
  analyticsManager.piIdentifier = "developer@salesforce.com"

  // Clear the PI ID
  analyticsManager.piIdentifier = null
}
```


**SDK v8**


For SDK version 8, use this example.

```java
SFMCSdk.requestSdk { sdk ->
  sdk.mp {
    val analyticsManager = it.analyticsManager

    // Set the PI ID
    analyticsManager.piIdentifier = "developer@salesforce.com"

    // Clear the PI ID
    analyticsManager.piIdentifier = null
  }
}
```


**SDK v7**


For SDK version 7, use this example.

```java
MarketingCloudSdk.requestSdk {
  val analyticsManager = it.analyticsManager

  // Set the PI ID
  analyticsManager.piIdentifier = "developer@salesforce.com"

  // Clear the PI ID
  analyticsManager.piIdentifier = null
}
```



## Integration Methods

Use these methods to integrate your mobile app with Einstein Recommendations. To use these methods, you must have an existing [Einstein Recommendations](https://help.salesforce.com/articleView?id=mktg.mc_pb_personalization_builder.htm) deployment, and you must enable the `PiAnalytics` option when you configure your SDK.

### Track Cart

[Track the contents of an in-app shopping cart](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_analytics_android_recommendations_integrate_cart_track.md) to send cart data to Einstein Recommendations. Use this method to capture items, quantities, and prices as users build their carts.

### Track Conversion

[Track purchases made through your mobile app](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_analytics_android_recommendations_integrate_conversion_track.md) to record order details including shipping, discounts, and cart contents. This data helps Einstein Recommendations understand purchase patterns.

### Track Page Views

[Implement page-view analytics](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_analytics_android_recommendations_integrate_views_track.md) to track which items and pages users view in your app. This information helps Einstein Recommendations provide better product suggestions.

### Track Inbox Message Opens

[Track inbox message opens](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_analytics_android_recommendations_integrate_opens_track.md) to send open analytic values to Marketing Cloud Engagement. The SDK automatically provides analytics for message downloads.

---

Rights of ALBERT EINSTEIN are used with the permission of The Hebrew University of Jerusalem. Represented exclusively by Greenlight.
