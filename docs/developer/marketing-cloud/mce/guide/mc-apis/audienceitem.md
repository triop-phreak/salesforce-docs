---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 00948855a31f8512d00b47b1e7ac8bb67a348173df304ba9b2a94a2cfd2fe027
title: AudienceItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/audienceitem.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/audienceitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 54ecdb73b0aa9134ebfdbb183075d3e8e8f5a1ee96230ecf64a83a602dee6e33
products:
  - Marketing Cloud Engagement
---
# AudienceItem

Defines the audience that a send is directed to.

## Properties

| Name                     | Data Type                                                   | Description                                                                                                                                                                                                                              |
| ------------------------ | ----------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Client`                 | [ClientID](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/clientid.md) object                              | Specifies the account ownership and context of an object.                                                                                                                                                                                |
| `CorrelationID`          | String                                                      | Identifies correlation of objects across several requests.                                                                                                                                                                               |
| `CreatedDate`            | DateTime                                                    | The date and time when the object was created.                                                                                                                                                                                           |
| `CustomerKey`            | String                                                      | User-supplied unique identifier for an object within an object type. This property corresponds to the external key assigned to an object.                                                                                                |
| `CustomObjectID`         | String                                                      | Represents the ID of the sendable data extension used as part of a send.                                                                                                                                                                 |
| `DataSourceTypeID`       | [DataSourceTypeEnum](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/datasourcetypeenum.md)                 | Defines the data source to be used in the send. Valid values include:<ul><li>List</li><li>CustomObject</li><li>DomainExclusion</li><li>SalesForceReport</li><li>SalesForceCampaign</li><li>FilterDefinition</li><li>OptOutList</li></ul> |
| `ID`                     | Int                                                         | Read-only identifier for an object. Some objects use the ObjectID property as a unique ID.                                                                                                                                               |
| `List`                   | [List](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/list.md) object                                      | List associated with an object.                                                                                                                                                                                                          |
| `ModifiedDate`           | DateTime                                                    | The date and time when the object was last modified.                                                                                                                                                                                     |
| `ObjectID`               | String                                                      | System-controlled, read-only text string identifier for object.                                                                                                                                                                          |
| `ObjectState`            | String                                                      | Not used.                                                                                                                                                                                                                                |
| `Owner`                  | [Owner](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/owner.md) object                                    | Describes account ownership of subscriber in an on-your-behalf account.                                                                                                                                                                  |
| `PartnerKey`             | String                                                      | Unique identifier provided by partner for an object. This property is accessible only via API.                                                                                                                                           |
| `PartnerProperties`      | Array of [APIProperty](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/apiproperty.md) objects              | A collection of metadata supplied by the client and stored by the system. These properties are accessible only via API.                                                                                                                  |
| `SendDefinitionListType` | [SendDefinitionListTypeEnum](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/senddefinitionlisttypeenum.md) | Defines the type of send definition list. Valid values include:<ul><li>SourceList</li><li>ExclusionList</li><li>DomainExclusion</li><li>OptOutList</li></ul>                                                                             |

## Related Items

- [List](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/list.md)
