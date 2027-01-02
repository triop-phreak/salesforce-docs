---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bffd5f2e7ed983aad9905dd254bb058908771a48276da3421e58c087380d5407
title: Troubleshoot Multiple Push SDKs with Swizzling Disabled
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_troubleshooting/mc_engagement_troubleshooting_ios_multiple_sdks_without_swizzling.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_troubleshooting_ios_multiple_sdks_without_swizzling.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d39864e50611143f5581ed15242674f842a0ce9996e7a68b446d077b5089ba08
products:
  - Marketing Cloud Engagement
---
# Troubleshoot Multiple Push SDKs with Swizzling Disabled

To disable Swizzling, refer to the other push provider’s documentation. When Swizzling is disabled in the other push provider, the default `AppDelegate` methods are called.


**SDK v10**


For SDK version 10 and later, use this code:

```swift
// Disable Swizzling in the other push provider used
//registerForRemoteNotifications() method gets to this callback
func application(_ application: UIApplication, didRegisterForRemoteNotificationsWithDeviceToken deviceToken: Data) {
    PushFeature.requestSdk { pushFeature in
        pushFeature?.setDeviceToken(deviceToken)
    }
}

/**
 REQUIRED IMPLEMENTATION
 */
func application(_ application: UIApplication, didReceiveRemoteNotification userInfo: [AnyHashable : Any], fetchCompletionHandler completionHandler: @escaping (UIBackgroundFetchResult) -> Void) {
    PushFeature.requestSdk { pushFeature in
        pushFeature?.setNotificationUserInfo(userInfo)
    }
    completionHandler(.newData)
}

func userNotificationCenter(_ center: UNUserNotificationCenter, didReceive response: UNNotificationResponse, withCompletionHandler completionHandler: @escaping () -> Void) {
    PushFeature.requestSdk { pushFeature in
        pushFeature?.setNotificationResponse(response)
    }
    completionHandler()
}

func userNotificationCenter(_ center: UNUserNotificationCenter, willPresent notification: UNNotification, withCompletionHandler completionHandler: @escaping (UNNotificationPresentationOptions) -> Void) {
    completionHandler([.banner, .list, .sound])
}
```


**SDK v8**


For SDK version 8, use this code:

```swift
// Disable Swizzling in the other push provider used
//registerForRemoteNotifications() method gets to this callback
func application(_ application: UIApplication, didRegisterForRemoteNotificationsWithDeviceToken deviceToken: Data) {
    SFMCSdk.requestPushSdk { mp in
        mp.setDeviceToken(deviceToken)
    }
}

/**
 REQUIRED IMPLEMENTATION
 */
func application(_ application: UIApplication, didReceiveRemoteNotification userInfo: [AnyHashable : Any], fetchCompletionHandler completionHandler: @escaping (UIBackgroundFetchResult) -> Void) {
    SFMCSdk.requestPushSdk { mp in
        mp.setNotificationUserInfo(userInfo)
    }
    completionHandler(.newData)
}

func userNotificationCenter(_ center: UNUserNotificationCenter, didReceive response: UNNotificationResponse, withCompletionHandler completionHandler: @escaping () -> Void) {
    SFMCSdk.requestPushSdk { mp in
        mp.setNotificationRequest(response.notification.request)
    }
    completionHandler()
}

func userNotificationCenter(_ center: UNUserNotificationCenter, willPresent notification: UNNotification, withCompletionHandler completionHandler: @escaping (UNNotificationPresentationOptions) -> Void) {
    completionHandler([.banner, .list, .sound])
}
```



## See Also

- [Troubleshoot Multiple Push SDKs](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_troubleshooting_ios_multiple_sdks.md)
- [Troubleshoot Multiple Push SDKs with Swizzling Enabled](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_troubleshooting_ios_multiple_sdks_with_swizzling.md)
