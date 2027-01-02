---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 603f6c93cbda7720ad0437d6b3df8c52a8a12144519b2eb264ef35a195219e8d
title: PublicKeyManagement
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/publickeymanagement.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/publickeymanagement.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 75e94b74d5ac95b093f7b37f38aa0d72c26a6a59ad9c7cfad2c6ca7fa618aad2
products:
  - Marketing Cloud Engagement
---
# PublicKeyManagement

An object that contains information about a public key.

## Properties

| Name                | Data Type                                      | Description                                                                                                             |
| ------------------- | ---------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| `Client`            | [ClientID](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/clientid.md) object                 | Specifies the account ownership and context of an object.                                                               |
| `CorrelationID`     | String                                         | Identifies correlation of objects across several requests.                                                              |
| `CreatedDate`       | DateTime                                       | The date and time when the object was created.                                                                          |
| `CustomerKey`       | String                                         | User-supplied unique identifier for an object within an object type.                                                    |
| `ID`                | Int                                            | Read-only legacy identifier for an object. Not supported on all objects.                                                |
| `Key`               | Base64Binary                                   | Specifies key associated with content area in HTML body.                                                                |
| `ModifiedDate`      | DateTime                                       | Last time object information was modified.                                                                              |
| `Name`              | String                                         | Name of the object or property.                                                                                         |
| `ObjectID`          | String                                         | System-controlled, read-only text string identifier for object.                                                         |
| `ObjectState`       | String                                         | Not used.                                                                                                               |
| `Owner`             | [Owner](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/owner.md) object                       | Describes account ownership of subscriber in an on-your-behalf account.                                                 |
| `PartnerKey`        | String                                         | Unique identifier provided by partner for an object. This property is accessible only via API.                          |
| `PartnerProperties` | Array of [APIProperty](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/apiproperty.md) objects | A collection of metadata supplied by the client and stored by the system. These properties are accessible only via API. |

## Related Items

- [Supported Operations for Objects and Methods](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/supported_operations_for_objects_and_methods.md)
