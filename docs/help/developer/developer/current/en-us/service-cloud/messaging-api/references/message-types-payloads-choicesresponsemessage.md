---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 177b58345989d4a0821d863c4fc2f2cb0f74443910878398b22873368502a83b
title: ChoicesResponseMessage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/messaging-api/references/message-types-payloads-choicesresponsemessage.md
canonical_url: https://developer.salesforce.com/docs/service/messaging-api/references/about/message-types-payloads-choicesresponsemessage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e67d32fdf17ff559353d3d5c8832c4395546a98f8c371d3a50e02e9206ec3644
products:
  - Digital Engagement
---
# ChoicesResponseMessage

The ChoicesResponseMessage message type supports the Selections format type. See [Format Types](https://developer.salesforce.com/docs/service/messaging-api/references/about/message-types-format-types.md#format-types) for a list of supported message types and the format types they support.

## Selections

```json
{
    "entryType": "Message",
    "id": "7d09f726-4a11-4f80-b9a1-c00d9848d463",
    "abstractMessage": {
        "messageType": "ChoicesResponseMessage",
        "inReplyToMessageId": "3bc957a5-e9e5-4ae9-a429-37b3779f2735",
        "id": "7d09f726-4a11-4f80-b9a1-c00d9848d463",
        "references": null,
        "choicesResponse": {
            "formatType": "Selections",
            "selectedOptions": [
                {
                    "optionTitle": null,
                    "optionIdentifier": "fe5554ff-12cf-472d-811b-88d887000f9b",
                    "optionId": null
                }
            ]
        }
    },
    "messageReason": null
}
```
