---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c4f17780d4e47743ada6742ce95d729342326116f4528116b43a329334ed38d6
title: MessagingVendorKind
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/messagingvendorkind.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/messagingvendorkind.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cd47d4b3e743d24f623f4a9e54ce19e310ba285a05cbfa7ade2c3c3bcf2c5784
products:
  - Marketing Cloud Engagement
---
# MessagingVendorKind

The MessagingVendorKind object is deprecated.

## Properties

| Name                 | Data Type                                      | Description                                                                                                                               |
| -------------------- | ---------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `Client`             | [ClientID](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/clientid.md) object                 | Specifies the account ownership and context of an object.                                                                                 |
| `CorrelationID`      | String                                         | Identifies correlation of objects across several requests.                                                                                |
| `CreatedDate`        | DateTime                                       | The date and time when the object was created.                                                                                            |
| `CustomerKey`        | String                                         | User-supplied unique identifier for an object within an object type. This property corresponds to the external key assigned to an object. |
| `ID`                 | Int                                            | Read-only identifier for an object. Some objects use the ObjectID property as a unique ID.                                                |
| `IsPasswordRequired` | Boolean                                        | Deprecated.                                                                                                                               |
| `IsProfileRequired`  | Boolean                                        | Deprecated.                                                                                                                               |
| `IsUsernameRequired` | Boolean                                        | Deprecated.                                                                                                                               |
| `Kind`               | String                                         | Deprecated.                                                                                                                               |
| `ModifiedDate`       | DateTime                                       | The date and time when the object was last modified.                                                                                      |
| `ObjectID`           | String                                         | System-controlled, read-only text string identifier for object.                                                                           |
| `ObjectState`        | String                                         | Not used.                                                                                                                                 |
| `Owner`              | [Owner](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/owner.md) object                       | Describes account ownership of subscriber in an on-your-behalf account.                                                                   |
| `PartnerKey`         | String                                         | Unique identifier provided by partner for an object. This property is accessible only via API.                                            |
| `PartnerProperties`  | Array of [APIProperty](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/apiproperty.md) objects | A collection of metadata supplied by the client and stored by the system. These properties are accessible only via API.                   |
| `Vendor`             | String                                         | Deprecated.                                                                                                                               |

## Related Items

- [Supported Operations for Objects and Methods](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/supported_operations_for_objects_and_methods.md)
