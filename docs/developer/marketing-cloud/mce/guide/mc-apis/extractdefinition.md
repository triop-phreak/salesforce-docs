---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 245dcc0173e4f76aec3d27acbb10cb4ae9e03f5f562c2d83d741440ed07c1c37
title: ExtractDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/extractdefinition.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/extractdefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9862e6fc20e178fc53fd6dc5287a663dceb85b6f9d3883b041eda4047bc2fac4
products:
  - Marketing Cloud Engagement
---
# ExtractDefinition

An object that’s used to define and execute an extract request. This object doesn’t support all extract types. Use `ExtractRequest` to handle all extract request types.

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
| `Values`            | Array of [APIProperty](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/apiproperty.md) objects                                 | Specifies values associated with an extract definition.                                                                                   |

## Related Items

- [Supported Operations for Objects and Methods](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/supported_operations_for_objects_and_methods.md)
- [ExtractRequest Object](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/executerequest.md)
