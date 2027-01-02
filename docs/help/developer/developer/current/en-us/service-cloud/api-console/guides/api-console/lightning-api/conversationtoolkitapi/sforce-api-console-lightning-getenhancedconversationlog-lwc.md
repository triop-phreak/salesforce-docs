---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 53b84f98815d5bbafa6972dac4f9d32f72b1ea7c225519c8cf9a7daeaee96ea3
title: getEnhancedConversationLog() for LWC for Lightning Experience
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/conversationtoolkitapi/sforce-api-console-lightning-getenhancedconversationlog-lwc.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lightning-getenhancedconversationlog-lwc.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1b9ec56cdac96001a15007d0926479f6a4689bbe80d57d1f8c1af41cc528a4f2
products:
  - Service Cloud
---

# getEnhancedConversationLog() for LWC for Lightning Experience

Retrieves a full conversation log for a Messaging session. This method works only in Lightning console apps where the conversation component is rendered.

This method returns conversation entries in a Messaging session. If a conversation was closed and reopened later, the method fetches entries from the previous session and the current session, as they belong to the same conversation. Use this method to capture transcripts that might otherwise be lost during network interruptions. Supported conversation entry types include outbound messages, inbound messages, messaging components, attachments, notes (whisper messages) and events (Consult Conversation Info, End User Consent Updated, Flag Raised and Flag Lowered, Message Delivery Failed, Participant Changed, Routing Result, Session Status Changed).

**note:** This method returns conversation entries that are currently loaded in the rendered conversation component in a Lightning app page. It queries the in-memory state of the UI component and doesn't fetch the complete conversation history directly from Salesforce. Because the conversation component implements pagination with scroll-based lazy loading, this method may not fetch the complete conversation history when the conversation is more than 200 entries long.

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`recordId`|String|The ID of the record for the Messaging session.|

## Response

Returns a Promise. Success resolves to a detailed `entries` response object. The Promise is rejected if there's an error.

|Name|Type|Description|
|----|----|-----------|
|`entries`|Array of `entry` objects.|An array of entry objects containing all of the available conversation entries (messages from the conversation log).|

## `entry`

The entry object that contains a message from the conversation log.

|Name|Type|Description|
|----|----|-----------|
|`entryPayload`|Object|A JSON payload whose structure depends on the entry type. For more information, see [Conversation Entry Payload Schema](https://developer.salesforce.com/docs/service/messaging-object-model/references/messaging-object-model-conversationEntry/messaging-object-model-conversationentry.html#conversationentry-payload-schema) in the *Messaging Object Model and Data Access Guide*.|
|`identifier`|String|The ID of the conversation entry.|
|`sender`|Object|The JSON serialized payload with data that contains the participant that sent the message, including this information: <ul><li>`role`: Indicates who sent the entry (agent, end user, etc.)</li><li>`app`: Indicates the channel where the entry was sent (agent, chatbot, whatsapp, etc.)</li><li>`subject`: Specifies the ID of the sender</li></ul>|
|`senderDisplayName`|String|The name of the user who sent the message in the conversation log. This name appears exactly as it is displayed in the conversation.|
|`transcriptedTimestamp`|String|The date and time when a conversation entry was persisted in the Salesforce conversation transcript. Stored as a Unix epoch timestamp in milliseconds. This value is different from the `clientTimestamp` when the message was originally created. If `clientTimestamp` is not provided, it defaults to `transcriptedTimestamp`.|

## Example Response

```json
{
  "identifier": "eead2391-d62e-451b-bfce-188dc8b2fd72",
  "senderDisplayName": "bob",
  "sender": {
    "app": "AGENT",
    "subject": "005SG00000PciMc",
    "role": "AGENT"
  },
  "entryPayload": {
    "entryType": "Message",
    "id": "eead2391-d62e-451b-bfce-188dc8b2fd72",
    "abstractMessage": {
      "messageType": "StaticContentMessage",
      "inReplyToMessageId": null,
      "customHandlingType": null,
      "id": "eead2391-d62e-451b-bfce-188dc8b2fd72",
      "references": [],
      "contentCategory": null,
      "staticContent": {
        "formatType": "Text",
        "text": "hello",
        "citationContent": null
      }
    },
    "messageReason": null,
    "wasRevised": null
  },
  "transcriptedTimestamp": 1782923105953
}
```

## Error Codes

The Promise can be rejected in these scenarios.

|Scenario|error|error message|
|--------|-----|-------------|
|`recordId` isn't a valid Messaging Session record.|Rejected Promise|`Not a supported conversation type for record <recordId>.`|
|The conversation body component isn't rendered on the page.|Rejected Promise|`No active conversation for record <recordId>.`|

In each error message, \<recordId> is replaced with the value passed to the method.

