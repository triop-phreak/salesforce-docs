---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3ac55ea0198b54e7380a0c8e05973d158f475d7287c378dfb8e4f4c05202e813
title: FilterDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/filterdefinition.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/filterdefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f2c8ca0fcb67d7c5a772b09a65d7a180ce3020483a9e1c4ac199a5f9d6483f24
products:
  - Marketing Cloud Engagement
---
# FilterDefinition

Defines an audience based on specified rules in a filter. This object supports both subscriber lists and data extensions.

## Properties

| Name                | Data Type                                      | Description                                                                                                                                                                                                                                                                             |
| ------------------- | ---------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `CategoryID`        | Int                                            | Specifies the identifier of the folder containing the filter definition.                                                                                                                                                                                                                |
| `Client`            | [ClientID](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/clientid.md) object                 | Specifies the account ownership and context of an object.                                                                                                                                                                                                                               |
| `CorrelationID`     | String                                         | Identifies correlation of objects across several requests.                                                                                                                                                                                                                              |
| `CreatedDate`       | DateTime                                       | The date and time when the object was created.                                                                                                                                                                                                                                          |
| `CustomerKey`       | String                                         | User-supplied unique identifier for an object within an object type. This property corresponds to the external key assigned to an object.                                                                                                                                               |
| `DataFilter`        | [FilterPart](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/filterpart.md) object             | Filter parts for a filter definition. This property specifies the rules for the filter, although these rules can’t be specified hierarchically. You can retrieve a data filter only if it doesn’t contain a data relationship. Use Today + or Today - qualifiers only with date values. |
| `DataSource`        | [APIObject](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/apiobject.md) object               | Source of data (such as a data extension or list) referred to by API as part of a filter definition.                                                                                                                                                                                    |
| `Description`       | String                                         | Describes and provides information regarding the object.                                                                                                                                                                                                                                |
| `ID`                | Int                                            | Read-only identifier for an object. Some objects use the ObjectID property as a unique ID.                                                                                                                                                                                              |
| `ModifiedDate`      | DateTime                                       | The date and time when the object was last modified.                                                                                                                                                                                                                                    |
| `Name`              | String                                         | Name of the object or property.                                                                                                                                                                                                                                                         |
| `ObjectID`          | String                                         | System-controlled, read-only text string identifier for object.                                                                                                                                                                                                                         |
| `ObjectState`       | String                                         | Not used.                                                                                                                                                                                                                                                                               |
| `Owner`             | [Owner](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/owner.md) object                       | Describes account ownership of subscriber in an on-your-behalf account.                                                                                                                                                                                                                 |
| `PartnerKey`        | String                                         | Unique identifier provided by partner for an object. This property is accessible only via API.                                                                                                                                                                                          |
| `PartnerProperties` | Array of [APIProperty](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/apiproperty.md) objects | A collection of metadata supplied by the client and stored by the system. These properties are accessible only via API.                                                                                                                                                                 |

## Related Items

- [Supported Operations for Objects and Methods](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/supported_operations_for_objects_and_methods.md)
