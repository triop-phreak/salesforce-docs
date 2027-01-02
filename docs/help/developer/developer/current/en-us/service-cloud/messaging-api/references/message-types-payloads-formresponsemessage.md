---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d2287b18f42e901903dfa81a66d7752ec54829e751a42940b058ef558c968988
title: FormResponseMessage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/messaging-api/references/message-types-payloads-formresponsemessage.md
canonical_url: https://developer.salesforce.com/docs/service/messaging-api/references/about/message-types-payloads-formresponsemessage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 45909d87e11af7ebaefdf40e2494bad3e915b925df928a2398a2920576b1c28c
products:
  - Digital Engagement
---
# FormResponseMessage

The FormResponseMessage message type supports the Result format type. See [Format Types](https://developer.salesforce.com/docs/service/messaging-api/references/about/message-types-format-types.md#format-types) for a list of supported message types and the format types they support.

## Inputs

```json
{
    "entryType": "Message",
    "id": "6f48075d-0cd3-4f30-8e2b-66ab65b83e83",
    "abstractMessage": {
        "messageType": "FormResponseMessage",
        "inReplyToMessageId": "ecafb70f-d25a-458b-9a56-68b9e97880a6",
        "id": "6f48075d-0cd3-4f30-8e2b-66ab65b83e83",
        "references": [
            {
                "recordId": "a00SB00000Eegy9",
                "id": "88a9702a-5888-4474-9d0c-804a7f413e53"
            }
        ],
        "formResponse": {
            "formatType": "Result",
            "result": {
                "resultType": "FormRecordsResult",
                "records": [
                    {
                        "recordReferenceId": "88a9702a-5888-4474-9d0c-804a7f413e53",
                        "resultMessage": "Secure Form created.",
                        "isCreated": true
                    }
                ]
            }
        }
    },
    "messageReason": null
}
```
