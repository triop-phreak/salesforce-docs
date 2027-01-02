---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8f0153cd1b79848a3ff3bbd85aa2a4cbef9149c946003a0f5e7a4677a570ba77
title: Inbox
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/flutter-hybrid/flutter-inbox.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/flutter-inbox.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2762285ae1dc3f92e678ee2f18d6af46c5cfe3399067714aaf37c447065c09a6
products:
  - Marketing Cloud Engagement
---
# Inbox

This section provides API reference details for the Inbox module in the Flutter unified plugin (`sfmc_inbox`). Get an `InboxApi` instance by calling `InboxModule.requestSdk()`, and then call the methods on this page on that instance.

`InboxModule.requestSdk()` throws a `PlatformException` with one of these codes.

- `E_INBOX_UNAVAILABLE`: The inbox feature isn't configured, or the plugin is detached.
- `E_INBOX_INIT_FAILED`: The inbox feature failed to initialize.
- `E_INBOX_ERROR`: Any other native error occurred.

On iOS, the future doesn't complete until `SFMCSdk.initializeSdk` finishes.

## refreshInbox

Refreshes inbox messages from the server. The future doesn't return messages. Updated messages arrive on `InboxModule.events`, which emits only when a refresh succeeds. You can also call `getAllMessages()`.

The future completes with the first source's outcome and doesn't wait for every source, for example MCE and MAM, to finish. Each source's outcome is also emitted on `InboxModule.refreshEvents` as an `InboxRefreshEvent`.

Calls aren't combined. If you call `refreshInbox()` while an earlier refresh is still pending, the future completes with `false` and the source `"INBOX"`. The future also completes with `false` when the inbox feature is disabled or no message source is available.

No timeout is applied, so the future completes only when the native SDK reports an outcome.

### Syntax

```dart
inbox.refreshInbox();
```

### Returns

- `Future<bool>` - A future that completes with the first source's success flag.

### Example

```dart
import 'package:sfmc_inbox/sfmc_inbox.dart';

final inbox = await InboxModule.requestSdk();
final refreshed = await inbox.refreshInbox();
```

### See Also

- [Android SDK Reference](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/12.0/inboxfeaturemodule/com.salesforce.marketingcloud.inboxfeature/-inbox-message-manager/refresh-inbox.html)
- [iOS SDK Reference](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/%3Chttps://salesforce-marketingcloud.github.io/MarketingCloudSDK-iOS/appledocs/InboxFeatureSdk/1.0/Classes/InboxFeature.html#/c:@CM@InboxFeatureSDK@objc(cs)SFInboxFeature(im)refreshMessages:>)

## getAllMessages

Returns all inbox messages.

### Syntax

```dart
inbox.getAllMessages();
```

### Returns

- `Future<List<InboxMessage>>` - A future that completes with the list of inbox messages.

### Example

```dart
import 'package:sfmc_inbox/sfmc_inbox.dart';

final inbox = await InboxModule.requestSdk();
final messages = await inbox.getAllMessages();
for (final msg in messages) {
  print(msg.subject);
}
```

### See Also

- [Android SDK Reference](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/12.0/inboxfeaturemodule/com.salesforce.marketingcloud.inboxfeature/-inbox-message-manager/get-messages.html)
- [iOS SDK Reference](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/%3Chttps://salesforce-marketingcloud.github.io/MarketingCloudSDK-iOS/appledocs/InboxFeatureSdk/1.0/Classes/InboxFeature.html#/c:@CM@InboxFeatureSDK@objc(cs)SFInboxFeature(im)getAllMessages>)

## getUnreadMessages

Returns all unread inbox messages.

### Syntax

```dart
inbox.getUnreadMessages();
```

### Returns

- `Future<List<InboxMessage>>` - A future that completes with the list of unread inbox messages.

### Example

```dart
import 'package:sfmc_inbox/sfmc_inbox.dart';

final inbox = await InboxModule.requestSdk();
final unread = await inbox.getUnreadMessages();
```

### See Also

- [Android SDK Reference](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/12.0/inboxfeaturemodule/com.salesforce.marketingcloud.inboxfeature/-inbox-message-manager/get-unread-messages.html)
- [iOS SDK Reference](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/%3Chttps://salesforce-marketingcloud.github.io/MarketingCloudSDK-iOS/appledocs/InboxFeatureSdk/1.0/Classes/InboxFeature.html#/c:@CM@InboxFeatureSDK@objc(cs)SFInboxFeature(im)getUnreadMessages>)

## getReadMessages

Returns all read inbox messages.

### Syntax

```dart
inbox.getReadMessages();
```

### Returns

- `Future<List<InboxMessage>>` - A future that completes with the list of read inbox messages.

### Example

```dart
import 'package:sfmc_inbox/sfmc_inbox.dart';

final inbox = await InboxModule.requestSdk();
final read = await inbox.getReadMessages();
```

### See Also

- [Android SDK Reference](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/12.0/inboxfeaturemodule/com.salesforce.marketingcloud.inboxfeature/-inbox-message-manager/get-read-messages.html)
- [iOS SDK Reference](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/%3Chttps://salesforce-marketingcloud.github.io/MarketingCloudSDK-iOS/appledocs/InboxFeatureSdk/1.0/Classes/InboxFeature.html#/c:@CM@InboxFeatureSDK@objc(cs)SFInboxFeature(im)getReadMessages>)

## getDeletedMessages

Returns all deleted inbox messages.

### Syntax

```dart
inbox.getDeletedMessages();
```

### Returns

- `Future<List<InboxMessage>>` - A future that completes with the list of deleted inbox messages.

### Example

```dart
import 'package:sfmc_inbox/sfmc_inbox.dart';

final inbox = await InboxModule.requestSdk();
final deleted = await inbox.getDeletedMessages();
```

### See Also

- [Android SDK Reference](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/12.0/inboxfeaturemodule/com.salesforce.marketingcloud.inboxfeature/-inbox-message-manager/get-deleted-messages.html)
- [iOS SDK Reference](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/%3Chttps://salesforce-marketingcloud.github.io/MarketingCloudSDK-iOS/appledocs/InboxFeatureSdk/1.0/Classes/InboxFeature.html#/c:@CM@InboxFeatureSDK@objc(cs)SFInboxFeature(im)getDeletedMessages>)

## getMessageCount

Returns the total count of all inbox messages.

### Syntax

```dart
inbox.getMessageCount();
```

### Returns

- `Future<int>` - A future that completes with the total number of inbox messages.

### Example

```dart
import 'package:sfmc_inbox/sfmc_inbox.dart';

final inbox = await InboxModule.requestSdk();
final count = await inbox.getMessageCount();
```

### See Also

- [Android SDK Reference](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/12.0/inboxfeaturemodule/com.salesforce.marketingcloud.inboxfeature/-inbox-message-manager/get-message-count.html)
- [iOS SDK Reference](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/%3Chttps://salesforce-marketingcloud.github.io/MarketingCloudSDK-iOS/appledocs/InboxFeatureSdk/1.0/Classes/InboxFeature.html#/c:@CM@InboxFeatureSDK@objc(cs)SFInboxFeature(im)getAllMessagesCount>)

## getUnreadMessageCount

Returns the count of unread inbox messages.

### Syntax

```dart
inbox.getUnreadMessageCount();
```

### Returns

- `Future<int>` - A future that completes with the number of unread inbox messages.

### Example

```dart
import 'package:sfmc_inbox/sfmc_inbox.dart';

final inbox = await InboxModule.requestSdk();
final unreadCount = await inbox.getUnreadMessageCount();
```

### See Also

- [Android SDK Reference](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/12.0/inboxfeaturemodule/com.salesforce.marketingcloud.inboxfeature/-inbox-message-manager/get-unread-message-count.html)
- [iOS SDK Reference](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/%3Chttps://salesforce-marketingcloud.github.io/MarketingCloudSDK-iOS/appledocs/InboxFeatureSdk/1.0/Classes/InboxFeature.html#/c:@CM@InboxFeatureSDK@objc(cs)SFInboxFeature(im)getUnreadMessagesCount>)

## getReadMessageCount

Returns the count of read inbox messages.

### Syntax

```dart
inbox.getReadMessageCount();
```

### Returns

- `Future<int>` - A future that completes with the number of read inbox messages.

### Example

```dart
import 'package:sfmc_inbox/sfmc_inbox.dart';

final inbox = await InboxModule.requestSdk();
final readCount = await inbox.getReadMessageCount();
```

### See Also

- [Android SDK Reference](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/12.0/inboxfeaturemodule/com.salesforce.marketingcloud.inboxfeature/-inbox-message-manager/get-read-message-count.html)
- [iOS SDK Reference](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/%3Chttps://salesforce-marketingcloud.github.io/MarketingCloudSDK-iOS/appledocs/InboxFeatureSdk/1.0/Classes/InboxFeature.html#/c:@CM@InboxFeatureSDK@objc(cs)SFInboxFeature(im)getReadMessagesCount>)

## getDeletedMessageCount

Returns the count of deleted inbox messages.

### Syntax

```dart
inbox.getDeletedMessageCount();
```

### Returns

- `Future<int>` - A future that completes with the number of deleted inbox messages.

### Example

```dart
import 'package:sfmc_inbox/sfmc_inbox.dart';

final inbox = await InboxModule.requestSdk();
final deletedCount = await inbox.getDeletedMessageCount();
```

### See Also

- [Android SDK Reference](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/12.0/inboxfeaturemodule/com.salesforce.marketingcloud.inboxfeature/-inbox-message-manager/get-deleted-message-count.html)
- [iOS SDK Reference](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/%3Chttps://salesforce-marketingcloud.github.io/MarketingCloudSDK-iOS/appledocs/InboxFeatureSdk/1.0/Classes/InboxFeature.html#/c:@CM@InboxFeatureSDK@objc(cs)SFInboxFeature(im)getDeletedMessagesCount>)

## markMessageRead

Marks a message as read by its ID.

### Syntax

```dart
inbox.markMessageRead(messageId);
```

### Parameters

| Parameter   | Type     | Description                                           |
| ----------- | -------- | ----------------------------------------------------- |
| `messageId` | `String` | The unique identifier of the message to mark as read. |

### Returns

- `Future<void>`

### Example

```dart
import 'package:sfmc_inbox/sfmc_inbox.dart';

final inbox = await InboxModule.requestSdk();
await inbox.markMessageRead('message-id-123');
```

### See Also

- [Android SDK Reference](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/12.0/inboxfeaturemodule/com.salesforce.marketingcloud.inboxfeature/-inbox-message-manager/set-message-read.html)
- [iOS SDK Reference](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/%3Chttps://salesforce-marketingcloud.github.io/MarketingCloudSDK-iOS/appledocs/InboxFeatureSdk/1.0/Classes/InboxFeature.html#/c:@CM@InboxFeatureSDK@objc(cs)SFInboxFeature(im)markMessageReadWithId:>)

## markMessageReadWithMessage

Marks a message as read using the message object.

### Syntax

```dart
inbox.markMessageReadWithMessage(message);
```

### Parameters

| Parameter | Type           | Description                                                                            |
| --------- | -------------- | -------------------------------------------------------------------------------------- |
| `message` | `InboxMessage` | The inbox message to mark as read. Pass the message object that the inbox APIs return. |

### Returns

- `Future<void>`

### Example

```dart
import 'package:sfmc_inbox/sfmc_inbox.dart';

final inbox = await InboxModule.requestSdk();
final unread = await inbox.getUnreadMessages();
if (unread.isNotEmpty) {
  await inbox.markMessageReadWithMessage(unread.first);
}
```

### See Also

- [Android SDK Reference](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/12.0/inboxfeaturemodule/com.salesforce.marketingcloud.inboxfeature/-inbox-message-manager/set-message-read.html)
- [iOS SDK Reference](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/%3Chttps://salesforce-marketingcloud.github.io/MarketingCloudSDK-iOS/appledocs/InboxFeatureSdk/1.0/Classes/InboxFeature.html#/c:@CM@InboxFeatureSDK@objc(cs)SFInboxFeature(im)markMessageReadWithMessage:>)

## markMessageDeleted

Marks a message as deleted by its ID.

### Syntax

```dart
inbox.markMessageDeleted(messageId);
```

### Parameters

| Parameter   | Type     | Description                                              |
| ----------- | -------- | -------------------------------------------------------- |
| `messageId` | `String` | The unique identifier of the message to mark as deleted. |

### Returns

- `Future<void>`

### Example

```dart
import 'package:sfmc_inbox/sfmc_inbox.dart';

final inbox = await InboxModule.requestSdk();
await inbox.markMessageDeleted('message-id-123');
```

### See Also

- [Android SDK Reference](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/12.0/inboxfeaturemodule/com.salesforce.marketingcloud.inboxfeature/-inbox-message-manager/delete-message.html)
- [iOS SDK Reference](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/%3Chttps://salesforce-marketingcloud.github.io/MarketingCloudSDK-iOS/appledocs/InboxFeatureSdk/1.0/Classes/InboxFeature.html#/c:@CM@InboxFeatureSDK@objc(cs)SFInboxFeature(im)markMessageDeletedWithId:>)

## markMessageDeletedWithMessage

Marks a message as deleted using the message object.

### Syntax

```dart
inbox.markMessageDeletedWithMessage(message);
```

### Parameters

| Parameter | Type           | Description                                                                               |
| --------- | -------------- | ----------------------------------------------------------------------------------------- |
| `message` | `InboxMessage` | The inbox message to mark as deleted. Pass the message object that the inbox APIs return. |

### Returns

- `Future<void>`

### Example

```dart
import 'package:sfmc_inbox/sfmc_inbox.dart';

final inbox = await InboxModule.requestSdk();
final messages = await inbox.getAllMessages();
if (messages.isNotEmpty) {
  await inbox.markMessageDeletedWithMessage(messages.first);
}
```

### See Also

- [Android SDK Reference](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/12.0/inboxfeaturemodule/com.salesforce.marketingcloud.inboxfeature/-inbox-message-manager/delete-message.html)
- [iOS SDK Reference](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/%3Chttps://salesforce-marketingcloud.github.io/MarketingCloudSDK-iOS/appledocs/InboxFeatureSdk/1.0/Classes/InboxFeature.html#/c:@CM@InboxFeatureSDK@objc(cs)SFInboxFeature(im)markMessageDeletedWithMessage:>)

## markAllMessagesRead

Marks all inbox messages as read.

### Syntax

```dart
inbox.markAllMessagesRead();
```

### Returns

- `Future<void>`

### Example

```dart
import 'package:sfmc_inbox/sfmc_inbox.dart';

final inbox = await InboxModule.requestSdk();
await inbox.markAllMessagesRead();
```

### See Also

- [Android SDK Reference](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/12.0/inboxfeaturemodule/com.salesforce.marketingcloud.inboxfeature/-inbox-message-manager/mark-all-messages-read.html)
- [iOS SDK Reference](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/%3Chttps://salesforce-marketingcloud.github.io/MarketingCloudSDK-iOS/appledocs/InboxFeatureSdk/1.0/Classes/InboxFeature.html#/c:@CM@InboxFeatureSDK@objc(cs)SFInboxFeature(im)markAllMessagesRead>)

## markAllMessagesDeleted

Marks all inbox messages as deleted.

### Syntax

```dart
inbox.markAllMessagesDeleted();
```

### Returns

- `Future<void>`

### Example

```dart
import 'package:sfmc_inbox/sfmc_inbox.dart';

final inbox = await InboxModule.requestSdk();
await inbox.markAllMessagesDeleted();
```

### See Also

- [Android SDK Reference](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/12.0/inboxfeaturemodule/com.salesforce.marketingcloud.inboxfeature/-inbox-message-manager/mark-all-messages-deleted.html)
- [iOS SDK Reference](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/%3Chttps://salesforce-marketingcloud.github.io/MarketingCloudSDK-iOS/appledocs/InboxFeatureSdk/1.0/Classes/InboxFeature.html#/c:@CM@InboxFeatureSDK@objc(cs)SFInboxFeature(im)markAllMessagesDeleted>)

## trackInboxMessageOpened

Tracks that an inbox message was opened or viewed.

### Syntax

```dart
inbox.trackInboxMessageOpened(message);
```

### Parameters

| Parameter | Type           | Description                                                                            |
| --------- | -------------- | -------------------------------------------------------------------------------------- |
| `message` | `InboxMessage` | The inbox message that was opened. Pass the message object that the inbox APIs return. |

### Returns

- `Future<void>`

### Example

```dart
import 'package:sfmc_inbox/sfmc_inbox.dart';

final inbox = await InboxModule.requestSdk();
final messages = await inbox.getAllMessages();
if (messages.isNotEmpty) {
  await inbox.trackInboxMessageOpened(messages.first);
}
```

### See Also

- [Android SDK Reference](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/12.0/inboxfeaturemodule/com.salesforce.marketingcloud.inboxfeature/-inbox-message-manager/track-message-open-event.html)
- [iOS SDK Reference](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/%3Chttps://salesforce-marketingcloud.github.io/MarketingCloudSDK-iOS/appledocs/InboxFeatureSdk/1.0/Classes/InboxFeature.html#/c:@CM@InboxFeatureSDK@objc(cs)SFInboxFeature(im)trackMessageOpenEvent:>)

## trackMessageInteraction

Tracks a user interaction with an inbox message, such as a tap on the main call to action (CTA) or on a specific button.

### Syntax

```dart
inbox.trackMessageInteraction(message, interaction);
```

### Parameters

| Parameter     | Type                      | Description                                                                                                                                                                                  |
| ------------- | ------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `message`     | `InboxMessage`            | The inbox message that the user interacted with.                                                                                                                                             |
| `interaction` | `InboxMessageInteraction` | Details about the interaction. Set `type` to `InboxInteractionType.cta` for the main action or `InboxInteractionType.button` for a button tap. When `type` is `button`, also set `buttonId`. |

### Returns

- `Future<void>`

### Example

```dart
import 'package:sfmc_inbox/sfmc_inbox.dart';

final inbox = await InboxModule.requestSdk();
final messages = await inbox.getAllMessages();
final message = messages.first;

// Track a CTA (main action) tap
await inbox.trackMessageInteraction(
  message,
  const InboxMessageInteraction(type: InboxInteractionType.cta),
);

// Track a button tap
final button = message.buttons?.first;
if (button != null) {
  await inbox.trackMessageInteraction(
    message,
    InboxMessageInteraction(type: InboxInteractionType.button, buttonId: button.id),
  );
}
```

### See Also

- [Android SDK Reference](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/12.0/inboxfeaturemodule/com.salesforce.marketingcloud.inboxfeature/-inbox-message-manager/track-message-interaction-event.html)
- [iOS SDK Reference](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/%3Chttps://salesforce-marketingcloud.github.io/MarketingCloudSDK-iOS/appledocs/InboxFeatureSdk/1.0/Classes/InboxFeature.html#/c:@CM@InboxFeatureSDK@objc(cs)SFInboxFeature(im)trackMessageInteractionEvent:interaction:>)

## registerInboxResponseListener

Registers a listener for inbox response events. After you register, the `InboxModule.events` stream emits an `InboxResponseEvent` whenever inbox messages change. All subscribers share a single native listener. Each event contains only the messages that one source delivered. To render the inbox, call `getAllMessages()` when the event arrives.

### Syntax

```dart
inbox.registerInboxResponseListener();
```

### Returns

- `Future<void>`

### Example

```dart
import 'package:sfmc_inbox/sfmc_inbox.dart';

final inbox = await InboxModule.requestSdk();
await inbox.registerInboxResponseListener();

final subscription = InboxModule.events.listen((event) {
  print('Inbox changed: ${event.messages.length} messages from ${event.source}');
});

// Later
await subscription.cancel();
await inbox.unregisterInboxResponseListener();
```

### See Also

- [Android SDK Reference](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/12.0/inboxfeaturemodule/com.salesforce.marketingcloud.inboxfeature/-inbox-message-manager/register-inbox-response-listener.html)
- [iOS SDK Reference](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/%3Chttps://salesforce-marketingcloud.github.io/MarketingCloudSDK-iOS/appledocs/InboxFeatureSdk/1.0/Classes/InboxFeature.html#/c:@CM@InboxFeatureSDK@objc(cs)SFInboxFeature(im)registerInboxResponseDelegate:>)

## unregisterInboxResponseListener

Unregisters the inbox response listener. Because all subscribers share a single native listener, unregistering stops `InboxModule.events` for every subscriber.

### Syntax

```dart
inbox.unregisterInboxResponseListener();
```

### Returns

- `Future<void>`

### Example

```dart
import 'package:sfmc_inbox/sfmc_inbox.dart';

final inbox = await InboxModule.requestSdk();
await inbox.unregisterInboxResponseListener();
```

### See Also

- [Android SDK Reference](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/12.0/inboxfeaturemodule/com.salesforce.marketingcloud.inboxfeature/-inbox-message-manager/unregister-inbox-response-listener.html)
- [iOS SDK Reference](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/%3Chttps://salesforce-marketingcloud.github.io/MarketingCloudSDK-iOS/appledocs/InboxFeatureSdk/1.0/Classes/InboxFeature.html#/c:@CM@InboxFeatureSDK@objc(cs)SFInboxFeature(im)unregisterInboxResponseDelegate:>)

## setInboxEnabled

Enables or disables the inbox feature.

### Syntax

```dart
inbox.setInboxEnabled(enabled);
```

### Parameters

| Parameter | Type   | Description                                                          |
| --------- | ------ | -------------------------------------------------------------------- |
| `enabled` | `bool` | Set to `true` to enable the inbox feature, or `false` to disable it. |

### Returns

- `Future<void>`

### Example

```dart
import 'package:sfmc_inbox/sfmc_inbox.dart';

final inbox = await InboxModule.requestSdk();
await inbox.setInboxEnabled(true);
```

### See Also

- [Android SDK Reference](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/12.0/inboxfeaturemodule/com.salesforce.marketingcloud.inboxfeature/-inbox-message-manager/enable-inbox.html)
- [Android SDK Reference (disable)](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/12.0/inboxfeaturemodule/com.salesforce.marketingcloud.inboxfeature/-inbox-message-manager/disable-inbox.html)
- [iOS SDK Reference](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/%3Chttps://salesforce-marketingcloud.github.io/MarketingCloudSDK-iOS/appledocs/InboxFeatureSdk/1.0/Classes/InboxFeature.html#/c:@CM@InboxFeatureSDK@objc(cs)SFInboxFeature(im)setInboxEnabled:>)

## isInboxEnabled

Checks whether the inbox feature is enabled.

### Syntax

```dart
inbox.isInboxEnabled();
```

### Returns

- `Future<bool>` - A future that completes with `true` if the inbox feature is enabled.

### Example

```dart
import 'package:sfmc_inbox/sfmc_inbox.dart';

final inbox = await InboxModule.requestSdk();
final enabled = await inbox.isInboxEnabled();
```

### See Also

- [Android SDK Reference](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/12.0/inboxfeaturemodule/com.salesforce.marketingcloud.inboxfeature/-inbox-message-manager/is-inbox-enabled.html)
- [iOS SDK Reference](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/%3Chttps://salesforce-marketingcloud.github.io/MarketingCloudSDK-iOS/appledocs/InboxFeatureSdk/1.0/Classes/InboxFeature.html#/c:@CM@InboxFeatureSDK@objc(cs)SFInboxFeature(im)isInboxEnabled>)

## Types

`sfmc_inbox` exports these types.

### InboxMessage

Represents an inbox message from the Salesforce Marketing Cloud SDK.

| Property              | Type                    | Description                                                                                                                                                                                                                                                                                                                                                                               |
| --------------------- | ----------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `id`                  | `String`                | Unique message identifier. The native SDK always sends this value.                                                                                                                                                                                                                                                                                                                        |
| `messageType`         | `int?`                  | Message type as the native integer value. Compare against `InboxMessageType`.                                                                                                                                                                                                                                                                                                             |
| `source`              | `String?`               | Source module that produced the message, normalized across platforms: `"MCE"`, `"MAM"`, or `"INBOX"`. See `InboxMessageSource`.                                                                                                                                                                                                                                                           |
| `audienceType`        | `String?`               | Audience type string.                                                                                                                                                                                                                                                                                                                                                                     |
| `subject`             | `String?`               | Subject text.                                                                                                                                                                                                                                                                                                                                                                             |
| `subtitle`            | `String?`               | Subtitle text.                                                                                                                                                                                                                                                                                                                                                                            |
| `message`             | `String?`               | Body message text.                                                                                                                                                                                                                                                                                                                                                                        |
| `action`              | `InboxAction?`          | Primary action for the message.                                                                                                                                                                                                                                                                                                                                                           |
| `custom`              | `String?`               | Custom JSON string.                                                                                                                                                                                                                                                                                                                                                                       |
| `customKeys`          | `Map<String, dynamic>?` | Custom key-value pairs.                                                                                                                                                                                                                                                                                                                                                                   |
| `sound`               | `String?`               | Sound name for the notification.                                                                                                                                                                                                                                                                                                                                                          |
| `media`               | `InboxMedia?`           | Media attachment.                                                                                                                                                                                                                                                                                                                                                                         |
| `buttons`             | `List<InboxButton>?`    | Buttons associated with the message.                                                                                                                                                                                                                                                                                                                                                      |
| `notificationMessage` | `Map<String, dynamic>?` | Notification payload that the message arrived with. Common keys: `id`, `alert`, `title`, `subtitle`, `url`, `custom`, `customKeys`, `soundName`, `mediaUrl`, `mediaAltText`, `requestId`, and `richFeatures`. Android only: `channelId` and `visibility`. On iOS, the payload includes `category`. On Android, it includes `category` only when the raw notification payload contains it. |
| `read`                | `bool`                  | Whether the message has been read. Defaults to `false`.                                                                                                                                                                                                                                                                                                                                   |
| `deleted`             | `bool`                  | Whether the message has been deleted. Defaults to `false`.                                                                                                                                                                                                                                                                                                                                |
| `countInBadge`        | `bool?`                 | Whether the message counts toward the app badge. iOS only. Always `null` on Android.                                                                                                                                                                                                                                                                                                      |
| `startDateUtc`        | `String?`               | When the message becomes active (formatted date string).                                                                                                                                                                                                                                                                                                                                  |
| `endDateUtc`          | `String?`               | When the message expires (formatted date string).                                                                                                                                                                                                                                                                                                                                         |
| `sendDateUtc`         | `String?`               | When the message was sent (formatted date string).                                                                                                                                                                                                                                                                                                                                        |

#### See Also

- [Android SDK Reference](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/12.0/inboxmodelsmodule/com.salesforce.marketingcloud.inboxmodels/-inbox-message/index.html)
- [iOS SDK Reference](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-iOS/appledocs/SFMCSdk/12.0/Protocols/InboxMessage.html)

### InboxMessageType

Type of inbox message, passed through as the native integer value (iOS `InboxMessageType` raw value or Android `InboxMessageType.index`). Exposed as static `int` constants so you can compare against `InboxMessage.messageType`.

```dart
if (message.messageType == InboxMessageType.pcti) {
  // Handle Push-Copy-To-Inbox message
}
```

| Constant   | Type      | Description                                      |
| ---------- | --------- | ------------------------------------------------ |
| `legacy`   | `int (0)` | Legacy inbox message containing a CloudPage URL. |
| `advanced` | `int (1)` | Advanced inbox message that can contain a URL.   |
| `pcti`     | `int (2)` | Push-Copy-To-Inbox message.                      |

### InboxMessageSource

Source module that triggered an inbox event. Exposed as static `String` constants. The plugin passes values from unknown native sources through unchanged.

| Constant  | Type     | Description                                                     |
| --------- | -------- | --------------------------------------------------------------- |
| `"MCE"`   | `String` | Marketing Cloud Engagement.                                     |
| `"MAM"`   | `String` | Marketing Cloud Next.                                           |
| `"INBOX"` | `String` | The Inbox feature module itself, for example a refused refresh. |

### InboxAction

Action associated with an inbox message or button.

| Property | Type      | Description                                                 |
| -------- | --------- | ----------------------------------------------------------- |
| `type`   | `String`  | Action type string, for example `"WEB_URL"` or `"APP_URL"`. |
| `value`  | `String?` | Action value, for example the URL for a `WEB_URL` action.   |

#### See Also

- [Android SDK Reference](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/12.0/inboxmodelsmodule/com.salesforce.marketingcloud.inboxmodels/-inbox-message/-inbox-action/index.html)
- [iOS SDK Reference](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-iOS/appledocs/SFMCSdk/12.0/Protocols/InboxAction.html)

### InboxMedia

Media attachment for an inbox message.

| Property    | Type      | Description                                            |
| ----------- | --------- | ------------------------------------------------------ |
| `url`       | `String?` | URL of the media asset.                                |
| `altText`   | `String?` | Alternate text describing the media.                   |
| `mediaType` | `String?` | Media type string, for example `"IMAGE"` or `"VIDEO"`. |
| `mimeType`  | `String?` | MIME type of the media, for example `"image/png"`.     |

#### See Also

- [Android SDK Reference](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/12.0/inboxmodelsmodule/com.salesforce.marketingcloud.inboxmodels/-inbox-message/-inbox-media/index.html)
- [iOS SDK Reference](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-iOS/appledocs/SFMCSdk/12.0/Protocols/InboxMedia.html)

### InboxButton

Button associated with an inbox message.

| Property | Type          | Description                                                                         |
| -------- | ------------- | ----------------------------------------------------------------------------------- |
| `id`     | `String`      | Unique identifier for the button. The native SDK always sends this value.           |
| `index`  | `int`         | Index of the button in the message.                                                 |
| `text`   | `String`      | Text displayed on the button.                                                       |
| `action` | `InboxAction` | Action performed when the button is tapped. The native SDK always sends this value. |

#### See Also

- [Android SDK Reference](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/12.0/inboxmodelsmodule/com.salesforce.marketingcloud.inboxmodels/-inbox-message/-inbox-button/index.html)
- [iOS SDK Reference](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-iOS/appledocs/SFMCSdk/12.0/Protocols/InboxButton.html)

### InboxMessageInteraction

Represents a user interaction with an inbox message, used for tracking with `trackMessageInteraction`.

| Property   | Type                   | Description                                                                        |
| ---------- | ---------------------- | ---------------------------------------------------------------------------------- |
| `type`     | `InboxInteractionType` | Type of interaction: `cta` for the main action, or `button` for a specific button. |
| `buttonId` | `String?`              | Button identifier. Set when `type` is `button`.                                    |

#### See Also

- [Android SDK Reference](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/12.0/inboxmodelsmodule/com.salesforce.marketingcloud.inboxmodels/-inbox-message-interaction/index.html)
- [iOS SDK Reference](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-iOS/appledocs/SFMCSdk/12.0/Structs/InboxMessageInteraction.html)

### InboxInteractionType

Enum of interaction types for tracking message taps.

| Value    | Type                   | Description                               |
| -------- | ---------------------- | ----------------------------------------- |
| `cta`    | `InboxInteractionType` | Tap on the message's main call to action. |
| `button` | `InboxInteractionType` | Tap on a specific message button.         |

### InboxResponseEvent

Event emitted on `InboxModule.events` when inbox messages change. Each event carries the batch of messages that one source delivered, exactly as the native SDK reports it. The event doesn't contain the full inbox. If your app uses more than one source, for example MCE and MAM, you receive one event per source, and a batch can be partial or empty. Events fire for successful updates only. To get the full inbox, call `getAllMessages()`.

| Property   | Type                 | Description                                                                 |
| ---------- | -------------------- | --------------------------------------------------------------------------- |
| `messages` | `List<InboxMessage>` | Messages that the source delivered in this update. Can be partial or empty. |
| `source`   | `String`             | Source module that delivered this batch. See `InboxMessageSource`.          |

### InboxRefreshEvent

Event emitted on `InboxModule.refreshEvents` for each refresh outcome, on Android and iOS.

| Property  | Type     | Description                                                        |
| --------- | -------- | ------------------------------------------------------------------ |
| `success` | `bool`   | Whether the refresh from this source succeeded.                    |
| `source`  | `String` | Source module that reported the outcome. See `InboxMessageSource`. |
