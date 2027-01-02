---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 95ed312cfcb191164407093e396d5df6d141afacc3a609d1542fdf521549ecf5
title: Track Inbox Message Opens
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_analytics/mc_engagement_analytics_android_recommendations_integrate_opens_track.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_analytics_android_recommendations_integrate_opens_track.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e094de50a95a9cc97c3e83ea47117745f5696d02fc8c2f5f8fc16b4c2e72608c
products:
  - Marketing Cloud Engagement
---
# Track Inbox Message Opens

To track when users open inbox messages, call the open-tracking method for your SDK version. The method sends the open analytic value to Marketing Cloud Engagement. The SDK automatically provides analytics for message downloads.

- In version 12 and later, call [`trackMessageOpenEvent()`](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/12.0/inboxfeaturemodule/com.salesforce.marketingcloud.inboxfeature/-inbox-message-manager/index.html) on the `InboxMessageManager`. Version 12 removes `AnalyticsManager.trackInboxOpenEvent()`.
- In version 11 and earlier, call [`trackInboxOpenEvent()`](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/11.0/sdk/com.salesforce.marketingcloud.analytics/-analytics-manager/track-inbox-open-event.html) on the analytics manager.

To upgrade an app to version 12, see [Upgrade Android to SDK Version 12](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/mc_engagement_upgrade/mc_engagement_upgrade_android_v12.md).


**SDK v12**


For SDK version 12 and later, use this example. `trackMessageOpenEvent` doesn't mark the message as read. To mark it as read, also call `setMessageRead`.

```kotlin
InboxFeature.requestSdk { inboxFeature ->
    val inboxMessageManager = inboxFeature.getInboxMessageManager()

    inboxMessageManager.trackMessageOpenEvent(message)
}
```


**SDK v10 and v11**


For SDK version 10 or 11, use this example.

```java
MarketingCloudSdk.requestSdk { engagementSdk ->
    val analyticsManager = engagementSdk.analyticsManager

    analyticsManager.trackInboxOpenEvent(message as InboxMessage)
}
```


**SDK v8**


For SDK version 8, use this example.

```java
SFMCSdk.requestSdk { sdk ->
  sdk.mp {
    val analyticsManager = it.analyticsManager

    analyticsManager.trackInboxOpenEvent(message as InboxMessage)
  }
}
```


**SDK v7**


For SDK version 7, use this example.

```java
MarketingCloudSdk.requestSdk {
  val analyticsManager = it.analyticsManager

  analyticsManager.trackInboxOpenEvent(message as InboxMessage)
}
```


