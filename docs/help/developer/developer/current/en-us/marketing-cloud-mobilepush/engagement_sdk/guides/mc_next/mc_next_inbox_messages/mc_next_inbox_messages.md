---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 56331479e66d19e9454b373fa7fc689e5ffef61b5615318780409740c4f30cb7
title: Mobile Inbox
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_next/mc_next_inbox_messages/mc_next_inbox_messages.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_next_inbox_messages.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ec47e1f433d6af4f9433c1dfe2eff61bd9073affa3db9ace44526f20c27492ea
products:
  - Marketing Cloud Engagement
---
# Mobile Inbox

Use Mobile Inbox to deliver persistent messages to your app users. Unlike push notifications, which disappear after users dismiss them, Inbox messages stay in your app's message center until they expire. Users can read them at any time.

Inbox messages reach all users of your app, including users who haven't opted in to push notifications.

**note:** Mobile Inbox isn't generally available. To turn on Mobile Inbox for your Marketing Cloud Next org, contact your account executive.

This page explains how Mobile Inbox works in the SDK. For implementation steps and code samples, see the Android and iOS pages listed in [Next Steps](#next-steps).

## SDK Requirements

Mobile Inbox requires these SDK versions:

- **Android**: Mobile App Messaging SDK version 1.3.0 or later
- **iOS**: Mobile App Messaging SDK version 3.0.0 or later

Both versions include version 1.0.0 of the Inbox feature module. For the minimum supported Android API level and iOS version, see the [Marketing Cloud Next changelog](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/mc_next_changelog.md).

If your app also uses MobilePush in Marketing Cloud Engagement, use version 12.0.0 or later of the MobilePush SDK.

## How Inbox Messages Work

The SDK downloads Inbox messages from Marketing Cloud Next and stores them on the device, so users can read them offline. The SDK checks for new messages when:

- The app launches.
- The app comes into the foreground.
- Your app requests a refresh.

To protect the server, the SDK throttles refresh requests. If the SDK doesn't run a refresh that your app requests, it notifies your app, and the messages already on the device remain available.

The SDK doesn't provide an Inbox screen. Your app builds its own Inbox UI and uses the SDK to get the messages to display. When a user reads or deletes a message, your app tells the SDK, and the SDK syncs the change with Marketing Cloud Next. Your app can't mark a read message as unread.

### Start and End Dates

Each Inbox message has a start date and an end date.

- **Before the start date**: The SDK can download the message, but it doesn't return the message to your app.
- **After the end date**: The SDK no longer returns the message and removes it from the device. The SDK removes expired messages while your app runs, so an expired message can remain in local storage until the next time the app opens.

### Read Status Across Devices

When your app sets a party identifier for a known user, Mobile Inbox messages are shared across all of the user's devices. When the user reads or deletes a message on one device, the change applies on all of their devices. If the user reinstalls your app or uses it on a new device, the SDK restores their messages.

The SDK returns only the messages for the current party identifier. If several users use your app on the same device, each user sees only their own messages. When your app sets a different party identifier or clears it, the SDK keeps the previous user's messages on the device until they expire, but doesn't return them. This behavior requires no extra steps in your app.

For anonymous users, each device receives its own copy of the message. Copy Push Notification to Inbox messages are always stored per device, so their read status doesn't sync across devices.

For information about party identifiers, see [Set the Party Identifier](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/mc_next_register_contacts_devices/mc_next_register_contacts_devices_party_id.md).

## Types of Inbox Messages

Marketers can send Inbox messages in two ways.

| Type                            | Description                                                                                                                                                                                                                                                                                     |
| ------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Mobile Inbox message            | A message that's delivered only to the app's Inbox.                                                                                                                                                                                                                                             |
| Copy Push Notification to Inbox | A standard push notification that's also saved to the Inbox. Users who miss or dismiss the notification can still read the message in the Inbox. The Inbox copy is delivered even to devices that have opted out of push notifications. Carousel push notifications aren't copied to the Inbox. |

**note:** A push notification can't open a specific Inbox message. To direct users from a push notification to the Inbox, marketers can set the notification to open a deep link to your app's Inbox screen. To support this option, make sure that your app has a deep link that opens its Inbox screen.

## Message Content

An Inbox message can contain these elements. Your app renders the message and handles its URLs, deep links, and custom keys. The SDK doesn't open URLs or act on custom keys automatically.

| Element     | Description                                                                                                                                                         |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Subject     | The message title. Required.                                                                                                                                        |
| Subtitle    | A secondary title. Optional.                                                                                                                                        |
| Message     | The body text. Optional.                                                                                                                                            |
| Media       | One image, animated GIF, video, or audio file.                                                                                                                      |
| Action      | What happens when the user taps the message: no action, open a web URL, or open a deep link in your app. Marketers enter separate deep links for Android and iOS.   |
| Buttons     | Up to three buttons. Each button opens a web URL or a deep link in your app.                                                                                        |
| Custom keys | Up to 200 key-value pairs that your app can use for personalization or tracking. Keys can contain up to 64 characters, and values can contain up to 512 characters. |

For the message properties, see the `InboxMessage` reference for [Android](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/12.0/inboxmodelsmodule/com.salesforce.marketingcloud.inboxmodels/-inbox-message/index.html) and [iOS](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-iOS/appledocs/SFMCSdk/12.0/Inbox%20Message%20Details.html).

## Turn Mobile Inbox On or Off

Mobile Inbox is on by default. Your app can turn it off or back on at run time without reinitializing the SDK.

- **Android**: To start the Inbox feature module in a turned-off state, pass `false` to `setInboxEnabled` in `InboxFeatureConfig`. To turn Mobile Inbox on or off at run time, call `enableInbox` or `disableInbox` on `InboxFeature`. The run-time setting persists across app restarts and overrides the configuration setting.
- **iOS**: To turn Mobile Inbox on or off at run time, call `setInboxEnabled` on `InboxFeature`. iOS doesn't have a configuration setting for turning off Mobile Inbox.

While Mobile Inbox is turned off, the SDK keeps the messages stored on the device but doesn't return them. Methods that get messages return empty results, count methods return `0`, and the SDK ignores calls to mark, delete, refresh, or track messages.

## Track Inbox Activity

The SDK records when a message is downloaded to the device. Your app's calls to the SDK record the other activity:

- **Reads and deletes**: The SDK records a read or delete when your app marks a message as read or deleted.
- **Opens**: The SDK records an open when your app calls `trackMessageOpenEvent`. Tracking an open doesn't mark the message as read, and marking a message as read doesn't record an open.
- **Taps**: The SDK records a tap when your app calls `trackMessageInteractionEvent` with an `InboxMessageInteraction` object. The object specifies whether the user tapped the message action or a button, and which button. The SDK records each tap separately, including repeated taps.

The SDK sends this activity to Marketing Cloud Next when the app goes to the background.

## Badge Count on iOS

On iOS, the SDK sets your app's badge count. The badge count is the sum of:

- The unread Inbox messages that count toward the badge. Marketers choose which messages count. A Mobile Inbox message counts only if the marketer turns on the badge for it. Inbox messages from MobilePush count by default.
- The SDK's push notifications in Notification Center.

If your app manages its own badge, turn off the SDK's badge count for Inbox messages, push notifications, or both. To learn when the badge updates, which settings control it, and what its limitations are, see [Manage the App Icon Badge on iOS](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/mc_next_push_notifications/mc_next_push_notifications_ios_badging.md).

## Upgrade from MobilePush Inbox

If your app uses Inbox messages in MobilePush, read this section before you add Mobile Inbox.

### Use Mobile Inbox with MobilePush

Your app can use the MobilePush module and the Marketing Cloud Next module at the same time. The SDK's Inbox feature module stores Inbox messages from both. When you upgrade the SDK, the SDK moves your existing MobilePush Inbox messages into the Inbox feature module. Read messages stay read, and unread messages stay unread.

Version 12.0.0 of the MobilePush SDK moves the Inbox API from the MobilePush module to the Inbox feature module. If your app uses the MobilePush Inbox API, update your code to use the Inbox feature module. For more information, see [Upgrade to SDK Version 12](https://developer.salesforce.com/docs/marketing/mc_engagement/mc_engagement_upgrade/mc_engagement_upgrade_v12.md) and the [Marketing Cloud Engagement changelog](https://developer.salesforce.com/docs/marketing/mc_engagement/mc_engagement_changelog.md).

### Differences from Inbox Messages in MobilePush

Mobile Inbox works differently from Inbox messages in MobilePush in Marketing Cloud Engagement:

- Alert + Inbox messages aren't available. Use Copy Push Notification to Inbox or send a push notification that opens your app's Inbox screen.
- A push notification can't open a specific Inbox message.
- For known users, read status syncs across all of the user's devices. In MobilePush, Inbox messages are specific to each device.
- The SDK restores a known user's messages when the user reinstalls your app or uses it on a new device.
- Your app can track taps on messages and buttons.
- On iOS, the badge count includes unread Inbox messages and push notifications. Marketers choose which Mobile Inbox messages count toward the badge.

## Reference Documentation

- **Android**: [Inbox Feature Module](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/12.0/inboxfeaturemodule/index.html) and [Inbox Models Module](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/12.0/inboxmodelsmodule/index.html)
- **iOS**: [InboxFeatureSDK](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-iOS/appledocs/InboxFeatureSdk/1.0/index.html) and [Inbox Message Details](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-iOS/appledocs/SFMCSdk/12.0/Inbox%20Message%20Details.html)

## Next Steps

- [Implement Mobile Inbox on Android](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_next_inbox_messages_android.md)
- [Implement Mobile Inbox on iOS](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_next_inbox_messages_ios.md)
