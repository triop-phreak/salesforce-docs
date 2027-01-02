---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1d3f207d243abaea3721ef68de2345299f76e675170adfa11e4927a9505b43b9
title: Implement Mobile Inbox on Android
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_next/mc_next_inbox_messages/mc_next_inbox_messages_android.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_next_inbox_messages_android.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 67647037f73765e7941ca0ce53ba5b1884f529c65ea39fe42a5bbe83f067ab20
products:
  - Marketing Cloud Engagement
---
# Implement Mobile Inbox on Android

Add Mobile Inbox to an Android app that uses the Mobile App Messaging SDK. Your app configures the Inbox feature module, gets messages from the SDK, displays them in its own Inbox UI, and reports read, delete, open, and tap activity.

For an overview of how Mobile Inbox works, see [Mobile Inbox](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_next_inbox_messages.md).

## Before You Begin

- Integrate version 1.3.0 or later of the Mobile App Messaging SDK. See [Integrate the Mobile App Messaging SDK with your Android App](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/mc_next_integrate_android/mc_next_integrate_android.md).
- Don't add a separate Inbox dependency or repository. The `mobileappmessagingsdk` dependency includes the Inbox modules, `inboxfeaturemodule` and `inboxmodelsmodule`.
- To send Inbox activity to Marketing Cloud Next, turn on analytics. Set `analyticsEnabled(true)` on `MobileAppMessagingConfig`.

## Configure the Inbox Feature Module

The Inbox feature module isn't part of `MobileAppMessagingConfig`. Configure Mobile App Messaging, and then pass an `InboxFeatureConfig` object as `inboxFeatureModuleConfig`. Call `SFMCSdk.configure` from the `onCreate` method of your `Application` class.

```kotlin
import android.app.Application
import com.salesforce.marketingcloud.inboxfeature.config.InboxFeatureConfig
import com.salesforce.marketingcloud.sfmcsdk.SFMCSdk
import com.salesforce.marketingcloud.sfmcsdk.SFMCSdkModuleConfig

class MyApplication : Application() {
  override fun onCreate() {
    super.onCreate()
    SFMCSdk.configure(this, SFMCSdkModuleConfig.build {
      // Your existing mamModuleConfig
      inboxFeatureModuleConfig = InboxFeatureConfig.builder()
        .setInboxEnabled(true) // default = true
        .setMarkMessageReadOnInboxNotificationOpen(true) // default = true
        .build()
    }) { initStatus ->
      // Handle initialization status
    }
  }
}
```

In Java, use the `SFMCSdkModuleConfig.Builder` class.

```java
import com.salesforce.marketingcloud.inboxfeature.config.InboxFeatureConfig;
import com.salesforce.marketingcloud.sfmcsdk.SFMCSdk;
import com.salesforce.marketingcloud.sfmcsdk.SFMCSdkModuleConfig;

SFMCSdkModuleConfig.Builder builder = new SFMCSdkModuleConfig.Builder();
// builder.setMamModuleConfig(...) with your existing Mobile App Messaging config
builder.setInboxFeatureModuleConfig(InboxFeatureConfig.builder()
    .setInboxEnabled(true)
    .setMarkMessageReadOnInboxNotificationOpen(true)
    .build());
SFMCSdk.configure(getApplicationContext(), builder.build());
```

The SDK runs the Inbox feature module only when you pass `inboxFeatureModuleConfig`. Both settings default to `true`, so `InboxFeatureConfig.builder().build()` is enough to turn on Mobile Inbox.

| Setting                                     | Description                                                                                                                                                                                                                                                          |
| ------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `setInboxEnabled`                           | When `true` (default), Mobile Inbox is on when the app launches, unless your app saved a run-time choice with `enableInbox` or `disableInbox`.                                                                                                                       |
| `setMarkMessageReadOnInboxNotificationOpen` | When `true` (default), the SDK marks the matching message as read when the user taps an Alert + Inbox notification from Marketing Cloud Engagement. This setting applies only to apps that also use MobilePush. Tapping a notification doesn't record an Inbox open. |

To keep Mobile Inbox off when the app launches, pass `false` to `setInboxEnabled`.

```kotlin
// Inside SFMCSdkModuleConfig.build { }
inboxFeatureModuleConfig = InboxFeatureConfig.builder()
  .setInboxEnabled(false)
  .build()
```

## Identify the User

Inbox messages from Marketing Cloud Next belong to the identified user. Set the party identification number when the user signs in.

```kotlin
import com.salesforce.marketingcloud.sfmcsdk.SFMCSdk

SFMCSdk.requestSdk { sdk ->
  sdk.identity.edit {
    partyIdentificationNumber = "USER_PARTY_ID"
  }
}
```

If you don't set an identity, messages belong to an anonymous user. Changing the identity doesn't fetch new messages, so call `refreshInbox` after you change it. When a different user signs in, the SDK hides the previous user's messages but doesn't delete them. The SDK shows those messages again if that user signs back in.

For more information, see [Set the Party Identifier](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/mc_next_register_contacts_devices/mc_next_register_contacts_devices_party_id.md).

## Get the Inbox Message Manager

Get the `InboxMessageManager` from `InboxFeature.requestSdk`.

```kotlin
import com.salesforce.marketingcloud.inboxfeature.InboxFeature

InboxFeature.requestSdk { inboxFeature ->
  val inboxMessageManager = inboxFeature.getInboxMessageManager()
  // Use the inbox message manager
}
```

If the Inbox feature module fails to initialize, the SDK doesn't call the `requestSdk` callback, and `InboxFeature.getInstance()` throws an `IllegalStateException`. Check `InboxFeature.isReady()` before you show your Inbox UI.

## Get Messages

Active messages are within their start and end dates and aren't deleted. The methods that get messages and counts read from storage and are annotated `@WorkerThread`, so call them off the main thread. They return messages newest first.

| Method                     | Returns              | Description                       |
| -------------------------- | -------------------- | --------------------------------- |
| `getMessages()`            | `List<InboxMessage>` | Active messages, read and unread. |
| `getUnreadMessages()`      | `List<InboxMessage>` | Active messages that aren't read. |
| `getReadMessages()`        | `List<InboxMessage>` | Active messages that are read.    |
| `getDeletedMessages()`     | `List<InboxMessage>` | Messages that are deleted.        |
| `getMessageCount()`        | `Int`                | The number of active messages.    |
| `getUnreadMessageCount()`  | `Int`                | The number of unread messages.    |
| `getReadMessageCount()`    | `Int`                | The number of read messages.      |
| `getDeletedMessageCount()` | `Int`                | The number of deleted messages.   |

Build your Inbox UI from `getMessages()`. If your app also uses Marketing Cloud Engagement, the Inbox contains messages from both. To tell them apart, check the message's `source` property.

```kotlin
import androidx.lifecycle.viewModelScope
import com.salesforce.marketingcloud.inboxfeature.InboxFeature
import com.salesforce.marketingcloud.sfmcsdk.components.events.Event
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext

InboxFeature.requestSdk { inboxFeature ->
  val inboxMessageManager = inboxFeature.getInboxMessageManager()
  viewModelScope.launch {
    val messages = withContext(Dispatchers.IO) {
      inboxMessageManager.getMessages()
    }
    val nextMessages = messages.filter { it.source == Event.Producer.MAM_MODULE }
    // Display nextMessages
  }
}
```

Inbox messages don't support paging. Each fetch returns the messages that are available for the user.

## Mark Messages as Read or Deleted

These methods return immediately and complete in the background. They don't return a result.

| Method                                                   | Description                                                                        |
| -------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| `setMessageRead(message)` or `setMessageRead(messageId)` | Marks a message as read. A deleted message stays deleted and isn't marked as read. |
| `deleteMessage(message)` or `deleteMessage(messageId)`   | Deletes a message. Deleting a message is permanent.                                |
| `markAllMessagesRead()`                                  | Marks all messages as read. Skips deleted messages.                                |
| `markAllMessagesDeleted()`                               | Deletes all messages.                                                              |

The SDK stores read and deleted status on the device and reports read and delete actions to Marketing Cloud Next through Inbox analytics. When the SDK fetches messages, it reads the status from the server, so a message with an `audienceType` of `USER` that was read on another device shows as read.

## Refresh Messages

The SDK refreshes the Inbox automatically when your app comes into the foreground. To refresh on demand, such as from a pull-to-refresh gesture, call `refreshInbox`.

The SDK throttles refreshes that your app requests. In these cases, a refresh completes with `successful = false`, and the SDK doesn't retry it:

- Your app requests a refresh too soon after the previous one.
- A refresh is already running.
- The server returns a `429` or `5xx` response.
- Mobile Inbox is turned off.

The SDK calls the listener on the main thread, at most once for each server per `refreshInbox` call. The `source` parameter identifies the server: `Event.Producer.MAM_MODULE` for Marketing Cloud Next, and `Event.Producer.MCE_MODULE` if your app also uses Marketing Cloud Engagement. If the SDK refuses the refresh itself, such as when Mobile Inbox is turned off, `source` is `Event.Producer.INBOX_FEATURE_MODULE`. The SDK delivers refusals on the main thread after `refreshInbox` returns.

```kotlin
import com.salesforce.marketingcloud.inboxfeature.InboxFeature
import com.salesforce.marketingcloud.inboxfeature.InboxMessageManager
import com.salesforce.marketingcloud.sfmcsdk.components.events.Event

private val refreshListener = InboxMessageManager.InboxRefreshListener { successful, source ->
  when (source) {
    Event.Producer.MAM_MODULE -> {
      // Marketing Cloud Next refresh finished
    }
    Event.Producer.INBOX_FEATURE_MODULE -> {
      // The SDK didn't start the refresh, for example because Mobile Inbox is turned off
    }
    else -> Unit
  }
  if (successful) {
    // Reload messages
  }
}

fun refresh() {
  InboxFeature.requestSdk { inboxFeature ->
    val inboxMessageManager = inboxFeature.getInboxMessageManager()
    inboxMessageManager.refreshInbox(refreshListener)
  }
}
```

To get notified about successful downloads, register an `InboxResponseListener` with `registerInboxResponseListener`. The SDK calls the listener on the main thread after each successful fetch, including fetches that the SDK starts when the app comes into the foreground. The `messages` parameter contains only the messages from that `source`, so call `getMessages()` to get the complete list. The SDK doesn't report failures to this listener.

```kotlin
private val responseListener = InboxMessageManager.InboxResponseListener { messages, source ->
  // Main thread, after the SDK stores the messages from source
}

fun startListening() {
  InboxFeature.requestSdk { inboxFeature ->
    val inboxMessageManager = inboxFeature.getInboxMessageManager()
    inboxMessageManager.registerInboxResponseListener(responseListener)
  }
}

// In a ViewModel, call this from onCleared. In an Activity, call it from onDestroy.
fun stopListening() {
  InboxFeature.requestSdk { inboxFeature ->
    val inboxMessageManager = inboxFeature.getInboxMessageManager()
    inboxMessageManager.unregisterInboxResponseListener(responseListener)
    inboxMessageManager.unregisterInboxRefreshListener(refreshListener)
  }
}
```

A fetch can take a long time, such as while the device is offline. The SDK keeps a reference to the refresh listener until the next refresh starts or Mobile Inbox is turned off. To avoid leaks, call `unregisterInboxRefreshListener` when the listener's owner is destroyed.

A push notification from Marketing Cloud Next doesn't add its message to the Inbox right away. The message appears after the next refresh. When an Inbox push notification arrives while the app is in the foreground, call `refreshInbox` so that the list matches the server.

## Display Message Content

Each message is a `com.salesforce.marketingcloud.inboxmodels.InboxMessage` object. Optional properties are `null` when the server doesn't send them. In Java, these properties are fields. For example, use `message.subject.text` instead of `getSubject()`, and check for `null` first.

| Property                                    | Type                   | Description                                                                                                                                                                                                                                                             |
| ------------------------------------------- | ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `id`                                        | `String`               | The unique message identifier.                                                                                                                                                                                                                                          |
| `messageType`                               | `InboxMessageType`     | `ADV` for a Mobile Inbox message, or `PCTI` for a Copy Push Notification to Inbox message. Messages from Marketing Cloud Engagement can also be `LEGACY`.                                                                                                               |
| `source`                                    | `Event.Producer`       | `MAM_MODULE` for Marketing Cloud Next messages, or `MCE_MODULE` for Marketing Cloud Engagement messages.                                                                                                                                                                |
| `audienceType`                              | `String`               | `DEVICE` (default) or `USER`.                                                                                                                                                                                                                                           |
| `subject`, `subtitle`, `inboxMessage`       | `InboxStyledText?`     | The message title, subtitle, and body. Read the `text` property.                                                                                                                                                                                                        |
| `action`                                    | `InboxAction`          | The message action. Never `null`. See [Handle Actions and Buttons](#handle-actions-and-buttons).                                                                                                                                                                        |
| `buttons`                                   | `List<InboxButton>?`   | The message buttons. Each button has an `id`, `index`, `text`, and `action`. `null` when the message has no buttons. Sort buttons by `index`.                                                                                                                           |
| `customKeys`                                | `Map<String, String>?` | Custom key-value pairs.                                                                                                                                                                                                                                                 |
| `custom`                                    | `String?`              | Not populated for Marketing Cloud Next messages.                                                                                                                                                                                                                        |
| `sound`                                     | `String?`              | The sound name sent with the message.                                                                                                                                                                                                                                   |
| `media`                                     | `InboxMedia?`          | The message media, with `url`, `altText`, `mediaType`, and `mimeType` properties. `mediaType` is `IMAGE`, `VIDEO`, `AUDIO`, or `OTHER`. Use `mimeType` for the exact format. For example, an animated GIF has a `mediaType` of `IMAGE` and a `mimeType` of `image/gif`. |
| `notificationMessage`                       | `NotificationMessage?` | The push notification content for a Copy Push Notification to Inbox message that has message text. `null` for Mobile Inbox messages. Its text values are copies of `subject`, `subtitle`, and `inboxMessage`.                                                           |
| `read`, `deleted`                           | `Boolean`              | The read and deleted status. Setting these values changes only the local object. To change the status, call `setMessageRead` or `deleteMessage`.                                                                                                                        |
| `startDateUtc`, `endDateUtc`, `sendDateUtc` | `Date?`                | The message dates. Messages outside their start and end dates aren't included in active lists.                                                                                                                                                                          |

Display the `subject`, `subtitle`, and `inboxMessage` text. If a property is empty, fall back to the push notification content in `notificationMessage`, whose text properties are plain strings.

```kotlin
val title = message.subject?.text ?: message.notificationMessage?.title
val subtitle = message.subtitle?.text ?: message.notificationMessage?.subtitle
val body = message.inboxMessage?.text ?: message.notificationMessage?.alert
val imageUrl = message.media?.url
val buttons = message.buttons.orEmpty().sortedBy { it.index }
```

To check whether a message was also sent as a push notification, check `messageType == InboxMessage.InboxMessageType.PCTI`. Don't check whether `notificationMessage` is `null`.

The `custom` property, text alignment and font, and media aspect ratio aren't populated for Marketing Cloud Next messages.

## Handle Actions and Buttons

The message action is `message.action`. Each button in `message.buttons` has its own `action`. The action's `type` property is a `String`, not an enum. For Marketing Cloud Next messages, `type` can be any value defined on `InboxMessage.InboxAction.Type`. The SDK passes through unknown values, so include an `else` branch when you handle the type.

| Constant                        | Value          | `action.value`                                                                                 |
| ------------------------------- | -------------- | ---------------------------------------------------------------------------------------------- |
| `InboxAction.Type.NONE`         | `NONE`         | No action. Also used when there's no URL.                                                      |
| `InboxAction.Type.WEB_URL`      | `WEB_URL`      | A web URL.                                                                                     |
| `InboxAction.Type.APP_URL`      | `APP_URL`      | A deep link in your app.                                                                       |
| `InboxAction.Type.LANDING_PAGE` | `LANDING_PAGE` | A landing page URL.                                                                            |
| `InboxAction.Type.CLIPBOARD`    | `CLIPBOARD`    | Text to copy to the clipboard.                                                                 |
| `InboxAction.Type.OTHER`        | `OTHER`        | An action that the server couldn't classify. For Marketing Cloud Engagement messages, the URL. |

Messages from Marketing Cloud Engagement use only `NONE` (no URL) or `OTHER` (`action.value` is the URL).

This example opens URLs and deep links, and copies clipboard text. Replace `openUrl`, `openDeepLink`, and `copyToClipboard` with your app's implementations.

```kotlin
import com.salesforce.marketingcloud.inboxmodels.InboxMessage

fun perform(action: InboxMessage.InboxAction) {
  val value = action.value ?: return
  when (action.type) {
    InboxMessage.InboxAction.Type.WEB_URL,
    InboxMessage.InboxAction.Type.LANDING_PAGE -> openUrl(value)
    InboxMessage.InboxAction.Type.APP_URL -> openDeepLink(value)
    InboxMessage.InboxAction.Type.CLIPBOARD -> copyToClipboard(value)
    InboxMessage.InboxAction.Type.NONE -> Unit
    else -> Unit // OTHER and future types
  }
}
```

## Track Opens and Taps

The SDK reports read and delete actions automatically when you call `setMessageRead`, `deleteMessage`, `markAllMessagesRead`, or `markAllMessagesDeleted`. To record other activity, call these methods:

- `trackMessageOpenEvent` records that the user opened a message. It doesn't mark the message as read. To mark the message as read, also call `setMessageRead`.
- `trackMessageInteractionEvent` records a tap on the message action or on a button. Use this method only for Marketing Cloud Next messages. For `InboxInteractionType.CTA`, the SDK uses the message ID and ignores any ID that you pass. For `InboxInteractionType.BUTTON`, pass the `id` of a button in `message.buttons`. The SDK ignores interactions with an unknown button ID.

The SDK sends Inbox analytics only when `analyticsEnabled(true)` is set on `MobileAppMessagingConfig`. While Mobile Inbox is turned off, the SDK ignores tracking calls.

```kotlin
import com.salesforce.marketingcloud.inboxfeature.InboxFeature
import com.salesforce.marketingcloud.inboxmodels.InboxInteractionType
import com.salesforce.marketingcloud.inboxmodels.InboxMessage
import com.salesforce.marketingcloud.inboxmodels.InboxMessageInteraction

fun onMessageOpened(message: InboxMessage) {
  InboxFeature.requestSdk { inboxFeature ->
    val inboxMessageManager = inboxFeature.getInboxMessageManager()
    if (!message.read) inboxMessageManager.setMessageRead(message)
    inboxMessageManager.trackMessageOpenEvent(message)
  }
}

fun onCtaClicked(message: InboxMessage) {
  InboxFeature.requestSdk { inboxFeature ->
    val inboxMessageManager = inboxFeature.getInboxMessageManager()
    inboxMessageManager.trackMessageInteractionEvent(
      message, InboxMessageInteraction(InboxInteractionType.CTA, null)
    )
  }
  perform(message.action)
}

fun onButtonClicked(message: InboxMessage, button: InboxMessage.InboxButton) {
  InboxFeature.requestSdk { inboxFeature ->
    val inboxMessageManager = inboxFeature.getInboxMessageManager()
    inboxMessageManager.trackMessageInteractionEvent(
      message, InboxMessageInteraction(InboxInteractionType.BUTTON, button.id)
    )
  }
  perform(button.action)
}
```

## Turn Mobile Inbox On or Off at Run Time

To override the `setInboxEnabled` configuration value, call `enableInbox` or `disableInbox`. The SDK saves the run-time choice and applies it on later app launches. To check the current state, call `isInboxEnabled`.

```kotlin
import com.salesforce.marketingcloud.inboxfeature.InboxFeature

InboxFeature.requestSdk { inboxFeature ->
  inboxFeature.disableInbox() // or enableInbox()
  val enabled = inboxFeature.isInboxEnabled()
}
```

These methods are also available on `InboxMessageManager`.

When you turn off Mobile Inbox:

- The SDK completes any pending refresh with `successful = false`.
- Methods that get messages return an empty list, and count methods return `0`.
- The SDK ignores read, delete, and tracking calls, and `refreshInbox` completes with `successful = false`.
- Registered listeners stay registered.
- The SDK keeps the messages that it already downloaded and shows them again when you turn Mobile Inbox back on.

## Reference Documentation

- [InboxMessageManager](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/12.0/inboxfeaturemodule/com.salesforce.marketingcloud.inboxfeature/-inbox-message-manager/index.html)
- [InboxFeatureConfig.Builder](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/12.0/inboxfeaturemodule/com.salesforce.marketingcloud.inboxfeature.config/-inbox-feature-config/-builder/index.html)
- [InboxMessage](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/12.0/inboxmodelsmodule/com.salesforce.marketingcloud.inboxmodels/-inbox-message/index.html)

## See Also

- [Mobile Inbox](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_next_inbox_messages.md)
- [Push Notifications for Android](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/mc_next_push_notifications/mc_next_push_notifications_android.md)
- [Enable and Use Analytics on Android](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/mc_next_analytics/mc_next_analytics_android.md)
- [Implement Mobile Inbox on iOS](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_next_inbox_messages_ios.md)
