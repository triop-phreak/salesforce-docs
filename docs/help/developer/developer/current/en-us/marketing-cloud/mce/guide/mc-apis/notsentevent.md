---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 28a5c45d57d08bb5b37caacc831ad9dc10a9c18fba36a8e52b39a582c5fdde0e
title: NotSentEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/notsentevent.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/notsentevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0f9ec9268f20d5ad1399ad463f57f9b27ff5cfe01a15bda81d79c7c8b41201e0
products:
  - Marketing Cloud Engagement
---
# NotSentEvent

An object that contains information about an email message that failed to send.

## Properties

| Name                              | Data Type                                      | Description                                                                                                                                                                  |
| --------------------------------- | ---------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `BatchID`                         | Int                                            | Ties triggered send sent events to other events (like clicks and opens that occur at a later date and time).                                                                 |
| `Client`                          | [ClientID](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/clientid.md) object                 | Specifies the account ownership and context of an object.                                                                                                                    |
| `CorrelationID`                   | String                                         | Identifies correlation of objects across several requests.                                                                                                                   |
| `CreatedDate`                     | DateTime                                       | The date and time when the object was created.                                                                                                                               |
| `CustomerKey`                     | String                                         | User-supplied unique identifier for an object within an object type. This property corresponds to the external key assigned to an object.                                    |
| `EventDate`                       | DateTime                                       | Date when a tracking event occurred.                                                                                                                                         |
| `EventType`                       | [EventType](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/eventtype.md) object               | The type of tracking event.                                                                                                                                                  |
| `ID`                              | Int                                            | Read-only identifier for an object. Some objects use the ObjectID property as a unique ID.                                                                                   |
| `ModifiedDate`                    | DateTime                                       | The date and time when the object was last modified.                                                                                                                         |
| `ObjectID`                        | String                                         | System-controlled, read-only text string identifier for object.                                                                                                              |
| `ObjectState`                     | String                                         | Not used.                                                                                                                                                                    |
| `Owner`                           | [Owner](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/owner.md) object                       | Describes account ownership of subscriber in an on-your-behalf account.                                                                                                      |
| `PartnerKey`                      | String                                         | Unique identifier provided by partner for an object. This property is accessible only via API.                                                                               |
| `PartnerProperties`               | Array of [APIProperty](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/apiproperty.md) objects | A collection of metadata supplied by the client and stored by the system. These properties are accessible only via API.                                                      |
| `SendID`                          | Int                                            | Contains identifier for a specific send.                                                                                                                                     |
| `SubscriberKey`                   | String                                         | Identification of a specific subscriber.                                                                                                                                     |
| `TriggeredSendDefinitionObjectID` | String                                         | Identifies the triggered send definition associated with an event. This value also appears in tracking events to allow you to tie those events to a specific triggered send. |

## Related Items

- [Supported Operations for Objects and Methods](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/supported_operations_for_objects_and_methods.md)
