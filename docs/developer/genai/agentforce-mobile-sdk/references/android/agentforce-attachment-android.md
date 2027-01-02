---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e8e18ca3ffebd84a735c1a6669f6874a78d5b4df6c886ef74d9b19f1cb0b0383
title: AgentforceAttachment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/genai/agentforce-mobile-sdk/references/android/agentforce-attachment-android.md
canonical_url: https://developer.salesforce.com/docs/ai/agentforce-mobile-sdk/references/agentforce-mobile-sdk/agentforce-attachment-android.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8d061d53f5bde059f1cca10372b7732d3f4506b633b68423aee0cb4409c5503a
products:
  - Agentforce
---
# AgentforceAttachment

`interface AgentforceAttachment`

Agentforce Attachment data classes

## Signature

```kotlin
interface AgentforceAttachment
```

## Properties

| Property         | Type                                  | Description                                  |
| ---------------- | ------------------------------------- | -------------------------------------------- |
| `attachmentData` | `AgentforceAttachment.AttachmentData` | Attachment data containing source URI and ID |
| `mimeType`       | `String?`                             | MIME type of the attachment                  |

### sourceUri Requirements

When you pass an attachment to `sendUtterance`, the SDK reads `attachmentData.sourceUri` through `ContentResolver`. The `sourceUri` must meet these requirements:

- It's a readable `content://` URI, for example from `FileProvider.getUriForFile()` or the Android photo picker.
- It isn't a `file://` URI. The SDK doesn't support `file://` URIs, such as the one that `Uri.fromFile()` returns.
- Your app holds read permission for the URI. A photo picker URI works for an immediate send with its temporary read grant. Persist access only if your app needs the URI after that grant ends.
- The MIME type of the URI is resolvable. The provider must resolve the MIME type, even when you pass the MIME type yourself.

If the SDK can't read the attachment, it skips the attachment, and the text of the message can still be sent. In SDK version 264.3 and later, the SDK reports `Attachment failed: <reason>` through the SDK logger and the `AgentforceSDK` Logcat tag. `sendUtterance` has no callback for attachment failures. Earlier versions, including 264.2.0, skip the attachment without reporting a reason.

## Methods

| Method           | Signature                                                             | Description                    |
| ---------------- | --------------------------------------------------------------------- | ------------------------------ |
| `attachmentType` | `fun attachmentType(): AgentforceAttachment.AgentforceAttachmentType` | Returns the type of attachment |

## Nested Types

### AttachmentData

```kotlin
data class AttachmentData(
    val sourceUri: Uri? = null,
    val sourceId: String? = null
)
```

### AgentforceAttachmentType

```kotlin
enum class AgentforceAttachmentType : Enum<AgentforceAttachment.AgentforceAttachmentType>
```

**Entries:**

- `Image`
- `PDF`
- `SalesforceFile`

`Image` and `PDF` are the attachment types supported for multimodal input to the AI agent. `SalesforceFile` covers files relayed through Salesforce outside of that input path, such as files a human agent shares during a conversation handoff.

## Implementations

| Class            | Description                               |
| ---------------- | ----------------------------------------- |
| `Image`          | Image attachment implementation           |
| `PDF`            | PDF attachment implementation             |
| `SalesforceFile` | Salesforce file attachment implementation |

## Related Documentation

- [AgentforceMessage](https://developer.salesforce.com/docs/ai/agentforce-mobile-sdk/references/android/agentforce-message-android.md)
- [AgentforceConversation](https://developer.salesforce.com/docs/ai/agentforce-mobile-sdk/references/agentforce-mobile-sdk/agentforce-conversation-android.md)
