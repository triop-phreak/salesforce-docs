---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 77bf68fac2e0302aeb6742f787c8e76b1b3e9a8a5324636186909ff819a81731
title: Enable and Use Analytics on iOS
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_next/mc_next_analytics/mc_next_analytics_ios.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_next_analytics_ios.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cee171c4b9bb4ee1bdc75760c1afe02eb616228168c1ce37a067ec4503d01977
products:
  - Marketing Cloud Engagement
---
# Enable and Use Analytics on iOS

Enable analytics in your configuration file using the `analytics:true` value. The SDK collects analytics in the background and when your app calls SDK methods.

## Track Push Notifications

To make sure that the SDK and Marketing Cloud Next track push notifications accurately, call the SDK in your push notification handler method. If you don’t, analytic events can’t track open counts for your push messaging campaigns.

```swift
/**
The method is called on the delegate when the user responds to the notification
by opening the application, dismissing the notification or choosing a
UNNotificationAction. Set the delegate before the application returns from
applicationDidFinishLaunching:.
**/
func userNotificationCenter(
  _ center: UNUserNotificationCenter, didReceive response: UNNotificationResponse,
  withCompletionHandler completionHandler: @escaping () -> Void
) {
  // tell the SDK about the notification
  PushFeature.requestSdk { pushFeature in
    pushFeature?.setNotificationResponse(response)
  }
  completionHandler()
}
```

## See Also

- [Enable and Use Analytics on Android](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_next_analytics_android.md)
- [Runtime Toggles](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/mc_next_runtime_toggles.md)
