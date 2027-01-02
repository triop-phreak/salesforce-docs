---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 356a658f101b3a891e7fab93a285a1f37ad10ec9c57d3b416b50a182527317c5
title: InboxMessageManager
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/android-sdk-v11/marketing-cloud-sdk/com-salesforce-marketingcloud-messages-inbox/interfaces/messages-inbox_InboxMessageManager.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/messages-inbox_InboxMessageManager.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9de2a182eb3484ad47d6d431befdb1780f29a14ed8738c29eed3292749094d4e
products:
  - Marketing Cloud Engagement
---
# InboxMessageManager

**Package:** `com.salesforce.marketingcloud.messages.inbox`  
**SDK Version:** 11.0.0

## Overview

The `InboxMessageManager` interface provides functionality for managing inbox messages in the Salesforce Marketing Cloud SDK.

---

## Nested Types

### InboxRefreshListener

```kotlin
interface InboxRefreshListener
```

Listener interface for inbox refresh operations.

#### onRefreshComplete

```kotlin
abstract fun onRefreshComplete(successful: Boolean)
```

Called when the inbox message refresh attempt completes.

**Parameters:**

- `successful` (`Boolean`) - Whether the refresh attempt was successful

### InboxResponseListener

```kotlin
interface InboxResponseListener
```

Listener interface for inbox response events.

#### onInboxMessagesChanged

```kotlin
abstract fun onInboxMessagesChanged(@NonNull messages: List<InboxMessage>)
```

Called when the request for inbox messages from Marketing Cloud completes successfully.

**Parameters:**

- `messages` (`List<InboxMessage>`) - The list of inbox messages

---

## Methods

### deleteMessage

```kotlin
abstract fun deleteMessage(message: InboxMessage)
abstract fun deleteMessage(messageId: String)
```

Marks an `InboxMessage` as deleted in local storage.

**Parameters:**

- `message` - The InboxMessage to delete
- `messageId` - The ID of the message to delete

---

### disableInbox

```kotlin
abstract fun disableInbox()
```

This method provides the capability to disable the InboxMessage feature on the current device using the SDK.

---

### enableInbox

```kotlin
abstract fun enableInbox()
```

Enables the InboxMessage feature on the current device.

---

### getDeletedMessageCount

```kotlin
abstract fun getDeletedMessageCount(): Int
```

Get the number of deleted Inbox Messages regardless of their read status.

**Returns:** Count of deleted messages

---

### getDeletedMessages

```kotlin
abstract fun getDeletedMessages(): List<InboxMessage>
```

Gets a `List` of Active, Deleted Inbox Messages for use with your own adapter.

**Returns:** List of deleted InboxMessage objects

---

### getMessageCount

```kotlin
abstract fun getMessageCount(): Int
```

Gets the total message count.

**Returns:** Total message count

---

### getMessages

```kotlin
abstract fun getMessages(): List<InboxMessage>
```

Gets a `List` of Active, Read & Unread, not Deleted Inbox Messages for use with your own adapter.

**Returns:** List of active InboxMessage objects

---

### getReadMessageCount

```kotlin
abstract fun getReadMessageCount(): Int
```

Get the number of read, not deleted Inbox Messages.

**Returns:** Count of read messages

---

### getReadMessages

```kotlin
abstract fun getReadMessages(): List<InboxMessage>
```

Gets a `List` of Active, Read, not Deleted Inbox Messages for use with your own adapter.

**Returns:** List of read InboxMessage objects

---

### getUnreadMessageCount

```kotlin
abstract fun getUnreadMessageCount(): Int
```

Get the number of unread, not deleted Inbox Messages.

**Returns:** Count of unread messages

---

### getUnreadMessages

```kotlin
abstract fun getUnreadMessages(): List<InboxMessage>
```

Gets a `List` of Active, Unread, not Deleted Inbox Messages for use with your own adapter.

**Returns:** List of unread InboxMessage objects

---

### isInboxEnabled

```kotlin
abstract fun isInboxEnabled(): Boolean
```

Checks if the inbox feature is enabled.

**Returns:** Boolean indicating if inbox is enabled

---

### markAllMessagesDeleted

```kotlin
abstract fun markAllMessagesDeleted()
```

Marks all active `InboxMessages` as deleted.

---

### markAllMessagesRead

```kotlin
abstract fun markAllMessagesRead()
```

Marks all active, unread `InboxMessages` as read.

---

### refreshInbox

```kotlin
abstract fun refreshInbox(listener: InboxRefreshListener?)
```

Requests an updated list of Inbox Messages from the Marketing Cloud Servers.

**Parameters:**

- `listener` - Optional listener for refresh completion

---

### registerInboxResponseListener

```kotlin
abstract fun registerInboxResponseListener(listener: InboxResponseListener)
```

Call this method to be notified of Inbox events within the Marketing Cloud SDK.

**Parameters:**

- `listener` - The InboxResponseListener to register

---

### setMessageRead

```kotlin
abstract fun setMessageRead(message: InboxMessage)
abstract fun setMessageRead(messageId: String)
```

Marks an `InboxMessage` as read in local storage.

**Parameters:**

- `message` - The InboxMessage to mark as read
- `messageId` - The ID of the message to mark as read

---

### unregisterInboxResponseListener

```kotlin
abstract fun unregisterInboxResponseListener(listener: InboxResponseListener)
```

Unregister your `InboxResponseListener` listener.

**Parameters:**

- `listener` - The InboxResponseListener to unregister
