---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 39e9a6f050c30b076bb6dd8a0a985d2fd5ed2c4db34c59b63df95eefb35eaedf
title: Send Delivery Acknowledgments or Read Receipts
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/interaction-service-api/references/api-acknowledgment.md
canonical_url: https://developer.salesforce.com/docs/service/interaction-service-api/references/interaction-service-reference/api-acknowledgment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f755e01c54f86c3553eef50bb5f9128caf54ad945020845314be1b8174716f1f
products:
  - Service Cloud
---
# Send Delivery Acknowledgments or Read Receipts

Sends “Delivered” or “Read” acknowledgments so that reps know when outbound messages have been delivered or read by the message recipient.

This API marks a conversation entry as “Delivered” after the message reaches the message recipient or “Read” after the message recipient reads the message.

Each request can support up to 25 delivery and read acknowledgments. If the request includes multiple acknowledgments, the last message received based on the `acknowledgements.acknowledgementTimestamp` value will be marked.

This API applies to the following products:

- Bring Your Own Channel for CCaaS
- Bring Your Own Channel for Messaging

This API is available in version 62.0 and later.

## URI

`v1/acknowledgement`

## HTTP Method

POST

## Headers

{% include "../../shared/byo/interaction-service-header-application-json.md" %}

### Sample Header

```
-H $'Authorization: Bearer 00DSG000009SWby!...LN8XxeRIxGe' \
-H "content-type: application/json" \
-H "OrgId: 00DSG000009SWby" \
-H "AuthorizationContext: Partner1_ChannelDefinition1" \
-H "RequestId: a1b23c45-c06a-4784-c96c-cb95d3321bda" \
```

## Parameters

| Property Name                                                     | Type   | Description                                                                                                                                                                                                                                                                                                   | Required |
| :---------------------------------------------------------------- | :----- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | :------- |
| sender                                                            | object | An object representing a messaging participant. The participant can be a rep or end user.                                                                                                                                                                                                                     | Yes      |
| sender.appType                                                    | string | The app type used for the conversation. Set this value to **custom** to represent a custom channel.                                                                                                                                                                                                           | Yes      |
| sender.subject                                                    | string | The end user client identifier.                                                                                                                                                                                                                                                                               | Yes      |
| sender.role                                                       | string | The role within the conversation. Set this value to **EndUser**.                                                                                                                                                                                                                                              | Yes      |
| conversationIdentifier                                            | string | The unique ID for the conversation channel.                                                                                                                                                                                                                                                                   | Yes      |
| acknowledgements                                                  | string | A list of delivery acknowledgments and read receipts, sorted in chronological descending order by `acknowledgements.acknowledgementTimestamp`. Each request can support up to 25 delivery and read acknowledgments. If multiple outbound messages are sent, the rep sees the last acknowledgment in the list. | Yes      |
| acknowledgements.acknowledgementTimestamp                         | int64  | The date and time of the delivery acknowledgment or read receipt.                                                                                                                                                                                                                                             | Yes      |
| acknowledgements.acknowledgementType                              | string | The type of acknowledgment. Valid values are delivery for delivery acknowledgments, and read for read receipts.                                                                                                                                                                                               | Yes      |
| acknowledgements.acknowledgedConversationEntryIdentifier          | string | The unique identifier for the conversation entry that’s associated with the acknowledgment.                                                                                                                                                                                                                   | Yes      |
| acknowledgements.acknowledgmentCreatedConversationEntryIdentifier | string | The client-supplied unique identifier to set when storing the new acknowledgment conversation entry. This can be any UUID generated by the partner.                                                                                                                                                           | Yes      |

## Example

```json
{
  "sender" : {
    "appType" : "custom",
    "subject" : "end-user-0001",
    "role" : "EndUser"
  },
  "conversationIdentifier" : "a12b3c45-2239-453e-866c-c6db0a826f23",
  "acknowledgements" : [{
    "acknowledgementTimestamp" : "1719430624",
    "acknowledgementType" : "Read",
    "acknowledgedConversationEntryIdentifier" : "9a8bc7d6-6c56-4d9a-bd09-a7f66527bb6d",
    "acknowledgmentCreatedConversationEntryIdentifier" : "1234abc5-478c-4d4c-b1f5-fe1a300efc9d"
  },
  {
    "acknowledgementTimestamp" : "1719434324",
    "acknowledgementType" : "Delivered",
    "acknowledgedConversationEntryIdentifier" : "987a6bcd-4e6e-4327-97b8-bd5e50d4bae1",
    "acknowledgmentCreatedConversationEntryIdentifier" : "09876543-62b7-47fe-9658-dd00da0f0ba4"
  }]
}
```

## See Also

- [Interaction Service API](https://developer.salesforce.com/docs/service/interaction-service-api/guide/get-started.html)
- _GitHub_: [Interaction Service APIs](https://github.com/salesforce-misc/interaction-service-apis)
