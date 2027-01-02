---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ac95d9cf89326f44080135a107e8e0bf9a2e4f73e9943a39372c1e638e892e99
title: Integrate Einstein Recommendations and Collect API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_analytics/mc_engagement_analytics_ios_recommendations_integrate.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_analytics_ios_recommendations_integrate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7de8fce9dad650cda4429804cb2d252ff20dbbe8f0e1737ed485461d1b521550
products:
  - Marketing Cloud Engagement
---
# Integrate Einstein Recommendations and Collect API

Einstein Recommendations uses a unique identifier called the `PIID` to attribute analytics to specific users. By default, the SDK uses the contact key as the PIID. You can explicitly set this value in your app.

The SDK includes a configuration option called `useLegacyPiIdentifier`. When enabled, this option replaces an absent or empty PIID with the contact key. When disabled, the SDK doesn't replace an absent or empty PIID.

Configure the SDK with `pianalytics` and `useLegacyPiIdentifier` as described in [Configure the SDK for iOS](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/mc_engagement_integrate_ios/mc_engagement_integrate_ios_configure.md).

**important:** To ensure future compatibility, we recommend that you explicitly set the PIID.

Set or clear the PIID to control which user receives attribution for collected analytics.


**SDK v10+**


Use this code example with SDK version 10 or later.

```swift
MarketingCloudSdk.requestSdk { mc in
  // Example: Setting and clearing pi identifier.
  // Setting the pi identifier
  mc?.setPiIdentifier("example@email.com")

  // Clearing the pi identifier
  mc?.setPiIdentifier(nil)
}
```


**SDK v8**


Use this code example with SDK version 8.

```swift
SFMCSdk.requestPushSdk { mp in
    // Example: Setting and clearing pi identifier.
    // Setting the pi identifier
    mp.setPiIdentifier("example@email.com")

    // Clearing the pi identifier
    mp.setPiIdentifier(nil)
}
```


**SDK v7**


Use this code example with SDK version 7.

```swift
// Example: Setting and clearing pi identifier.
// Setting the pi identifier
MarketingCloudSDK.sharedInstance().sfmc_setPiIdentifier("example@email.com")

// Clearing the pi identifier
MarketingCloudSDK.sharedInstance().sfmc_setPiIdentifier(nil)
```



## Integration Methods

Integrate your mobile app with Einstein Recommendations using these methods. You must have an existing Einstein Recommendations deployment and enable the `pianalytics` option when you configure the SDK.

### Track Cart

[Track the contents of an in-app shopping cart](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_analytics_ios_recommendations_integrate_cart_track.md) to send cart data to Einstein Recommendations. Use this method to capture items, quantities, and prices as users build their carts.

### Track Conversion

[Track purchases made through your mobile app](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_analytics_ios_recommendations_integrate_conversion_track.md) to record order details including shipping, discounts, and cart contents. This data helps Einstein Recommendations understand purchase patterns.

### Track Page Views

[Implement page-view analytics](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_analytics_ios_recommendations_integrate_views_track.md) to track which items and pages users view in your app. This information helps Einstein Recommendations provide better product suggestions.

---

Rights of ALBERT EINSTEIN are used with the permission of The Hebrew University of Jerusalem. Represented exclusively by Greenlight.
