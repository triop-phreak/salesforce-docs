---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 86e39edf7ecce91716c547e8e3040bb6e7e178ee947234a54027237dfb8fff21
title: PrivateDomain
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/privatedomain.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/privatedomain.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a9970ad697ce59638123575da7c2d692d3d36315426a2b94f41a450cfc1254de
products:
  - Marketing Cloud Engagement
---
# PrivateDomain

An object that contains information about a private domain.

## Properties

| Name                | Data Type                                      | Description                                                                                                             |
| ------------------- | ---------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| `Client`            | [ClientID](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/clientid.md) object                 | Specifies the account ownership and context of an object.                                                               |
| `CorrelationID`     | String                                         | Identifies correlation of objects across several requests.                                                              |
| `CreatedDate`       | DateTime                                       | The date and time when the object was created.                                                                          |
| `CustomerKey`       | String                                         | User-supplied unique identifier for an object within an object type.                                                    |
| `ID`                | Int                                            | Read-only legacy identifier for an object. Not supported on all objects.                                                |
| `ModifiedDate`      | DateTime                                       | Last time object information was modified.                                                                              |
| `ObjectID`          | String                                         | System-controlled, read-only text string identifier for object.                                                         |
| `ObjectState`       | String                                         | Not used.                                                                                                               |
| `Owner`             | [Owner](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/owner.md) object                       | Describes account ownership of subscriber in an on-your-behalf account.                                                 |
| `PartnerKey`        | String                                         | Unique identifier provided by partner for an object. This property is accessible only via API.                          |
| `PartnerProperties` | Array of [APIProperty](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/apiproperty.md) objects | A collection of metadata supplied by the client and stored by the system. These properties are accessible only via API. |

## Related Items

- [Supported Operations for Objects and Methods](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/supported_operations_for_objects_and_methods.md)
