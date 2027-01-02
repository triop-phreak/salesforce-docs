---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 29987351dead30f854543536979bbbcc9ad3e2cdb169f7307f0719a30e2370ec
title: TriggeredSendExclusionList
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/triggeredsendexclusionlist.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/triggeredsendexclusionlist.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 36303f5e60258b76ba3affb3aa39e4f5ac2f0ee4552304b63bc37a0fd11de9ce
products:
  - Marketing Cloud Engagement
---
# TriggeredSendExclusionList

Contains email addresses to be excluded from triggered sends.

## Properties



| Name                     | Data Type                                                   | Description                                                                                                                                                                                                                              |
| ------------------------ | ----------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Client`                 | [ClientID](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/clientid.md)                                     | Specifies the account ownership and context of an object.                                                                                                                                                                                |
| `CorrelationID`          | String                                                      | Identifies correlation of objects across several requests.                                                                                                                                                                               |
| `CreatedDate`            | DateTime                                                    | The date and time when the object was created.                                                                                                                                                                                           |
| `CustomerKey`            | String                                                      | User-supplied unique identifier for an object within an object type. This property corresponds to the external key assigned to an object.                                                                                                |
| `CustomObjectID`         | String                                                      | Represents the ID of the sendable data extension used as part of a send.                                                                                                                                                                 |
| `DataSourceTypeID`       | [DataSourceTypeEnum](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/datasourcetypeenum.md)                 | Defines data source to be used as part of send. Valid values include:<ul><li>List</li><li>CustomObject</li><li>DomainExclusion</li><li>SalesForceReport</li><li>SalesForceCampaign</li><li>FilterDefinition</li><li>OptOutList</li></ul> |
| `ID`                     | Int                                                         | Read-only identifier for an object. Some objects use the ObjectID property as a unique ID.                                                                                                                                               |
| `List`                   | [List](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/list.md)                                             | List associated with an object.                                                                                                                                                                                                          |
| `ModifiedDate`           | DateTime                                                    | The date and time when the object was last modified.                                                                                                                                                                                     |
| `ObjectID`               | String                                                      | System-controlled, read-only text string identifier for object.                                                                                                                                                                          |
| `ObjectState`            | String                                                      | Not used.                                                                                                                                                                                                                                |
| `Owner`                  | [Owner](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/owner.md)                                           | Describes account ownership of subscriber in an on-your-behalf account.                                                                                                                                                                  |
| `PartnerKey`             | String                                                      | Unique identifier provided by partner for an object. This property is accessible only via API.                                                                                                                                           |
| `PartnerProperties`      | Array of [APIProperty](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/apiproperty.md) objects              | A collection of metadata supplied by the client and stored by the system. These properties are accessible only via API.                                                                                                                  |
| `SendDefinitionListType` | [SendDefinitionListTypeEnum](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/senddefinitionlisttypeenum.md) | Defines type of send definition list. Valid values include:<ul><li>SourceList</li><li>ExclusionList</li><li>DomainExclusion</li><li>OptOutList</li></ul>                                                                                 |
