---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a264cc30087e7951a3eae65cac330b7e645a05bf3f6db006b146d820ed06883f
title: UserAccess
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/useraccess.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/useraccess.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 163e2a56e513e9f77ee32b95b37f8356ebe63e419c16145765d5c000455b5360
products:
  - Marketing Cloud Engagement
---
# UserAccess

To update or retrieve the UserAccess object, you must be an admin.

## Properties

| Name                | Data Type                                      | Description                                                                                                             |
| ------------------- | ---------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| `Client`            | [ClientID](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/clientid.md)                        | Specifies the account ownership and context of an object.                                                               |
| `CorrelationID`     | String                                         | Identifies correlation of objects across several requests.                                                              |
| `CreatedDate`       | DateTime                                       | The date and time when the object was created.                                                                          |
| `CustomerKey`       | String                                         | User-supplied unique identifier for an object within an object type.                                                    |
| `Delete`            | Int                                            | Indicates whether an object is deleted.                                                                                 |
| `Description`       | String                                         | Describes and provides information regarding the object.                                                                |
| `ID`                | Int                                            | Read-only legacy identifier for an object. Not supported on all objects.                                                |
| `ModifiedDate`      | DateTime                                       | Last time object information was modified.                                                                              |
| `Name`              | String                                         | Name of the object or property.                                                                                         |
| `ObjectID`          | String                                         | System-controlled, read-only text string identifier for object.                                                         |
| `ObjectState`       | String                                         | Not used.                                                                                                               |
| `Owner`             | [Owner](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/owner.md)                              | Describes account ownership of subscriber in an on-your-behalf account.                                                 |
| `PartnerKey`        | String                                         | Unique identifier provided by partner for an object. This property is accessible only via API.                          |
| `PartnerProperties` | Array of [APIProperty](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/apiproperty.md) objects | A collection of metadata supplied by the client and stored by the system. These properties are accessible only via API. |
| `Value`             | String                                         | Defines value to be used in filter or other object.                                                                     |

## Related Items

- [Supported Operations for Objects and Methods](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/supported_operations_for_objects_and_methods.md)
