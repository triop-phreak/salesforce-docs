---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9a16975dac079a1d6db4b9d84b676f4216ab442093fcb4f8cc1991b2a624905c
title: Track Page Views
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_analytics/mc_engagement_analytics_android_recommendations_integrate_views_track.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_analytics_android_recommendations_integrate_views_track.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 764e920d8400de053217613e4fddf5f4304b6300965b6aabb6285d8b2e95aee0
products:
  - Marketing Cloud Engagement
---
# Track Page Views

To implement page-view analytics in your app, use [`trackPageView()`](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/11.0/sdk/com.salesforce.marketingcloud.analytics/-analytics-manager/track-page-view.html). For more information about this method's general use with Einstein Recommendations, see _Salesforce Help_: [Track Page View](https://help.salesforce.com/s/articleView?id=mktg.mc_ctc_track_page_view.htm).

Use the analytics manager to track page views with URLs, titles, items, and search terms. The `trackPageView()` method requires, at a minimum, a String representing the in-app URL to be tracked. Additional overloaded methods are available. Refer to the Javadoc for details.


**SDK v10**


For SDK version 10, use this example.

```java
MarketingCloudSdk.requestSdk { engagementSdk ->
    val analyticsManager = engagementSdk.analyticsManager

    analyticsManager.trackPageView("url")
    analyticsManager.trackPageView("url", "title")
    analyticsManager.trackPageView("url", "title", "item")
    analyticsManager.trackPageView("url", "title", "item", "searchTerms")
}
```


**SDK v8**


For SDK version 8, use this example.

```java
SFMCSdk.requestSdk { sdk ->
  sdk.mp {
    val analyticsManager = it.analyticsManager

    analyticsManager.trackPageView("url")
    analyticsManager.trackPageView("url", "title")
    analyticsManager.trackPageView("url", "title", "item")
    analyticsManager.trackPageView("url", "title", "item", "searchTerms")
  }
}
```


**SDK v7**


For SDK version 7, use this example.

```java
MarketingCloudSdk.requestSdk {
  val analyticsManager = it.analyticsManager

  analyticsManager.trackPageView("url")
  analyticsManager.trackPageView("url", "title")
  analyticsManager.trackPageView("url", "title", "item")
  analyticsManager.trackPageView("url", "title", "item", "searchTerms")
}
```


