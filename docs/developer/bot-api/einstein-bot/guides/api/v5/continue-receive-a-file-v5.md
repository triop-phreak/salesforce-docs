---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f618ed3a29a4d8db1364d156efaac771168aec620c8ab1043d5a82a488246a7a
title: Receive a File From the Bot
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/bot-api/einstein-bot/guides/api/v5/continue-receive-a-file-v5.md
canonical_url: https://developer.salesforce.com/docs/service/einstein-bot-api/guide/continue-receive-a-file-v5.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4d2c6f44177a0e264e1012c7887722994e14445eab76906b9eb6ef8c86d49f18
products:
  - Salesforce Platform
---
# Receive a File From the Bot

| AVAILABLE API VERSIONS     |
| -------------------------- |
| Available in API v5.0 only |

Einstein Bots API supports sending file attachments to clients through rich content support. An enhanced bot can send a rich file with the **File** dialog. The file appears as a downloadable attachment in the client.

If your client doesn't support rich files, you can receive the file as a link in text format.

## Set Up the File Attachment in Einstein Bots

To set up a bot to send a rich file, see the [Send a File from an Enhanced Bot](https://help.salesforce.com/s/articleView?id=service.bots_service_enhanced_file.htm&type=5) Help article.

![Add a File dialog step to the bot](https://developer.salesforce.com/media/file-element.png)

## Set Up the Client to Receive File Attachments

For the client to receive file attachments, add `richContentCapabilities` with the `Attachments` format type to the initial request body when you begin the session. See [Begin a Session](https://developer.salesforce.com/docs/service/einstein-bot-api/guide/begin-a-session-v5.md).

```json
{
  ...
  "richContentCapabilities": {
    "messageTypes": [
      {
        "messageType": "StaticContentMessage",
        "formatTypes": [
          {
            "formatType": "Attachments"
          }
        ]
      }
    ]
  }
}
```

Here, `Attachments` is the rich content format type for showing the file as a downloadable button. If your client doesn’t support rich content, but the bot uses a file dialog step, you can include `richContentCapabilities` with the `formatType` set to `Text`. If you don't include `richContentCapabilities`, the bot defaults to using the `Text` format type. In this case, the bot sends the file as a link in text format.

## Receive a File Attachment

Here’s an example of a bot response that you receive when the bot sends an attachment and the client supports the `Attachments` format type. The response has the `messageDefinition` message type and `Attachments` format type. In this example, the bot sends an instruction manual file to the customer.

```json
{
  "botVersion": "0X9SG000000040P0AQ",
  "messages": [
    {
      "id": "cca6a5c3-3d0f-428c-b5c2-30b9d5a2aafd",
      "schedule": {
        "responseDelayMilliseconds": 1200
      },
      "type": "messageDefinition",
      "messageType": "StaticContentMessage",
      "staticContent": {
        "formatType": "Attachments",
        "attachments": [
          {
            "id": "469f6e68-363e-4a54-ba20-731c33311cd2",
            "mimeType": "application/pdf",
            "name": "Instruction_Manual",
            "url": "https://`YOUR_SALESFORCE_ORG`.com/file-asset-public/Instructions_manual_pdf?oid=00DSG0000001Z5N&v=1",
            "referenceId": "50e61029-8ebe-4bdf-ba89-96287b70789a"
          }
        ]
      },
      "references": [
        {
          "recordId": "068SG0000001MOH",
          "id": "50e61029-8ebe-4bdf-ba89-96287b70789a"
        }
      ]
    }
  ],
  "processedSequenceIds": [2],
  "_links": {
    "self": {
      "href": "https://runtime-api-na-west.prod.chatbots.sfdc.sh/v5.0.0/sessions/70798080-0201-4af2-8caf-7337108d04d4/messages"
    }
  }
}
```

## Receive a File as a URL

If the client supports the format type `Text` instead of `Attachments`, the bot sends the instruction manual file to the customer as a URL link.

```json
{
  "botVersion": "0X9SG000000040P0AQ",
  "messages": [
    {
      "id": "39c96c7c-9a0b-4ee1-9bc9-2ebda430b708",
      "schedule": {
        "responseDelayMilliseconds": 1200
      },
      "type": "messageDefinition",
      "messageType": "StaticContentMessage",
      "staticContent": {
        "formatType": "Text",
        "text": "https://YOUR_SALESFORCE_ORG.com/file-asset-public/Instructions_manual_pdf?oid=00DSG0000001Z5N&v=1\n"
      }
    }
  ],
  "processedSequenceIds": [2],
  "_links": {
    "self": {
      "href": "https://runtime-api-na-west.prod.chatbots.sfdc.sh/v5.0.0/sessions/fd7a232b-9d66-4ec6-bc26-0d839b4e680f/messages"
    }
  }
}
```
