---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e1124dfa987903ad4012b9f1548e61087969ae41513fc49e30c5b2044124796b
title: Manage the App Icon Badge on iOS
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_next/mc_next_push_notifications/mc_next_push_notifications_ios_badging.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_next_push_notifications_ios_badging.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e162c0014550793749563738041c215223131d4f0e7efc6debec7f16fa6d9ddf
products:
  - Marketing Cloud Engagement
---
# Manage the App Icon Badge on iOS

The app icon badge shows a count of unread content in your iOS app. The Mobile App Messaging SDK manages the badge count for you, based on push notifications and Mobile Inbox messages.

## How the SDK Calculates the Badge Count

The badge count is the sum of two counts:

- **Push badge count**: The SDK's push notifications in the iOS Notification Center that count toward the badge
- **Inbox badge count**: The unread Mobile Inbox messages that count toward the badge

```text
Total badge count = Push badge count + Inbox badge count
```

### Push Notifications

Each push notification has a `_cib` flag that controls whether it counts toward the badge.

- A notification with `_cib` set to `true` or `1` counts.
- A notification with `_cib` set to `false` or `0` doesn't count.
- A notification without the `_cib` flag doesn't count.

Marketers set the `_cib` flag with the **Update iOS Badge** setting in the iOS Configurations section of the push notification in Flow.

![The iOS Configurations section of a push notification in Flow, showing the Update iOS Badge setting turned on.](https://developer.salesforce.com/media/push-messaging/mcn-flow-update-ios-badge.png)

### Inbox Messages

Each Mobile Inbox message has a `countInBadge` property that controls whether it counts toward the badge. An unread message counts when `countInBadge` is `true`. If the server doesn't send a value, the SDK sets `countInBadge` to `true`. After your app marks a message as read, the message no longer counts.

Marketers set `countInBadge` with the **Increase Badge Count** setting of the Mobile Inbox message in Flow.

![The settings of a Mobile Inbox message in Flow, showing the Increase Badge Count setting turned on.](https://developer.salesforce.com/media/push-messaging/mcn-flow-increase-badge-count.png)

### Examples

| Scenario                                                                                                              | Push Badge Count | Inbox Badge Count | Total Badge Count    |
| --------------------------------------------------------------------------------------------------------------------- | ---------------- | ----------------- | -------------------- |
| 3 push notifications, all with `_cib` set to `true`. 2 unread inbox messages, both with `countInBadge` set to `true`. | 3                | 2                 | 5                    |
| 5 push notifications, 2 with `_cib` set to `true`. 4 unread inbox messages, 1 with `countInBadge` set to `true`.      | 2                | 1                 | 3                    |
| The user clears all notifications and reads all inbox messages.                                                       | 0                | 0                 | 0 (no badge appears) |

## When the Badge Count Updates

The SDK updates the badge count:

- When the app goes to the background
- When a push notification arrives, if you integrate the Notification Service Extension
- When an Inbox message arrives. Marketing Cloud Next sends a silent push notification that updates the badge without opening the app. The silent push notification doesn't download the message.

## Before You Begin

- [Configure the SDK for iOS](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/mc_next_integrate_ios/mc_next_integrate_ios_configure.md).
- To update the badge while your app is in the background or isn't running, [integrate the iOS Extension SDK](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/mc_next_integrate_ios_extension/mc_next_integrate_ios_extension.md). This step is optional, but we recommend it.
- To update the badge from silent push notifications, turn on the **Remote notifications** background mode in your app. Badge updates don't require your app to pass the notification to the SDK.
- Request the badge permission when you request notification authorization.

  ```swift
  UNUserNotificationCenter.current().requestAuthorization(options: [.alert, .sound, .badge]) { granted, error in
      // Handle the response
  }
  ```

## Configure Badging for Push Notifications

By default, the SDK includes push notifications in the badge count. To manage the badge count for push notifications in your app instead, pass `true` to `setApplicationControlsBadging` when you configure the Push feature module. When `setApplicationControlsBadging` is `true`, the SDK doesn't include push notifications in the badge count.

```swift
let pushConfig = PushFeatureConfigBuilder()
    .setApplicationControlsBadging(true) // Your app manages the push badge. The default is false.
    .build()
```

<details>
<summary>View Objective-C code example</summary>

```objc
SFPushFeatureConfig *pushConfig = [[[[SFPushFeatureConfigBuilder alloc] init]
    setApplicationControlsBadging:YES] // Your app manages the push badge. The default is NO.
    build];
```

</details>

## Configure Badging for Inbox Messages

By default, the SDK includes unread Mobile Inbox messages in the badge count. To manage the badge count for inbox messages in your app instead, pass `false` to `setUnreadMessageBadgeEnabled` when you configure the Inbox feature module. When `setUnreadMessageBadgeEnabled` is `false`, the SDK doesn't include unread inbox messages in the badge count.

```swift
let inboxConfig = InboxFeatureConfigBuilder()
    .setUnreadMessageBadgeEnabled(false) // Your app manages the inbox badge. The default is true.
    .build()
```

<details>
<summary>View Objective-C code example</summary>

```objc
SFInboxFeatureConfig *inboxConfig = [[[[SFInboxFeatureConfigBuilder alloc] init]
    setUnreadMessageBadgeEnabled:NO] // Your app manages the inbox badge. The default is YES.
    build];
```

</details>

## Update the Badge When the App Isn't Running

When you integrate the Notification Service Extension, the extension updates the badge when a push notification arrives, even if your app is in the background or isn't running. The extension:

1. Counts the notifications in the Notification Center that count toward the badge.
2. Reads the stored inbox badge count from the shared App Group container.
3. Sets the combined badge count on the incoming notification.

Without the extension, the badge count updates only when your app goes to the background.

The SDK uses an App Group container to share the badge state between your app and the Notification Service Extension. [Enable App Groups](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/mc_next_integrate_ios_extension/mc_next_integrate_ios_extension_enable_app_groups.md) in both targets, and use the same App Group identifier in each. If the App Group container isn't available, the badge still updates when your app is in the foreground or goes to the background, but the extension doesn't update it.

## Limitations

### Data Protection and Locked Devices

If your App Group container files use the `NSFileProtectionComplete` data protection level, the SDK can't update the badge count while the device is locked. Files with complete protection are encrypted until the user unlocks the device, so the Notification Service Extension can't read the shared badge state. The SDK skips badge updates until the device is unlocked.

To update the badge while the device is locked, use `NSFileProtectionCompleteUntilFirstUserAuthentication` for your App Group container files. With this protection level, the extension can read the files after the user unlocks the device for the first time after it starts, even if the device is locked again later.

### Focus Modes

When Do Not Disturb or another Focus mode is on, iOS can delay push notifications or stop the Notification Service Extension from running. In these cases:

- Push notifications can arrive later in a batch.
- Badge updates can be delayed until the Focus mode ends or the notifications arrive.
- The badge count shows the count from the last successful update.

### Dismissed Notifications

iOS doesn't tell your app when a user swipes away a notification in the Notification Center. The badge count can stay higher than the actual count until your app goes to the background, when the SDK counts the notifications again.

### Other Behaviors

- While push notifications are turned off for the SDK, new push notifications don't change the badge.
- A message with a future start date can increase the badge count before the message appears in the Inbox.

## Troubleshoot Badging

If the badge doesn't update:

- Make sure that the user granted the badge permission.
- To update the badge while your app isn't running, make sure that you integrated the iOS Extension SDK.
- Make sure that your app and the extension use the same App Group.
- Make sure that `setApplicationControlsBadging` isn't `true` for push notifications.
- Make sure that `setUnreadMessageBadgeEnabled` isn't `false` for inbox messages.

If the badge count is wrong:

- Make sure that the `_cib` flag is set correctly in the push payloads. Notifications without the `_cib` flag don't count.
- Check the `countInBadge` value of the inbox messages. Messages with `countInBadge` set to `false` don't count.
- Make sure that the data protection level of your App Group container files allows access to them.

If the badge doesn't clear:

- Make sure that your app marks inbox messages as read.
- Make sure that the app ran at least once to sync the badge state.

## See Also

- [Integrate the iOS Extension SDK](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/mc_next_integrate_ios_extension/mc_next_integrate_ios_extension.md)
- [Push Notifications for iOS](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_next_push_notifications_ios.md)
- [Mobile Inbox](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/mc_next_inbox_messages/mc_next_inbox_messages.md)
- [Implement Mobile Inbox on iOS](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/mc_next_inbox_messages/mc_next_inbox_messages_ios.md)
