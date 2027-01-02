---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4f9b9404454285c79169f80811c797a25390ea791d47cc69d93cbfcca2215747
title: ClickEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/clickevent.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/clickevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b7c05c4aa2351911bd7799858d32ba9082afff2858aa228a5e9a75ad29d63ba5
products:
  - Marketing Cloud Engagement
---
# ClickEvent

Contains information about a click event. A click event occurs when a subscriber clicks a link in a message.

## Properties

This object includes the properties listed in this table.

| Name                              | Data Type                                      | Description                                                                                                                                                                  |
| --------------------------------- | ---------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `BatchID`                         | Int                                            | Ties triggered send sent events to other events, such as clicks and opens that occur at a later date and time.                                                               |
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
| `URL`                             | String                                         | Indicates URL included in an event or configuration.                                                                                                                         |
| `URLID`                           | Int                                            | Indicates URL ID associated with a click tracking event.                                                                                                                     |

## Related Items

- [Supported Operations for Objects and Methods](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/supported_operations_for_objects_and_methods.md)
