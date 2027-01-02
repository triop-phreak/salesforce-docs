---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d6b21243bb2f72a4cc2f29c2e6f837aad8f5c43f1e2d37c9129a77927aff3a23
title: Track Page Views
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_analytics/mc_engagement_analytics_ios_recommendations_integrate_views_track.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_analytics_ios_recommendations_integrate_views_track.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1b7313cc204eb9cff0b24a562ac5fedf5b824463a5bc1431d41f840bbdd33c53
products:
  - Marketing Cloud Engagement
---
# Track Page Views

To implement page-view analytics in your app, use the `trackPageView` method.

For more information about using this method with Einstein Recommendations, see _Salesforce Help_: [Track Items Viewed](https://help.salesforce.com/articleView?id=mktg.mc_ctc_track_page_view.htm).


**SDK v10+**


For SDK version 10 and later, use this example.

```swift
MarketingCloudSdk.requestSdk { mc in
  mc?.trackPageView(
    url: "http://my.example.com",
    title: "page title",
    item: "item name",
    search: "search term"
  )
}
```


**SDK v8**


For SDK version 8, use this example.

```swift
SFMCSdk.requestPushSdk { mp in
  mp.trackPageView(
    url: "http://my.example.com",
    title: "page title",
    item: "item name",
    search: "search term"
  )
}
```


**SDK v7**


For SDK version 7, use this example.

```swift
MarketingCloudSDK.sharedInstance().sfmc_trackPageView(
  withURL: "http://my.example.com",
  title: "page title",
  item: "item name",
  search: "search term"
)
```


