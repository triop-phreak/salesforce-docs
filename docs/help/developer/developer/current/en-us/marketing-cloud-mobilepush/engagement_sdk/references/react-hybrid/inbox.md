---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 72b5ab4e662f7df182c150ebf2fc7944888d900a2fd48da34f944a6fe4aede58
title: Inbox
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/react-hybrid/inbox.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/inbox.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c345a0e794a461ebb2e94e0aa7637a91a5ba843fd9a5affd0c7037cc8e95cee8
products:
  - Marketing Cloud Engagement
---
# Inbox

This section provides API reference details for the Inbox module in the React Native unified plugin (`@sfmc/react-native-inbox`). Get an `InboxApi` instance by calling `InboxModule.requestSdk()`, and then call the methods on this page on that instance.

## refreshInbox

Refreshes inbox messages from the server. The promise doesn't return messages. Updated messages arrive through the `sfmc_inbox_response` event, which is emitted only when a refresh succeeds. You can also call `getAllMessages()`.

The promise resolves with the first source's outcome and doesn't wait for every source, for example MCE and MAM, to finish. Each source's outcome is also emitted with the `sfmc_inbox_refresh` event as an `InboxRefreshEvent`.

Only one refresh runs at a time. If you call `refreshInbox()` while an earlier refresh is still waiting for its first outcome, the native SDK refuses the call, and the promise resolves to `false` with the source `"INBOX"`. The call doesn't join the pending refresh. The promise also resolves to `false` when the inbox feature is disabled or no message source is available, so a `false` result doesn't always mean a network failure.

No timeout is applied, so the promise settles only when the native SDK reports an outcome. For example, in an offline app that uses only MAM, the promise can remain pending until connectivity returns.

### Syntax

```javascript
inbox.refreshInbox();
```

### Returns

- `Promise<boolean>` - A promise that resolves to the first source's success flag.

### Example

```javascript
import { InboxModule } from "@sfmc/react-native-inbox";
import type { InboxApi } from "@sfmc/react-native-inbox";

const inbox: InboxApi = await InboxModule.requestSdk();
const success = await inbox.refreshInbox();
if (success) console.log("Inbox refreshed");
```

### See Also

- [Android SDK Reference](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/12.0/inboxfeaturemodule/com.salesforce.marketingcloud.inboxfeature/-inbox-message-manager/refresh-inbox.html)
- [iOS SDK Reference](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/%3Chttps://salesforce-marketingcloud.github.io/MarketingCloudSDK-iOS/appledocs/InboxFeatureSdk/1.0/Classes/InboxFeature.html#/c:@CM@InboxFeatureSDK@objc(cs)SFInboxFeature(im)refreshMessages:>)

## getAllMessages

Returns all inbox messages.

### Syntax

```javascript
inbox.getAllMessages();
```

### Returns

- `Promise<InboxMessage[]>` - A promise that resolves to the array of inbox messages.

### Example

```javascript
import { InboxModule } from "@sfmc/react-native-inbox";
import type { InboxApi } from "@sfmc/react-native-inbox";

const inbox: InboxApi = await InboxModule.requestSdk();
const messages = await inbox.getAllMessages();
messages.forEach((msg) => console.log(msg.subject));
```

### See Also

- [Android SDK Reference](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/12.0/inboxfeaturemodule/com.salesforce.marketingcloud.inboxfeature/-inbox-message-manager/get-messages.html)
- [iOS SDK Reference](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/%3Chttps://salesforce-marketingcloud.github.io/MarketingCloudSDK-iOS/appledocs/InboxFeatureSdk/1.0/Classes/InboxFeature.html#/c:@CM@InboxFeatureSDK@objc(cs)SFInboxFeature(im)getAllMessages>)

## getUnreadMessages

Returns all unread inbox messages.

### Syntax

```javascript
inbox.getUnreadMessages();
```

### Returns

- `Promise<InboxMessage[]>` - A promise that resolves to the array of unread inbox messages.

### Example

```javascript
import { InboxModule } from "@sfmc/react-native-inbox";
import type { InboxApi } from "@sfmc/react-native-inbox";

const inbox: InboxApi = await InboxModule.requestSdk();
const unread = await inbox.getUnreadMessages();
```

### See Also

- [Android SDK Reference](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/12.0/inboxfeaturemodule/com.salesforce.marketingcloud.inboxfeature/-inbox-message-manager/get-unread-messages.html)
- [iOS SDK Reference](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/%3Chttps://salesforce-marketingcloud.github.io/MarketingCloudSDK-iOS/appledocs/InboxFeatureSdk/1.0/Classes/InboxFeature.html#/c:@CM@InboxFeatureSDK@objc(cs)SFInboxFeature(im)getUnreadMessages>)

## getReadMessages

Returns all read inbox messages.

### Syntax

```javascript
inbox.getReadMessages();
```

### Returns

- `Promise<InboxMessage[]>` - A promise that resolves to the array of read inbox messages.

### Example

```javascript
import { InboxModule } from "@sfmc/react-native-inbox";
import type { InboxApi } from "@sfmc/react-native-inbox";

const inbox: InboxApi = await InboxModule.requestSdk();
const read = await inbox.getReadMessages();
```

### See Also

- [Android SDK Reference](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/12.0/inboxfeaturemodule/com.salesforce.marketingcloud.inboxfeature/-inbox-message-manager/get-read-messages.html)
- [iOS SDK Reference](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/%3Chttps://salesforce-marketingcloud.github.io/MarketingCloudSDK-iOS/appledocs/InboxFeatureSdk/1.0/Classes/InboxFeature.html#/c:@CM@InboxFeatureSDK@objc(cs)SFInboxFeature(im)getReadMessages>)

## getDeletedMessages

Returns all deleted inbox messages.

### Syntax

```javascript
inbox.getDeletedMessages();
```

### Returns

- `Promise<InboxMessage[]>` - A promise that resolves to the array of deleted inbox messages.

### Example

```javascript
import { InboxModule } from "@sfmc/react-native-inbox";
import type { InboxApi } from "@sfmc/react-native-inbox";

const inbox: InboxApi = await InboxModule.requestSdk();
const deleted = await inbox.getDeletedMessages();
```

### See Also

- [Android SDK Reference](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/12.0/inboxfeaturemodule/com.salesforce.marketingcloud.inboxfeature/-inbox-message-manager/get-deleted-messages.html)
- [iOS SDK Reference](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/%3Chttps://salesforce-marketingcloud.github.io/MarketingCloudSDK-iOS/appledocs/InboxFeatureSdk/1.0/Classes/InboxFeature.html#/c:@CM@InboxFeatureSDK@objc(cs)SFInboxFeature(im)getDeletedMessages>)

## getMessageCount

Returns the total count of all inbox messages.

### Syntax

```javascript
inbox.getMessageCount();
```

### Returns

- `Promise<number>` - A promise that resolves to the total number of inbox messages.

### Example

```javascript
import { InboxModule } from "@sfmc/react-native-inbox";
import type { InboxApi } from "@sfmc/react-native-inbox";

const inbox: InboxApi = await InboxModule.requestSdk();
const count = await inbox.getMessageCount();
```

### See Also

- [Android SDK Reference](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/12.0/inboxfeaturemodule/com.salesforce.marketingcloud.inboxfeature/-inbox-message-manager/get-message-count.html)
- [iOS SDK Reference](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/%3Chttps://salesforce-marketingcloud.github.io/MarketingCloudSDK-iOS/appledocs/InboxFeatureSdk/1.0/Classes/InboxFeature.html#/c:@CM@InboxFeatureSDK@objc(cs)SFInboxFeature(im)getAllMessagesCount>)

## getUnreadMessageCount

Returns the count of unread inbox messages.

### Syntax

```javascript
inbox.getUnreadMessageCount();
```

### Returns

- `Promise<number>` - A promise that resolves to the number of unread inbox messages.

### Example

```javascript
import { InboxModule } from "@sfmc/react-native-inbox";
import type { InboxApi } from "@sfmc/react-native-inbox";

const inbox: InboxApi = await InboxModule.requestSdk();
const unreadCount = await inbox.getUnreadMessageCount();
```

### See Also

- [Android SDK Reference](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/12.0/inboxfeaturemodule/com.salesforce.marketingcloud.inboxfeature/-inbox-message-manager/get-unread-message-count.html)
- [iOS SDK Reference](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/%3Chttps://salesforce-marketingcloud.github.io/MarketingCloudSDK-iOS/appledocs/InboxFeatureSdk/1.0/Classes/InboxFeature.html#/c:@CM@InboxFeatureSDK@objc(cs)SFInboxFeature(im)getUnreadMessagesCount>)

## getReadMessageCount

Returns the count of read inbox messages.

### Syntax

```javascript
inbox.getReadMessageCount();
```

### Returns

- `Promise<number>` - A promise that resolves to the number of read inbox messages.

### Example

```javascript
import { InboxModule } from "@sfmc/react-native-inbox";
import type { InboxApi } from "@sfmc/react-native-inbox";

const inbox: InboxApi = await InboxModule.requestSdk();
const readCount = await inbox.getReadMessageCount();
```

### See Also

- [Android SDK Reference](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/12.0/inboxfeaturemodule/com.salesforce.marketingcloud.inboxfeature/-inbox-message-manager/get-read-message-count.html)
- [iOS SDK Reference](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/%3Chttps://salesforce-marketingcloud.github.io/MarketingCloudSDK-iOS/appledocs/InboxFeatureSdk/1.0/Classes/InboxFeature.html#/c:@CM@InboxFeatureSDK@objc(cs)SFInboxFeature(im)getReadMessagesCount>)

## getDeletedMessageCount

Returns the count of deleted inbox messages.

### Syntax

```javascript
inbox.getDeletedMessageCount();
```

### Returns

- `Promise<number>` - A promise that resolves to the number of deleted inbox messages.

### Example

```javascript
import { InboxModule } from "@sfmc/react-native-inbox";
import type { InboxApi } from "@sfmc/react-native-inbox";

const inbox: InboxApi = await InboxModule.requestSdk();
const deletedCount = await inbox.getDeletedMessageCount();
```

### See Also

- [Android SDK Reference](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/12.0/inboxfeaturemodule/com.salesforce.marketingcloud.inboxfeature/-inbox-message-manager/get-deleted-message-count.html)
- [iOS SDK Reference](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/%3Chttps://salesforce-marketingcloud.github.io/MarketingCloudSDK-iOS/appledocs/InboxFeatureSdk/1.0/Classes/InboxFeature.html#/c:@CM@InboxFeatureSDK@objc(cs)SFInboxFeature(im)getDeletedMessagesCount>)

## markMessageRead

Marks a message as read by its ID.

### Syntax

```javascript
inbox.markMessageRead(messageId);
```

### Parameters

| Parameter   | Type     | Description                                           |
| ----------- | -------- | ----------------------------------------------------- |
| `messageId` | `string` | The unique identifier of the message to mark as read. |

### Returns

- `void`

### Example

```javascript
import { InboxModule } from "@sfmc/react-native-inbox";
import type { InboxApi } from "@sfmc/react-native-inbox";

const inbox: InboxApi = await InboxModule.requestSdk();
inbox.markMessageRead("message-id");
```

### See Also

- [Android SDK Reference](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/12.0/inboxfeaturemodule/com.salesforce.marketingcloud.inboxfeature/-inbox-message-manager/set-message-read.html)
- [iOS SDK Reference](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/%3Chttps://salesforce-marketingcloud.github.io/MarketingCloudSDK-iOS/appledocs/InboxFeatureSdk/1.0/Classes/InboxFeature.html#/c:@CM@InboxFeatureSDK@objc(cs)SFInboxFeature(im)markMessageReadWithId:>)

## markMessageReadWithMessage

Marks a message as read using the message object.

### Syntax

```javascript
inbox.markMessageReadWithMessage(message);
```

### Parameters

| Parameter | Type           | Description                                                                               |
| --------- | -------------- | ----------------------------------------------------------------------------------------- |
| `message` | `InboxMessage` | The inbox message to mark as read. Include the message object returned by the inbox APIs. |

### Returns

- `void`

### Example

```javascript
import { InboxModule } from "@sfmc/react-native-inbox";
import type { InboxApi } from "@sfmc/react-native-inbox";

const inbox: InboxApi = await InboxModule.requestSdk();
const [message] = await inbox.getUnreadMessages();
inbox.markMessageReadWithMessage(message);
```

### See Also

- [Android SDK Reference](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/12.0/inboxfeaturemodule/com.salesforce.marketingcloud.inboxfeature/-inbox-message-manager/set-message-read.html)
- [iOS SDK Reference](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/%3Chttps://salesforce-marketingcloud.github.io/MarketingCloudSDK-iOS/appledocs/InboxFeatureSdk/1.0/Classes/InboxFeature.html#/c:@CM@InboxFeatureSDK@objc(cs)SFInboxFeature(im)markMessageReadWithMessage:>)

## markMessageDeleted

Marks a message as deleted by its ID.

### Syntax

```javascript
inbox.markMessageDeleted(messageId);
```

### Parameters

| Parameter   | Type     | Description                                              |
| ----------- | -------- | -------------------------------------------------------- |
| `messageId` | `string` | The unique identifier of the message to mark as deleted. |

### Returns

- `void`

### Example

```javascript
import { InboxModule } from "@sfmc/react-native-inbox";
import type { InboxApi } from "@sfmc/react-native-inbox";

const inbox: InboxApi = await InboxModule.requestSdk();
inbox.markMessageDeleted("message-id");
```

### See Also

- [Android SDK Reference](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/12.0/inboxfeaturemodule/com.salesforce.marketingcloud.inboxfeature/-inbox-message-manager/delete-message.html)
- [iOS SDK Reference](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/%3Chttps://salesforce-marketingcloud.github.io/MarketingCloudSDK-iOS/appledocs/InboxFeatureSdk/1.0/Classes/InboxFeature.html#/c:@CM@InboxFeatureSDK@objc(cs)SFInboxFeature(im)markMessageDeletedWithId:>)

## markMessageDeletedWithMessage

Marks a message as deleted using the message object.

### Syntax

```javascript
inbox.markMessageDeletedWithMessage(message);
```

### Parameters

| Parameter | Type           | Description                                                                                  |
| --------- | -------------- | -------------------------------------------------------------------------------------------- |
| `message` | `InboxMessage` | The inbox message to mark as deleted. Include the message object returned by the inbox APIs. |

### Returns

- `void`

### Example

```javascript
import { InboxModule } from "@sfmc/react-native-inbox";
import type { InboxApi } from "@sfmc/react-native-inbox";

const inbox: InboxApi = await InboxModule.requestSdk();
const [message] = await inbox.getAllMessages();
inbox.markMessageDeletedWithMessage(message);
```

### See Also

- [Android SDK Reference](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/12.0/inboxfeaturemodule/com.salesforce.marketingcloud.inboxfeature/-inbox-message-manager/delete-message.html)
- [iOS SDK Reference](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/%3Chttps://salesforce-marketingcloud.github.io/MarketingCloudSDK-iOS/appledocs/InboxFeatureSdk/1.0/Classes/InboxFeature.html#/c:@CM@InboxFeatureSDK@objc(cs)SFInboxFeature(im)markMessageDeletedWithMessage:>)

## markAllMessagesRead

Marks all inbox messages as read.

### Syntax

```javascript
inbox.markAllMessagesRead();
```

### Returns

- `void`

### Example

```javascript
import { InboxModule } from "@sfmc/react-native-inbox";
import type { InboxApi } from "@sfmc/react-native-inbox";

const inbox: InboxApi = await InboxModule.requestSdk();
inbox.markAllMessagesRead();
```

### See Also

- [Android SDK Reference](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/12.0/inboxfeaturemodule/com.salesforce.marketingcloud.inboxfeature/-inbox-message-manager/mark-all-messages-read.html)
- [iOS SDK Reference](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/%3Chttps://salesforce-marketingcloud.github.io/MarketingCloudSDK-iOS/appledocs/InboxFeatureSdk/1.0/Classes/InboxFeature.html#/c:@CM@InboxFeatureSDK@objc(cs)SFInboxFeature(im)markAllMessagesRead>)

## markAllMessagesDeleted

Marks all inbox messages as deleted.

### Syntax

```javascript
inbox.markAllMessagesDeleted();
```

### Returns

- `void`

### Example

```javascript
import { InboxModule } from "@sfmc/react-native-inbox";
import type { InboxApi } from "@sfmc/react-native-inbox";

const inbox: InboxApi = await InboxModule.requestSdk();
inbox.markAllMessagesDeleted();
```

### See Also

- [Android SDK Reference](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/12.0/inboxfeaturemodule/com.salesforce.marketingcloud.inboxfeature/-inbox-message-manager/mark-all-messages-deleted.html)
- [iOS SDK Reference](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/%3Chttps://salesforce-marketingcloud.github.io/MarketingCloudSDK-iOS/appledocs/InboxFeatureSdk/1.0/Classes/InboxFeature.html#/c:@CM@InboxFeatureSDK@objc(cs)SFInboxFeature(im)markAllMessagesDeleted>)

## trackInboxMessageOpened

Tracks that an inbox message was opened or viewed.

### Syntax

```javascript
inbox.trackInboxMessageOpened(message);
```

### Parameters

| Parameter | Type           | Description                                                                               |
| --------- | -------------- | ----------------------------------------------------------------------------------------- |
| `message` | `InboxMessage` | The inbox message that was opened. Include the message object returned by the inbox APIs. |

### Returns

- `void`

### Example

```javascript
import { InboxModule } from "@sfmc/react-native-inbox";
import type { InboxApi } from "@sfmc/react-native-inbox";

const inbox: InboxApi = await InboxModule.requestSdk();
const [message] = await inbox.getAllMessages();
inbox.trackInboxMessageOpened(message);
```

### See Also

- [Android SDK Reference](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/12.0/inboxfeaturemodule/com.salesforce.marketingcloud.inboxfeature/-inbox-message-manager/track-message-open-event.html)
- [iOS SDK Reference](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/%3Chttps://salesforce-marketingcloud.github.io/MarketingCloudSDK-iOS/appledocs/InboxFeatureSdk/1.0/Classes/InboxFeature.html#/c:@CM@InboxFeatureSDK@objc(cs)SFInboxFeature(im)trackMessageOpenEvent:>)

## trackMessageInteraction

Tracks a user interaction with an inbox message, such as a tap on the main call to action (CTA) or on a specific button.

### Syntax

```javascript
inbox.trackMessageInteraction(message, interaction);
```

### Parameters

| Parameter     | Type                      | Description                                                                                                                                              |
| ------------- | ------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `message`     | `InboxMessage`            | The inbox message that the user interacted with.                                                                                                         |
| `interaction` | `InboxMessageInteraction` | Details about the interaction. Set `type` to `"cta"` for the main action or `"button"` for a button tap. When `type` is `"button"`, also set `buttonId`. |

### Returns

- `void`

### Example

```javascript
import { InboxModule } from "@sfmc/react-native-inbox";
import type { InboxApi } from "@sfmc/react-native-inbox";

const inbox: InboxApi = await InboxModule.requestSdk();
const [message] = await inbox.getAllMessages();

// Track a CTA (main action) tap
inbox.trackMessageInteraction(message, { type: "cta" });

// Track a button tap
const button = message.buttons?.[0];
if (button) {
  inbox.trackMessageInteraction(message, { type: "button", buttonId: button.id });
}
```

### See Also

- [Android SDK Reference](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/12.0/inboxfeaturemodule/com.salesforce.marketingcloud.inboxfeature/-inbox-message-manager/track-message-interaction-event.html)
- [iOS SDK Reference](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/%3Chttps://salesforce-marketingcloud.github.io/MarketingCloudSDK-iOS/appledocs/InboxFeatureSdk/1.0/Classes/InboxFeature.html#/c:@CM@InboxFeatureSDK@objc(cs)SFInboxFeature(im)trackMessageInteractionEvent:interaction:>)

## registerInboxResponseListener

Registers a listener for inbox response events. After you register, the SDK emits the `sfmc_inbox_response` event whenever inbox messages change. Subscribe to the event with `InboxModule.getEmitter()`. The event object is an `InboxResponseEvent` that contains only the messages that one source delivered. To render the inbox, call `getAllMessages()` when the event arrives.

### Syntax

```javascript
inbox.registerInboxResponseListener();
```

### Returns

- `void`

### Example

```javascript
import { InboxModule } from "@sfmc/react-native-inbox";
import type { InboxApi } from "@sfmc/react-native-inbox";

const inbox: InboxApi = await InboxModule.requestSdk();
inbox.registerInboxResponseListener();

const sub = InboxModule.getEmitter().addListener("sfmc_inbox_response", (event) => {
  console.log("Inbox changed:", event.messages.length, "messages from", event.source);
});

// Later
sub.remove();
inbox.unregisterInboxResponseListener();
```

### See Also

- [Android SDK Reference](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/12.0/inboxfeaturemodule/com.salesforce.marketingcloud.inboxfeature/-inbox-message-manager/register-inbox-response-listener.html)
- [iOS SDK Reference](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/%3Chttps://salesforce-marketingcloud.github.io/MarketingCloudSDK-iOS/appledocs/InboxFeatureSdk/1.0/Classes/InboxFeature.html#/c:@CM@InboxFeatureSDK@objc(cs)SFInboxFeature(im)registerInboxResponseDelegate:>)

## unregisterInboxResponseListener

Unregisters the inbox response listener. After you unregister, the SDK stops emitting the `sfmc_inbox_response` event.

### Syntax

```javascript
inbox.unregisterInboxResponseListener();
```

### Returns

- `void`

### Example

```javascript
import { InboxModule } from "@sfmc/react-native-inbox";
import type { InboxApi } from "@sfmc/react-native-inbox";

const inbox: InboxApi = await InboxModule.requestSdk();
inbox.unregisterInboxResponseListener();
```

### See Also

- [Android SDK Reference](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/12.0/inboxfeaturemodule/com.salesforce.marketingcloud.inboxfeature/-inbox-message-manager/unregister-inbox-response-listener.html)
- [iOS SDK Reference](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/%3Chttps://salesforce-marketingcloud.github.io/MarketingCloudSDK-iOS/appledocs/InboxFeatureSdk/1.0/Classes/InboxFeature.html#/c:@CM@InboxFeatureSDK@objc(cs)SFInboxFeature(im)unregisterInboxResponseDelegate:>)

## setInboxEnabled

Enables or disables the inbox feature.

### Syntax

```javascript
inbox.setInboxEnabled(enabled);
```

### Parameters

| Parameter | Type      | Description                                                          |
| --------- | --------- | -------------------------------------------------------------------- |
| `enabled` | `boolean` | Set to `true` to enable the inbox feature, or `false` to disable it. |

### Returns

- `void`

### Example

```javascript
import { InboxModule } from "@sfmc/react-native-inbox";
import type { InboxApi } from "@sfmc/react-native-inbox";

const inbox: InboxApi = await InboxModule.requestSdk();
inbox.setInboxEnabled(true);
```

### See Also

- [Android SDK Reference](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/12.0/inboxfeaturemodule/com.salesforce.marketingcloud.inboxfeature/-inbox-message-manager/enable-inbox.html)
- [Android SDK Reference (disable)](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/12.0/inboxfeaturemodule/com.salesforce.marketingcloud.inboxfeature/-inbox-message-manager/disable-inbox.html)
- [iOS SDK Reference](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/%3Chttps://salesforce-marketingcloud.github.io/MarketingCloudSDK-iOS/appledocs/InboxFeatureSdk/1.0/Classes/InboxFeature.html#/c:@CM@InboxFeatureSDK@objc(cs)SFInboxFeature(im)setInboxEnabled:>)

## isInboxEnabled

Checks whether the inbox feature is enabled.

### Syntax

```javascript
inbox.isInboxEnabled();
```

### Returns

- `Promise<boolean>` - A promise that resolves to `true` if the inbox feature is enabled.

### Example

```javascript
import { InboxModule } from "@sfmc/react-native-inbox";
import type { InboxApi } from "@sfmc/react-native-inbox";

const inbox: InboxApi = await InboxModule.requestSdk();
const enabled = await inbox.isInboxEnabled();
```

### See Also

- [Android SDK Reference](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/12.0/inboxfeaturemodule/com.salesforce.marketingcloud.inboxfeature/-inbox-message-manager/is-inbox-enabled.html)
- [iOS SDK Reference](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/%3Chttps://salesforce-marketingcloud.github.io/MarketingCloudSDK-iOS/appledocs/InboxFeatureSdk/1.0/Classes/InboxFeature.html#/c:@CM@InboxFeatureSDK@objc(cs)SFInboxFeature(im)isInboxEnabled>)

## Types

`@sfmc/react-native-inbox` exports these types.

### InboxMessage

Represents an inbox message from the Salesforce Marketing Cloud SDK.

| Property              | Type                                | Description                                                                                                                                                                                                                                                                               |
| --------------------- | ----------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `id`                  | `string`                            | Unique message identifier.                                                                                                                                                                                                                                                                |
| `messageType`         | `InboxMessageType` (optional)       | Type of inbox message.                                                                                                                                                                                                                                                                    |
| `source`              | `InboxMessageSource` (optional)     | Source module that delivered the message.                                                                                                                                                                                                                                                 |
| `audienceType`        | `string` (optional)                 | Audience type string.                                                                                                                                                                                                                                                                     |
| `subject`             | `string` (optional)                 | Subject text.                                                                                                                                                                                                                                                                             |
| `subtitle`            | `string` (optional)                 | Subtitle text.                                                                                                                                                                                                                                                                            |
| `message`             | `string` (optional)                 | Body message text.                                                                                                                                                                                                                                                                        |
| `action`              | `InboxAction` (optional)            | Primary action for the message.                                                                                                                                                                                                                                                           |
| `custom`              | `string` (optional)                 | Custom JSON string.                                                                                                                                                                                                                                                                       |
| `customKeys`          | `{ [key: string]: any }` (optional) | Custom key-value pairs.                                                                                                                                                                                                                                                                   |
| `sound`               | `string` (optional)                 | Sound name for the notification.                                                                                                                                                                                                                                                          |
| `media`               | `InboxMedia` (optional)             | Media attachment.                                                                                                                                                                                                                                                                         |
| `buttons`             | `InboxButton[]` (optional)          | Buttons associated with the message.                                                                                                                                                                                                                                                      |
| `notificationMessage` | `{ [key: string]: any }` (optional) | Push notification payload associated with this inbox message. Common keys: `id`, `alert`, `title`, `subtitle`, `url`, `custom`, `customKeys`, `soundName`, `mediaUrl`, `mediaAltText`, `requestId`, and `richFeatures`. Android only: `channelId` and `visibility`. iOS only: `category`. |
| `read`                | `boolean`                           | Whether the message has been read.                                                                                                                                                                                                                                                        |
| `deleted`             | `boolean`                           | Whether the message has been deleted.                                                                                                                                                                                                                                                     |
| `countInBadge`        | `boolean` (optional)                | Whether the message counts toward the app badge. iOS only.                                                                                                                                                                                                                                |
| `startDateUtc`        | `string` (optional)                 | When the message becomes active (UTC string in `yyyy-MM-dd HH:mm:ss` format).                                                                                                                                                                                                             |
| `endDateUtc`          | `string` (optional)                 | When the message expires (UTC string in `yyyy-MM-dd HH:mm:ss` format).                                                                                                                                                                                                                    |
| `sendDateUtc`         | `string` (optional)                 | When the message was sent (UTC string in `yyyy-MM-dd HH:mm:ss` format).                                                                                                                                                                                                                   |

#### See Also

- [Android SDK Reference](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/12.0/inboxmodelsmodule/com.salesforce.marketingcloud.inboxmodels/-inbox-message/index.html)
- [iOS SDK Reference](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-iOS/appledocs/SFMCSdk/12.0/Protocols/InboxMessage.html)

### InboxMessageType

Type of inbox message, passed through as the native integer value (iOS `InboxMessageType` raw value or Android `InboxMessageType.index`). Exported as a constant object so you can compare against named values.

```javascript
import { InboxMessageType } from "@sfmc/react-native-inbox";

if (message.messageType === InboxMessageType.PCTI) {
  // Handle Push-Copy-To-Inbox message
}
```

| Property   | Type | Description                                      |
| ---------- | ---- | ------------------------------------------------ |
| `LEGACY`   | `0`  | Legacy inbox message containing a CloudPage URL. |
| `ADVANCED` | `1`  | Advanced inbox message that can contain a URL.   |
| `PCTI`     | `2`  | Push-Copy-To-Inbox message.                      |

### InboxMessageSource

Source of inbox message updates, indicating which SDK module produced the change. Used in the `InboxMessage.source` property, the `InboxResponseEvent` object, and the `InboxRefreshEvent` object. Typed as `string`. In addition to the values in this table, the source is `"UNKNOWN"` when the SDK sets no source or reports a source without a named mapping, on Android and iOS.

| Property  | Type     | Description                 |
| --------- | -------- | --------------------------- |
| `"MCE"`   | `string` | Marketing Cloud Engagement. |
| `"MAM"`   | `string` | Marketing Cloud Next.       |
| `"INBOX"` | `string` | Inbox feature module.       |

### InboxAction

Action associated with an inbox message or button.

| Property | Type                | Description                                                 |
| -------- | ------------------- | ----------------------------------------------------------- |
| `type`   | `string`            | Action type string, for example `"WEB_URL"` or `"APP_URL"`. |
| `value`  | `string` (optional) | Action value, for example the URL for a `WEB_URL` action.   |

#### See Also

- [Android SDK Reference](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/12.0/inboxmodelsmodule/com.salesforce.marketingcloud.inboxmodels/-inbox-message/-inbox-action/index.html)
- [iOS SDK Reference](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-iOS/appledocs/SFMCSdk/12.0/Protocols/InboxAction.html)

### InboxMedia

Media attachment for an inbox message.

| Property   | Type                | Description                                            |
| ---------- | ------------------- | ------------------------------------------------------ |
| `url`      | `string`            | URL of the media asset.                                |
| `altText`  | `string` (optional) | Alternate text describing the media.                   |
| `type`     | `string` (optional) | Media type string, for example `"IMAGE"` or `"VIDEO"`. |
| `mimeType` | `string` (optional) | MIME type of the media, for example `"image/png"`.     |

#### See Also

- [Android SDK Reference](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/12.0/inboxmodelsmodule/com.salesforce.marketingcloud.inboxmodels/-inbox-message/-inbox-media/index.html)
- [iOS SDK Reference](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-iOS/appledocs/SFMCSdk/12.0/Protocols/InboxMedia.html)

### InboxButton

Button associated with an inbox message.

| Property | Type          | Description                                 |
| -------- | ------------- | ------------------------------------------- |
| `id`     | `string`      | Stable identifier for the button.           |
| `index`  | `number`      | Index of the button in the message.         |
| `text`   | `string`      | Text displayed on the button.               |
| `action` | `InboxAction` | Action performed when the button is tapped. |

#### See Also

- [Android SDK Reference](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/12.0/inboxmodelsmodule/com.salesforce.marketingcloud.inboxmodels/-inbox-message/-inbox-button/index.html)
- [iOS SDK Reference](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-iOS/appledocs/SFMCSdk/12.0/Protocols/InboxButton.html)

### InboxMessageInteraction

Represents a user interaction with an inbox message, used for tracking with `trackMessageInteraction`.

| Property   | Type                   | Description                                                                            |
| ---------- | ---------------------- | -------------------------------------------------------------------------------------- |
| `type`     | `InboxInteractionType` | Type of interaction: `"cta"` for the main action, or `"button"` for a specific button. |
| `buttonId` | `string` (optional)    | Button identifier. Required when `type` is `"button"`.                                 |

#### See Also

- [Android SDK Reference](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/12.0/inboxmodelsmodule/com.salesforce.marketingcloud.inboxmodels/-inbox-message-interaction/index.html)
- [iOS SDK Reference](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-iOS/appledocs/SFMCSdk/12.0/Structs/InboxMessageInteraction.html)

### InboxInteractionType

Interaction type for tracking message taps.

| Property   | Type     | Description                               |
| ---------- | -------- | ----------------------------------------- |
| `"cta"`    | `string` | Tap on the message's main call to action. |
| `"button"` | `string` | Tap on a specific message button.         |

### InboxResponseEvent

Event object emitted with the `sfmc_inbox_response` event when inbox messages change. Call `registerInboxResponseListener()` first, and then subscribe with `InboxModule.getEmitter().addListener("sfmc_inbox_response", ...)`.

Each event carries the batch of messages that one source delivered, exactly as the native SDK reports it. The event doesn't contain the full inbox. If your app uses more than one source, for example MCE and MAM, you receive one event per source, and a batch can be partial or empty. To get the full inbox, call `getAllMessages()`.

| Property   | Type                 | Description                                                                 |
| ---------- | -------------------- | --------------------------------------------------------------------------- |
| `messages` | `InboxMessage[]`     | Messages that the source delivered in this update. Can be partial or empty. |
| `source`   | `InboxMessageSource` | Source module that delivered this batch.                                    |

### InboxRefreshEvent

Event object emitted with the `sfmc_inbox_refresh` event when a native source finishes a refresh after `refreshInbox()`, on Android and iOS. Each event reports one source's outcome. Subscribe with `InboxModule.getEmitter().addListener("sfmc_inbox_refresh", ...)`.

| Property  | Type                 | Description                                      |
| --------- | -------------------- | ------------------------------------------------ |
| `success` | `boolean`            | Whether the refresh from this source succeeded.  |
| `source`  | `InboxMessageSource` | Source module that reported the refresh outcome. |
