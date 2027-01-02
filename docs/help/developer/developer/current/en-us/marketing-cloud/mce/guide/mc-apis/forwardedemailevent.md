---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 16ce6dc99fc768dafcad6075f7eccf6e9a295a9f786957c16ed8ead71689fa0f
title: ForwardedEmailEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/forwardedemailevent.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/forwardedemailevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c954aedbfc5da655030ab72de52009850728a75a3a9651471ee65ba592411788
products:
  - Marketing Cloud Engagement
---
# ForwardedEmailEvent

An object that contains information about a Forward To A Friend event.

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

## SOAP Envelope

```
<soapenv:Body>
<RetrieveRequestMsg xmlns="http://exacttarget.com/wsdl/partnerAPI">
  <RetrieveRequest>
  <ObjectType>ForwardedEmailEvent</ObjectType>
  <Properties>ID</Properties>
  <Properties>PartnerKey</Properties>
  <Properties>CreatedDate</Properties>
  <Properties>ModifiedDate</Properties>
  <Properties>Client.ID</Properties>
  <Properties>SendID</Properties>
  <Properties>SubscriberKey</Properties>
  <Properties>EventDate</Properties>
  <Properties>EventType</Properties>
  <Properties>TriggeredSendDefinitionObjectID</Properties>
  <Properties>BatchID</Properties>
  </RetrieveRequest>
</RetrieveRequestMsg>
</soapenv:Body>
```

## Related Items

- [Supported Operations for Objects and Methods](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/supported_operations_for_objects_and_methods.md)
