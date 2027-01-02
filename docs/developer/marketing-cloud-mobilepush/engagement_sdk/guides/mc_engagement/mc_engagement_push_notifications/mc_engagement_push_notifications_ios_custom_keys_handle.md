---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cad604eedbfcdf08324324a0928be836362e5425380ed130cd723a6799595d10
title: Handle Custom Keys Sent with Message Payload
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_push_notifications/mc_engagement_push_notifications_ios_custom_keys_handle.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_push_notifications_ios_custom_keys_handle.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 13d645b5089b6f289b24ebd7730eddd15dc41ca7b5654a8ceb2c9eb2d110ba6c
products:
  - Marketing Cloud Engagement
---
# Handle Custom Keys Sent with Message Payload

Send additional data with your push notifications using custom keys. Custom keys let you pass information beyond the standard notification title, body, and badge. Additional information can include product IDs, user preferences, tracking parameters, or any data your app needs. When a user taps a notification, your app can extract these custom values from the notification’s `userInfo` dictionary and use them to navigate to specific content, update the UI, trigger analytics events, or perform other custom logic.

For example, an e-commerce app can include a product ID in a custom key to open the product detail page directly. A news app can pass an article ID to display the full story. Or you can include tracking parameters that third-party analytics tools use to measure campaign effectiveness.

Enable custom keys on the Administration page in Marketing Cloud Engagement Setup before sending notifications with custom data.

![The MobilePush Administration page in Marketing Cloud Engagement, showing the Custom Keys option enabled.](https://developer.salesforce.com/media/push-messaging/custom-keys-marketer-enable.png)

Next, implement custom key support in your app by extending your push notification handler to extract the push’s `userInfo` dictionary and the values it contains.


**SDK v10+**

This code example shows how to handle custom keys using version 10 or later of the SDK.

```swift
// The method is called on the delegate when the user responds to the
// notification by opening the app, dismissing the notification, or choosing a
// UNNotificationAction. Set the delegate before the application returns from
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
  // the dictionary containing custom keys
  let userInfo = response.notification.request.content.userInfo
  let someValue = userInfo["someKey"] as? String
  // App-specific usage
  print(someValue ?? "someValue is nil")
  completionHandler()
}
```


**SDK v9**

For version 9 of the SDK, use this code.

```swift
// The method will be called on the delegate when the user responded to the notification by opening the application, dismissing the notification or choosing a UNNotificationAction. The delegate must be set before the application returns from applicationDidFinishLaunching:.
func userNotificationCenter(_ center: UNUserNotificationCenter, didReceive response: UNNotificationResponse, withCompletionHandler completionHandler: @escaping () -> Void) {
    // tell the SDK about the notification
    SFMCSdk.requestPushSdk { mp in
        mp.setNotificationResponse(response)
    }
    // the dictionary containing custom keys
    let userInfo = response.notification.request.content.userInfo
    let someValue = userInfo["someKey"] as? String
    // application-specific usage follows
    print(someValue ?? "someValue is nil")
    completionHandler()
}
```


**SDK v8.1**

For version 8.1 of the SDK, use this code.

```swift
// The method will be called on the delegate when the user responded to the notification by opening the application, dismissing the notification or choosing a UNNotificationAction. The delegate must be set before the application returns from applicationDidFinishLaunching:.
func userNotificationCenter(_ center: UNUserNotificationCenter, didReceive response: UNNotificationResponse, withCompletionHandler completionHandler: @escaping () -> Void) {
    // tell the SDK about the notification
    SFMCSdk.requestPushSdk { mp in
        mp.setNotificationRequest(response.notification.request)
    }
    // the dictionary containing custom keys
    let userInfo = response.notification.request.content.userInfo
    let someValue = userInfo["someKey"] as? String
    // application-specific usage follows
    print(someValue ?? "someValue is nil")
    completionHandler()
}
```


**SDK v8**

For version 8.0 of the SDK, use this code.

```swift
// The method will be called on the delegate when the user responded to the notification by opening the application, dismissing the notification or choosing a UNNotificationAction. The delegate must be set before the application returns from applicationDidFinishLaunching:.
func userNotificationCenter(_ center: UNUserNotificationCenter, didReceive response: UNNotificationResponse, withCompletionHandler completionHandler: @escaping () -> Void) {
    // Tell the SDK about the notification
    // See Step 5: Capture Notifications on Launch only for 8.0.x under Migrate to Mobile Push SDK Version 8.x for iOS to capture the notification request.
    mp.setNotificationRequest(response.notification.request)

    // the dictionary containing custom keys
    let userInfo = response.notification.request.content.userInfo
    let someValue = userInfo["someKey"] as? String
    // application-specific usage follows
    print(someValue ?? "someValue is nil")
    completionHandler()
}
```


**SDK v7**

For version 7 of the SDK, use this code.

```swift
// The method will be called on the delegate when the user responded to the notification by opening the application, dismissing the notification or choosing a UNNotificationAction. The delegate must be set before the application returns from applicationDidFinishLaunching:.
func userNotificationCenter(_ center: UNUserNotificationCenter, didReceive response: UNNotificationResponse, withCompletionHandler completionHandler: @escaping () -> Void) {
    // tell the MarketingCloudSDK about the notification
    MarketingCloudSDK.sharedInstance().sfmc_setNotificationRequest(response.notification.request)
    // the dictionary containing custom keys
    let userInfo = response.notification.request.content.userInfo
    let someValue = userInfo["someKey"] as? String
    // application-specific usage follows
    print(someValue ?? "someValue is nil")
    completionHandler()
}
```


