---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7fd627819a8f735aa37d013844e5f44484c5cc771bbb65511135c2716c2c47ac
title: FileTriggerTypeLastPull
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/filetriggertypelastpull.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/filetriggertypelastpull.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a1a6352126a86b1e27636a3d37948d956e9f26a488cd9e8f6d55bc3705c11a6d
products:
  - Marketing Cloud Engagement
---
# FileTriggerTypeLastPull

An object that tracks the last time a file was retrieved by a [file trigger](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/filetrigger.md) in Marketing Cloud Engagement.

## Properties

| Name                | Data Type                                      | Description                                                                                                                                                                                               |
| ------------------- | ---------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Client`            | [ClientID](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/clientid.md) object                 | Specifies the account ownership and context of an object.                                                                                                                                                 |
| `CorrelationID`     | String                                         | Identifies correlation of objects across several requests.                                                                                                                                                |
| `CreatedDate`       | DateTime                                       | The date and time when the object was created.                                                                                                                                                            |
| `CustomerKey`       | String                                         | User-supplied unique identifier for an object within an object type. This property corresponds to the external key assigned to an object.                                                                 |
| `ExternalReference` | String                                         | Not used.                                                                                                                                                                                                 |
| `ID`                | Int                                            | Read-only identifier for an object. Some objects use the ObjectID property as a unique ID.                                                                                                                |
| `LastPullDate`      | DateTime                                       | Not used.                                                                                                                                                                                                 |
| `ModifiedDate`      | DateTime                                       | The date and time when the object was last modified.                                                                                                                                                      |
| `ObjectID`          | String                                         | System-controlled, read-only text string identifier for object.                                                                                                                                           |
| `ObjectState`       | String                                         | Not used.                                                                                                                                                                                                 |
| `Owner`             | [Owner](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/owner.md) object                       | Describes account ownership of subscriber in an on-your-behalf account.                                                                                                                                   |
| `PartnerKey`        | String                                         | Unique identifier provided by partner for an object. This property is accessible only via API.                                                                                                            |
| `PartnerProperties` | Array of [APIProperty](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/apiproperty.md) objects | A collection of metadata supplied by the client and stored by the system. These properties are accessible only via API.                                                                                   |
| `Type`              | String                                         | Indicates type of specific list. Valid values include Public, Private, Salesforce, GlobalUnsubscribe, and Master. Indicates the type of email to send to the address. Valid values include Text and HTML. |

## Related Items

- [FileTrigger object](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/filetrigger.md)
- [Supported Operations for Objects and Methods](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/supported_operations_for_objects_and_methods.md)
