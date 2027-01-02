---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 07f55d62a8536f318c0fb3d42b6770c9163868c1dfd7470a9473bf4f119f93b7
title: Send Custom Campaign Details to Google Analytics 4
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_analytics/mc_engagement_analytics_ga4_send.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_analytics_ga4_send.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: df3632e6e2b967aef78a97f748a3ad6b2e378b703c200cc484d1dbb59cd221c5
products:
  - Marketing Cloud Engagement
---
# Send Custom Campaign Details to Google Analytics 4

Use Google Analytics 4 (GA4) to obtain metrics for your MobilePush apps.

## Prerequisites

- Implement the Engagement SDK in your app.
- Implement the Firebase SDK in your app and configure it for your app platform:
  - For iOS apps, see _Get Started with Firebase_: [Add Firebase to your Apple project](https://firebase.google.com/docs/ios/setup).
  - For Android apps, see _Get Started with Firebase_: [Add Firebase to your Android project](https://firebase.google.com/docs/android/setup).

## Log the AnalyticsEventCampaignDetails Event

To log the `AnalyticsEventCampaignDetails` event:

1. Extract these parameters from the MobilePush message payload received from Marketing Cloud Engagement:
   - `sfmc_journey_id`
   - `sfmc_journey_name`
   - `sfmc_activity_id`
   - `sfmc_activity_name`
   - `sfmc_channel`
   - `sfmc_asset_id`
   - `sfmc_id`
2. Log an [AnalyticsEventCampaignDetails](https://firebase.google.com/docs/reference/swift/firebaseanalytics/api/reference/Constants#/c:FIREventNames.h@kFIREventCampaignDetails) event.

**note:** The `campaign_details` event is the first event sent to Google Analytics after receiving the push notification from Marketing Cloud Engagement. Sending this event first ensures that all subsequent events sent to Google Analytics are associated with the campaign details.

## iOS Example

This example demonstrates how to log the campaign details event in your iOS app using Swift, by extracting the necessary parameters from the `userInfo` dictionary and logging the `AnalyticsEventCampaignDetails` event.

```swift
func logAnalyticsEvent(userInfo: [AnyHashable : Any]) -> Void {
    var params:[String: String] = [:]

    if let sfmc_journey_id = userInfo["sfmc_journey_id"] {
        params["sfmc_journey_id"] = sfmc_journey_id as? String ?? ""
    }

    if let sfmc_journey_name = userInfo["sfmc_journey_name"] {
        params["sfmc_journey_name"] = sfmc_journey_name as? String ?? ""
    }

    if let sfmc_activity_id = userInfo["sfmc_activity_id"] {
        params["sfmc_activity_id"] = sfmc_activity_id as? String ?? ""
    }

    if let sfmc_activity_name = userInfo["sfmc_activity_name"] {
        params["sfmc_activity_name"] = sfmc_activity_name as? String ?? ""
    }

    if let sfmc_channel = userInfo["sfmc_channel"] {
        params["sfmc_channel"] = sfmc_channel as? String ?? ""
    }

    if let sfmc_asset_id = userInfo["sfmc_asset_id"] {
        params["sfmc_asset_id"] = sfmc_asset_id as? String ?? ""
    }

    if let sfmc_id = userInfo["sfmc_id"] {
        params["sfmc_id"] = sfmc_id as? String ?? ""
    }

    if params.count > 0 {
        Analytics.logEvent(AnalyticsEventCampaignDetails, parameters:params)
    }
}
```

## See Also

- _Salesforce Help_: [Manage Parameters](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_parameter_management.htm)
- _Salesforce Help_: [Configure Google Analytics App Tracking](https://help.salesforce.com/s/articleView?id=mktg.mc_gai_configure_app_tracking.htm)
