---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 46c7879dc8d4aa2a658d011245f8599764fd52bf42b41df97dad5a8373514590
title: PrivateIP
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/privateip.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/privateip.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bbffd3ef7e428760a45cb1b1020211c1fbbb97af2ba0218e8f35afbaa5034065
products:
  - Marketing Cloud Engagement
---
# PrivateIP

An object that contains information about a private IP address for email sends.

## Properties

| Name                | Data Type                                      | Description                                                                                                             |
| ------------------- | ---------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| `Client`            | [ClientID](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/clientid.md) object                 | Specifies the account ownership and context of an object.                                                               |
| `CorrelationID`     | String                                         | Identifies correlation of objects across several requests.                                                              |
| `CreatedDate`       | DateTime                                       | The date and time when the object was created.                                                                          |
| `CustomerKey`       | String                                         | User-supplied unique identifier for an object within an object type.                                                    |
| `Description`       | String                                         | Describes and provides information regarding the object.                                                                |
| `ID`                | Int                                            | Read-only legacy identifier for an object. Not supported on all objects.                                                |
| `IPAddress`         | String                                         | The private IP address.                                                                                                 |
| `IsActive`          | Boolean                                        | Specifies whether the object is active.                                                                                 |
| `ModifiedDate`      | DateTime                                       | Last time object information was modified.                                                                              |
| `Name`              | String                                         | Name of the object or property.                                                                                         |
| `ObjectID`          | String                                         | System-controlled, read-only text string identifier for object.                                                         |
| `ObjectState`       | String                                         | Not used.                                                                                                               |
| `OrdinalID`         | Short                                          | Defines position of object within an array of information.                                                              |
| `Owner`             | [Owner](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/owner.md)                              | Describes account ownership of subscriber in an on-your-behalf account.                                                 |
| `PartnerKey`        | String                                         | Unique identifier provided by partner for an object. This property is accessible only via API.                          |
| `PartnerProperties` | Array of [APIProperty](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/apiproperty.md) objects | A collection of metadata supplied by the client and stored by the system. These properties are accessible only via API. |

## Related Items

- [Supported Operations for Objects and Methods](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/supported_operations_for_objects_and_methods.md)
