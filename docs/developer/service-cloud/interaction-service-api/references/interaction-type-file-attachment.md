---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0b75c127fbeea31b396fba8d65a96f705d3df07b314ba13da81f488bde64d219
title: File Attachment Interaction
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/interaction-service-api/references/interaction-type-file-attachment.md
canonical_url: https://developer.salesforce.com/docs/service/interaction-service-api/references/interaction-service-reference/interaction-type-file-attachment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d940e00afdff57102be8c518bd0c0ade156afdc0cd00e259a97391d4005c706c
products:
  - Service Cloud
---
# File Attachment Interaction

Sends an `AttachmentInteraction` interaction event from the client side to Salesforce when an end user sends a file.

This API applies to the following products:

- Bring Your Own Channel for CCaaS
- Bring Your Own Channel for Messaging

This API is available in version 61.0 and later.

When a file attachment is sent, a _“Success”_ response means the Salesforce system has received and acknowledged the request and will begin uploading the file. During this time, the Service Console displays the message, _“Uploading file…”_. To track the upload status and get the latest results, subscribe to the `MessageUpdated` outbound event.

The request accepts non-ASCII or binary files and supports the most common image, audio, and video file types.

```json
- "mimeType": "image/jpeg"
- "mimeType": "image/gif"
- "mimeType": "image/bmp"
- "mimeType": "image/png"
- "mimeType": "application/pdf"
- "mimeType": "video/3gpp2"
- "mimeType": "audio/3gpp2"
- "mimeType": "video/3gpp"
- "mimeType": "audio/3gpp"
- "mimeType": "video/mpeg"
- "mimeType": "audio/mpeg"
- "mimeType": "video/mp4"
- "mimeType": "audio/mp4"
```

Files can only be sent one at a time, and the maximum size of each file is 25 MB. The storage limit is the maximum size that your storage container allows.

## URI

`v1/interactions`

## HTTP Method

POST

## Headers

{% include "../../shared/byo/interaction-service-header-multipart-form-data.md" %}

### Sample Header

```
-H $'Authorization: Bearer 00DSG000009SWby!...LN8XxeRIxGe' \
-H "content-type: multipart/form-data" \
-H "OrgId: 00DSG000009SWby" \
-H "AuthorizationContext: Partner1_ChannelDefinition1" \
-H "RequestId: a1b23c45-c06a-4784-c96c-cb95d3321bda" \
```

## Parameters

| Property Name                | Type    | Description                                                                                                                                                                                                                                                                                                                 | Required |
| :--------------------------- | :------ | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :------- |
| to                           | string  | The channel address identifier. This is the globally unique ID for the conversation channel (`MessagingChannel.ChannelAddressIdentifier`).                                                                                                                                                                                  | Yes      |
| from                         | string  | The end user client identifier. This value comes from the partner system and can be up to 240 characters long.                                                                                                                                                                                                              | Yes      |
| interactions                 | array   | A list of interactions that are initiated by a messaging or voice rep or end user.                                                                                                                                                                                                                                          | Yes      |
| interactions.timestamp       | boolean | The date and time when the interaction was received by the Salesforce server.                                                                                                                                                                                                                                               | Yes      |
| interactions.interactionType | string  | The type of interaction. Possible values include: <br>- **EntryInteraction** to represent the type of interaction, such as an inbound message, a message sent failure, or a typing start or stop indicator. <br>- **AttachmentInteraction** to represent a file attachment that comes within the inbound messaging request. | Yes      |
| interactions.id              | string  | The unique ID for the interaction.                                                                                                                                                                                                                                                                                          | Yes      |
| interactions.attachmentIndex | integer | The zero-based index value of the file in the list of attachments for the interaction. Only one file per interaction is allowed, so set this value to **0** (zero).                                                                                                                                                         | Yes      |
| interactions.contentLength   | integer | The size of the file data measured in bytes. Specify the correct file size to ensure the file attachment uploads properly.                                                                                                                                                                                                  | Yes      |
| interactions.text            | string  | The text, if any, that's sent with the file.                                                                                                                                                                                                                                                                                | No       |

## Example

```json
{
  "to": "a12bc345-1303-44c2-866c-f30d546b58de",
  "from": "end-user-0001",
  "interactions": [{
    "timestamp": 1615454544,
    "interactionType": "AttachmentInteraction",
    "id": "8432240c-81c7-492c-baf4-2e4cf0995610",
    "attachmentIndex": 0,
    "contentLength": 10000,
    "text": "This is the picture."
  }]
}
```

## See Also

- _GitHub_: [Interaction Service APIs](https://github.com/salesforce-misc/interaction-service-apis)
