---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5082e2995e9355f3da3552d4f0e97e54a4d5b2f1a382cae7535f5a620f3d337a
title: Link
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/link.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/link.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1faffb3a157241fd64bd0bbca8f6757decd3580d7fba5c7c2a0b494916d763e9
products:
  - Marketing Cloud Engagement
---
# Link

An object that represents a link in a message. This object has no supported methods, but you can return some properties using the [LinkSend](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/linksend.md) object and retrieve method.

## Properties

| Name                | Data Type                                          | Description                                                                                                                               |
| ------------------- | -------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `Alias`             | String                                             | Name of link contained in message.                                                                                                        |
| `Client`            | [ClientID](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/clientid.md) object                     | Specifies the account ownership and context of an object.                                                                                 |
| `CorrelationID`     | String                                             | Identifies correlation of objects across several requests.                                                                                |
| `CreatedDate`       | DateTime                                           | The date and time when the object was created.                                                                                            |
| `CustomerKey`       | String                                             | User-supplied unique identifier for an object within an object type. This property corresponds to the external key assigned to an object. |
| `ID`                | Int                                                | Read-only identifier for an object. Some objects use the ObjectID property as a unique ID.                                                |
| `LastClicked`       | DateTime                                           | Indicates last time a link included in a message was clicked.                                                                             |
| `ModifiedDate`      | DateTime                                           | The date and time when the object was last modified.                                                                                      |
| `ObjectID`          | String                                             | System-controlled, read-only text string identifier for object.                                                                           |
| `ObjectState`       | String                                             | Not used.                                                                                                                                 |
| `Owner`             | [Owner](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/owner.md) object                           | Describes account ownership of subscriber in an on-your-behalf account.                                                                   |
| `PartnerKey`        | String                                             | Unique identifier provided by partner for an object. This property is accessible only via API.                                            |
| `PartnerProperties` | Array of [APIProperty](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/apiproperty.md) objects     | A collection of metadata supplied by the client and stored by the system. These properties are accessible only via API.                   |
| `Subscribers`       | Array of [TrackingEvent](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/trackingevent.md) objects | Indicates subscribers associated with an object.                                                                                          |
| `TotalClicks`       | Int                                                | Indicates total number of clicks on link in message.                                                                                      |
| `UniqueClicks`      | Int                                                | Indicates number of unique clicks on message.                                                                                             |
| `URL`               | String                                             | Indicates URL included in an event or configuration.                                                                                      |

## Related Items

- [LinkSend Object](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/linksend.md)
