---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5640fb35e3be6e687091dff6a31da43116fe744ed8f2b5d2f08d0bd579010e4d
title: SentEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/sentevent.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/sentevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b172e315cc723776cb9516da457409cc720403bbfb4ce261677fcad7977c07b2
products:
  - Marketing Cloud Engagement
---
# SentEvent

Contains tracking data related to a send, including information about the individual subscribers who the send targeted.

## Properties

The `SentEvent` object has the properties described in this table.

| Name                              | Data Type                                        | Description                                                                                                                                                     |
| --------------------------------- | ------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `BatchID`                         | Integer                                          | An identifier that connects sends to events that occur later, such as clicks and opens.                                                                         |
| `Client.ID`                       | Integer                                          | The ID of the account that the send originated from.                                                                                                            |
| `EventDate`                       | Datetime                                         | Date when a tracking event occurred.                                                                                                                            |
| `EventType`                       | [EventType](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/eventtype.md)                        | The type of tracking event.                                                                                                                                     |
| `ListID`                          | Integer                                          | The ID of the list that the send targeted.                                                                                                                      |
| `PartnerKey`                      | String                                           | Unique identifier provided by partner for an object. This property is accessible only by using SOAP API.                                                        |
| `PartnerProperties`               | Array of [APIProperty[]](apiproperty.md) objects | A collection of metadata supplied by the client and stored by the system. These properties are accessible only via API.                                         |
| `SendID`                          | Integer                                          | A unique identifier for the send.                                                                                                                               |
| `SubscriberID`                    | Integer                                          | The ID of the subscriber that the send targeted.                                                                                                                |
| `SubscriberKey`                   | String                                           | The external key of the subscriber that the send targeted.                                                                                                      |
| `TriggeredSendDefinitionObjectID` | String                                           | Identifies the triggered send definition associated with an event. This value also appears in tracking events so that you can connect tracking events to sends. |

## See Also

- [Supported Operations for Objects and Methods](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/supported_operations_for_objects_and_methods.md)
