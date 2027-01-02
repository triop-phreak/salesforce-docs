---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f51712d0b74c97583fa044165b05ab66eb99f3ee792d818f82ffea7a2412b2b1
title: Track Push Notifications
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_analytics/mc_engagement_analytics_ios_push_track.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_analytics_ios_push_track.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7c5f0eb6f4bc0f00f854235f008603c8dabdf11d0b95320eb6906ca010e60291
products:
  - Marketing Cloud Engagement
---
# Track Push Notifications

To ensure proper tracking of push notifications in Marketing Cloud Engagement, call the SDK in your push notification handler method.

If you don't call the SDK in the handler method, open counts for your push messaging campaigns aren’t tracked. Implement the notification response handler as shown in these examples.


**SDK v10+**


For SDK version 10 and later, use this example.

```swift
// The method is called on the delegate when the user responds to the
// notification by opening the app, dismissing the notification, or choosing a
// UNNotificationAction. Set the delegate before the app returns from
// applicationDidFinishLaunching:.
func userNotificationCenter(
  _ center: UNUserNotificationCenter,
  didReceive response: UNNotificationResponse,
  withCompletionHandler completionHandler: @escaping () -> Void
) {
  // tell the SDK about the notification
  PushFeature.requestSdk { pushFeature in
    pushFeature?.setNotificationResponse(response)
  }
  completionHandler()
}
```


**SDK v8 and 9**


For SDK versions 8 and 9, use this example.

```swift
// The method is called on the delegate when the user responds to the
// notification by opening the app, dismissing the notification, or choosing a
// UNNotificationAction. Set the delegate before the app returns from
// applicationDidFinishLaunching:.
func userNotificationCenter(
  _ center: UNUserNotificationCenter,
  didReceive response: UNNotificationResponse,
  withCompletionHandler completionHandler: @escaping () -> Void
) {
  // tell the SDK about the notification
  SFMCSdk.requestPushSdk { mp in
      mp.setNotificationRequest(response.notification.request)
  }
  completionHandler()
}
```


**SDK v7**


For SDK version 7, use this example.

```swift
// The method is called on the delegate when the user responds to the
// notification by opening the app, dismissing the notification, or choosing a
// UNNotificationAction. Set the delegate before the app returns from
// applicationDidFinishLaunching:.
func userNotificationCenter(
  _ center: UNUserNotificationCenter,
  didReceive response: UNNotificationResponse,
  withCompletionHandler completionHandler: @escaping () -> Void
) {
  // tell the MarketingCloudSDK about the notification
  MarketingCloudSDK.sharedInstance().sfmc_setNotificationRequest(
    response.notification.request
  )
  completionHandler()
}
```


