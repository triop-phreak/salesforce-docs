---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bc5e0308f4a343ce9252594de7dbd461bdaa27bc4eca56089aa385f0a53eef44
title: ForwardedEmailOptInEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/forwardedemailoptinevent.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/forwardedemailoptinevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8f8600948e3bfd12a755ef8ffb1e74e06b9a2219e58aeba225c5c94499a12214
products:
  - Marketing Cloud Engagement
---
# ForwardedEmailOptInEvent

The ForwardedEmailOptInEvent object specifies an opt-in event related to a Forward To A Friend event.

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
| `OptInSubscriberKey`              | String                                         | Specifies the subscriber key of a subscriber opted in via forwarded email.                                                                                                   |
| `Owner`                           | [Owner](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/owner.md) object                       | Describes account ownership of subscriber in an on-your-behalf account.                                                                                                      |
| `PartnerKey`                      | String                                         | Unique identifier provided by partner for an object. This property is accessible only via API.                                                                               |
| `PartnerProperties`               | Array of [APIProperty](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/apiproperty.md) objects | A collection of metadata supplied by the client and stored by the system. These properties are accessible only via API.                                                      |
| `SendID`                          | Int                                            | Contains identifier for a specific send.                                                                                                                                     |
| `SubscriberKey`                   | String                                         | Identification of a specific subscriber.                                                                                                                                     |
| `TriggeredSendDefinitionObjectID` | String                                         | Identifies the triggered send definition associated with an event. This value also appears in tracking events to allow you to tie those events to a specific triggered send. |

## Related Items

- [Supported Operations for Objects and Methods](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/supported_operations_for_objects_and_methods.md)
