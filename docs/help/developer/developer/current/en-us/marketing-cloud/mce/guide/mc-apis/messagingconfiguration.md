---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 97155892a5f2d3c6ece662f49ccf1f204a4b7e70701847bc264d994c914d082b
title: MessagingConfiguration
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/messagingconfiguration.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/messagingconfiguration.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e4d4b068b6f9e615d2097a69631e2d1646beb3b99141e26d61078a56b2bd19b6
products:
  - Marketing Cloud Engagement
---
# MessagingConfiguration

The MessagingConfiguration object is deprecated.

## Properties

| Name                  | Data Type                                            | Description                                                                                                                                  |
| --------------------- | ---------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `CallbackUrl`         | String                                               | Deprecated.                                                                                                                                  |
| `Client`              | [ClientID](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/clientid.md) object                       | Specifies the account ownership and context of an object.                                                                                    |
| `Code`                | String                                               | Deprecated.                                                                                                                                  |
| `CorrelationID`       | String                                               | Identifies correlation of objects across several requests.                                                                                   |
| `CreatedDate`         | DateTime                                             | The date and time when the object was created.                                                                                               |
| `CustomerKey`         | String                                               | User-supplied unique identifier for an object within an object type. This property corresponds to the external key assigned to an object.    |
| `ID`                  | Int                                                  | Read-only identifier for an object. Some objects use the ObjectID property as a unique ID.                                                   |
| `IsActive`            | Boolean                                              | Specifies whether the object is active.                                                                                                      |
| `MediaTypes`          | String                                               | Deprecated.                                                                                                                                  |
| `MessagingVendorKind` | [MessagingVendorKind](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/messagingvendorkind.md) object | Deprecated.                                                                                                                                  |
| `ModifiedDate`        | DateTime                                             | The date and time when the object was last modified.                                                                                         |
| `ObjectID`            | String                                               | System-controlled, read-only text string identifier for object.                                                                              |
| `ObjectState`         | String                                               | Not used.                                                                                                                                    |
| `Owner`               | [Owner](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/owner.md) object                             | Describes account ownership of subscriber in an on-your-behalf account.                                                                      |
| `PartnerKey`          | String                                               | Unique identifier provided by partner for an object. This property is accessible only via API.                                               |
| `PartnerProperties`   | Array of [APIProperty](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/apiproperty.md) objects       | A collection of metadata supplied by the client and stored by the system. These properties are accessible only via API.                      |
| `Password`            | String                                               | Write-only password value; can’t be read (AccountUser) Deprecated (MessagingConfiguration) Reserved for future use (UsernameAuthentication). |
| `ProfileID`           | String                                               | Not used.                                                                                                                                    |
| `Url`                 | String                                               | Indicates URL included in an event or configuration.                                                                                         |
| `UserName`            | String                                               | Specifies username associated with an authentication action.                                                                                 |

## Related Items

- [Supported Operations for Objects and Methods](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/supported_operations_for_objects_and_methods.md)
