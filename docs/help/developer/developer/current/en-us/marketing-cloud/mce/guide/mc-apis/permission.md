---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 87fd0765b5b6bf049a79d0c850ed1209c5bb5373a3e7c6b72564a74a7e3e56a2
title: Permission
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/permission.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/permission.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f905297fb81bf86a0f453977ab4ce0d68be5f9b5130e4cafc66c3e9ecd30c87f
products:
  - Marketing Cloud Engagement
---
# Permission

Defines a permission for a user.

## Properties

| Name                | Data Type                                      | Description                                                                                                                               |
| ------------------- | ---------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `Client`            | [ClientID](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/clientid.md) object                 | Specifies the account ownership and context of an object.                                                                                 |
| `CorrelationID`     | String                                         | Identifies correlation of objects across several requests.                                                                                |
| `CreatedDate`       | DateTime                                       | The date and time when the object was created.                                                                                            |
| `CustomerKey`       | String                                         | User-supplied unique identifier for an object within an object type. This property corresponds to the external key assigned to an object. |
| `Description`       | String                                         | Describes and provides information regarding the object.                                                                                  |
| `ID`                | Int                                            | Read-only identifier for an object. Some objects use the ObjectID property as a unique ID.                                                |
| `IsAllowed`         | Boolean                                        | Indicates whether a permission is granted or denied to a user.                                                                            |
| `IsDenied`          | Boolean                                        | Indicates if a permission is specifically denied to a user.                                                                               |
| `IsShareable`       | Boolean                                        | Indicates whether sharable permission is granted to a user.                                                                               |
| `ModifiedDate`      | DateTime                                       | The date and time when the object was last modified.                                                                                      |
| `Name`              | String                                         | Name of the object or property.                                                                                                           |
| `ObjectID`          | String                                         | System-controlled, read-only text string identifier for object.                                                                           |
| `ObjectState`       | String                                         | Not used.                                                                                                                                 |
| `ObjectType`        | String                                         | Specifies whether the object is a List, Subscriber, Email, or other type of object.                                                       |
| `Operation`         | String                                         | Describes operation that a user can perform due to a permission setting.                                                                  |
| `Owner`             | [Owner](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/owner.md) object                       | Describes account ownership of subscriber in an on-your-behalf account.                                                                   |
| `PartnerKey`        | String                                         | Unique identifier provided by partner for an object. This property is accessible only via API.                                            |
| `PartnerProperties` | Array of [APIProperty](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/apiproperty.md) objects | A collection of metadata supplied by the client and stored by the system. These properties are accessible only via API.                   |
