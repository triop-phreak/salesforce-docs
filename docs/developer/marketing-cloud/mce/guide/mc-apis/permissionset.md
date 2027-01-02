---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: adf47c0457ed90d97326a4671d467c6364e09b6a8adb02cdf8c7766da755713a
title: PermissionSet
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/permissionset.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/permissionset.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ea597679980778a6d584fa34c609a3d522483c1a7b0ab74bb2b4b0ae2c08cb1b
products:
  - Marketing Cloud Engagement
---
# PermissionSet

Contains information about a group of related permissions.

## Properties

| Name                | Data Type                                          | Description                                                                                                                               |
| ------------------- | -------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `Client`            | [ClientID](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/clientid.md) object                     | Specifies the account ownership and context of an object.                                                                                 |
| `CorrelationID`     | String                                             | Identifies correlation of objects across several requests.                                                                                |
| `CreatedDate`       | DateTime                                           | The date and time when the object was created.                                                                                            |
| `CustomerKey`       | String                                             | User-supplied unique identifier for an object within an object type. This property corresponds to the external key assigned to an object. |
| `Description`       | String                                             | Describes and provides information regarding the object.                                                                                  |
| `ID`                | Int                                                | Read-only identifier for an object. Some objects use the ObjectID property as a unique ID.                                                |
| `IsAllowed`         | Boolean                                            | Indicates whether a permission is granted or denied to a user.                                                                            |
| `IsDenied`          | Boolean                                            | Indicates if a permission is specifically denied to a user.                                                                               |
| `ModifiedDate`      | DateTime                                           | The date and time when the object was last modified.                                                                                      |
| `Name`              | String                                             | Name of the object or property.                                                                                                           |
| `ObjectID`          | String                                             | System-controlled, read-only text string identifier for object.                                                                           |
| `ObjectState`       | String                                             | Not used.                                                                                                                                 |
| `Owner`             | [Owner](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/owner.md) object                           | Describes account ownership of subscriber in an on-your-behalf account.                                                                   |
| `PartnerKey`        | String                                             | Unique identifier provided by partner for an object. This property is accessible only via API.                                            |
| `PartnerProperties` | Array of [APIProperty](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/apiproperty.md) objects     | A collection of metadata supplied by the client and stored by the system. These properties are accessible only via API.                   |
| `Permissions`       | Array of [Permission](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/permission.md) objects       | Specifies an array of permissions.                                                                                                        |
| `PermissionSets`    | Array of [PermissionSet](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/permissionset.md) objects | Indicates permission sets applied to a Role or PermissionSet object.                                                                      |
