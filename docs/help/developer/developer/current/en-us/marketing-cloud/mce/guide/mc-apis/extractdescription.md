---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6ff16b37fb5f8ca6534e53b3faec1537bb005a743cd1e84aeebbaef206414c1f
title: ExtractDescription
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/extractdescription.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/extractdescription.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a63183248bfcd86d91d519fa3ae9e8c2cb69d4a87e629c93c2474bef4d53aef8
products:
  - Marketing Cloud Engagement
---
# ExtractDescription

An object that describes a specific data extract.

## Properties

| Name                | Data Type                                                                      | Description                                                                                                                               |
| ------------------- | ------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `Client`            | [ClientID](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/clientid.md) object                                                 | Specifies the account ownership and context of an object.                                                                                 |
| `ConfigurationPage` | String                                                                         | The page displayed so that the user can configure the parameters to use when executing a data extract.                                    |
| `CorrelationID`     | String                                                                         | Identifies correlation of objects across several requests.                                                                                |
| `CreatedDate`       | DateTime                                                                       | The date and time when the object was created.                                                                                            |
| `CustomerKey`       | String                                                                         | User-supplied unique identifier for an object within an object type. This property corresponds to the external key assigned to an object. |
| `ID`                | Int                                                                            | Read-only identifier for an object. Some objects use the ObjectID property as a unique ID.                                                |
| `ModifiedDate`      | DateTime                                                                       | The date and time when the object was last modified.                                                                                      |
| `Name`              | String                                                                         | Name of the object or property.                                                                                                           |
| `ObjectID`          | String                                                                         | System-controlled, read-only text string identifier for object.                                                                           |
| `ObjectState`       | String                                                                         | Not used.                                                                                                                                 |
| `Owner`             | [Owner](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/owner.md) object                                                       | Describes account ownership of subscriber in an on-your-behalf account.                                                                   |
| `PackageKey`        | String                                                                         | Specifies the key associated with an extract package.                                                                                     |
| `Parameters`        | Array of [ExtractParameterDescription](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/extractparameterdescription.md) objects | Container for key value pairs of parameters for objects.                                                                                  |
| `PartnerKey`        | String                                                                         | Unique identifier provided by partner for an object. This property is accessible only via API.                                            |
| `PartnerProperties` | Array of [APIProperty](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/apiproperty.md) objects                                 | A collection of metadata supplied by the client and stored by the system. These properties are accessible only via API.                   |

## Related Items

- [Extract](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/extract.md)
- [Supported Operations for Objects and Methods](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/supported_operations_for_objects_and_methods.md)
