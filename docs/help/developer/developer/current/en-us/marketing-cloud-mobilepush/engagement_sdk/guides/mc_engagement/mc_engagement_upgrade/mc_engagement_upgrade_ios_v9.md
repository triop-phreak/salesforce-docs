---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dcdf31cde272d6b3bc0c14566cfb4309099747d2f6e1679f31d7846dbb2bd6c7
title: Upgrade iOS to SDK Version 9
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_upgrade/mc_engagement_upgrade_ios_v9.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_upgrade_ios_v9.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 430060aa9919551c28631f0a35f28687b919e158690a8ffe9f1d63b1d07573b6
products:
  - Marketing Cloud Engagement
---
# Upgrade iOS to SDK Version 9

Version 9 of the SDK expands your iOS push messaging capabilities with the introduction of carousel push notifications, push delivery events, and Inbox 2.0 support. Upgrading to this version enables you to create more engaging interactive push notifications, gain valuable delivery insights, and enhance your in-app messaging with richer content and flexible call-to-action options.

The upgrade steps include integrating the new iOS Extension SDK, updating `PushInterface` method signatures, and migrating iOS Service Extension code.

## Integrate the iOS Extension SDK

Push delivery events and carousel templates require Service and Content Extensions, which are included with the iOS Extension SDK. For installation information, see [Integrate the iOS Extension SDK](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/mc_engagement_integrate_ios_extension/mc_engagement_integrate_ios_extension.md).

## Update PushInterface Method Signatures

Version 9 of the SDK for iOS introduces changes to the `PushInterface` method signatures to support Carousel push notifications and Inbox 2.0 features. These updates involve modifications to the `UNUserNotificationCenterDelegate` implementation and the removal of custom inbox message handling methods.

### Update UNUserNotificationCenterDelegate Implementation

Update your existing `UNUserNotificationCenterDelegate` implementation as shown in this example.

```
// REQUIRED IMPLEMENTATION
// The method will be called on the delegate when the user responded to the notification by opening the application,
// dismissing the notification or choosing a UNNotificationAction.
// The delegate must be set before the application returns from applicationDidFinishLaunching:.
@available(iOS 10.0, *)
func userNotificationCenter(_ center: UNUserNotificationCenter, didReceive response: UNNotificationResponse, withCompletionHandler completionHandler: @escaping () -> Void) {
    // Required: tell the MarketingCloudSDK about the notification. This will collect mobile app analytics
    // and process the notification on behalf of your application.
    SFMCSdk.requestPushSdk { mp in
        mp.setNotificationResponse(response)
    }
    completionHandler()
}
```

### Inbox Message Handling Changes

In version 9.0.0 and later, the SDK for iOS doesn’t support custom data sources and delegates for the inbox table view. These methods have been removed:

```
public func inboxMessagesTableViewDataSourceFor(tableView: UITableView) -> InboxMessagesDataSource?
public func inboxMessagesTableViewDelegateFor(tableView: UITableView, dataSource: InboxMessagesDataSource) -> InboxMessagesDelegate?
```

**note:** To manage inbox messages, use the [built-in SDK methods](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/mc_engagement_inbox_messages/mc_engagement_inbox_messages_ios_public_properties.md) instead of custom data sources and delegates.

## Migrate Service Extension Code

The iOS Extension SDK now provides built-in methods for handling common Service Extension tasks, such as customizing notification content and managing push notification delivery. If your app uses custom code in its Service Extension, use the [provided customization methods](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/mc_engagement_integrate_ios_extension/mc_engagement_integrate_ios_extension_configure_service.md) of the iOS Extension SDK.

For a complete implementation example, see the [iOS LearningApp](https://github.com/salesforce-marketingcloud/MarketingCloudSDK-iOS/blob/spm/examples/LearningApp/MarketingCloudServiceExtension/NotificationService.swift).
