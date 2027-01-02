---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 29083eb9cad57be7c7cbf2e7c940d31db8c4764062f89f2eaf0ce4a11341a28c
title: PlatformApplicationPackage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/platformapplicationpackage.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/platformapplicationpackage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e78fb47c4d94b3ca9af88cab047c2dc17d61b607520163626fe17b0adbe7f313
products:
  - Marketing Cloud Engagement
---
# PlatformApplicationPackage

An object that represents an installed package in Marketing Cloud Engagement.

## Properties

| Name                    | Data Type                                                | Description                                                                                                                               |
| ----------------------- | -------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `Client`                | [ClientID](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/clientid.md) object                           | Specifies the account ownership and context of an object.                                                                                 |
| `CorrelationID`         | String                                                   | Identifies correlation of objects across several requests.                                                                                |
| `CreatedDate`           | DateTime                                                 | The date and time when the object was created.                                                                                            |
| `CustomerKey`           | String                                                   | User-supplied unique identifier for an object within an object type. This property corresponds to the external key assigned to an object. |
| `DeveloperVersion`      | String                                                   | Not used.                                                                                                                                 |
| `ID`                    | Int                                                      | Read-only identifier for an object. Some objects use the ObjectID property as a unique ID.                                                |
| `IsUpgrade`             | Boolean                                                  | Not used.                                                                                                                                 |
| `ModifiedDate`          | DateTime                                                 | The date and time when the object was last modified.                                                                                      |
| `ObjectID`              | String                                                   | System-controlled, read-only text string identifier for object.                                                                           |
| `ObjectState`           | String                                                   | Not used.                                                                                                                                 |
| `Owner`                 | [Owner](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/owner.md) object                                 | Describes account ownership of subscriber in an on-your-behalf account.                                                                   |
| `PartnerKey`            | String                                                   | Unique identifier provided by partner for an object. This property is accessible only via API.                                            |
| `PartnerProperties`     | Array of [APIProperty](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/apiproperty.md) objects           | A collection of metadata supplied by the client and stored by the system. These properties are accessible only via API.                   |
| `ResourceSpecification` | [ResourceSpecification](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/resourcespecification.md) object | Not used.                                                                                                                                 |
| `SigningKey`            | [PublicKeyManagement](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/publickeymanagement.md) object     | Not used.                                                                                                                                 |

## Related Items

- [Supported Operations for Objects and Methods](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/supported_operations_for_objects_and_methods.md)
