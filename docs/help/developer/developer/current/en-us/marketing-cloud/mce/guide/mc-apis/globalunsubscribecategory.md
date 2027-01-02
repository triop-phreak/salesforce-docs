---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f49aab3713a723e9d477dacfc634641fd5831d8415f9c6c8205c2e6090b59560
title: GlobalUnsubscribeCategory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/globalunsubscribecategory.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/globalunsubscribecategory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b8d44315fe4ede0872c78c27c0efe5397731a1c472b14d411714eb780bde21e1
products:
  - Marketing Cloud Engagement
---
# GlobalUnsubscribeCategory

An object that represents subscription management categories.

## Properties

| Name                  | Data Type                                      | Description                                                                                                             |
| --------------------- | ---------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| `Client`              | [ClientID](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/clientid.md) object                 | Specifies the account ownership and context of an object.                                                               |
| `CorrelationID`       | String                                         | Identifies correlation of objects across several requests.                                                              |
| `CreatedDate`         | DateTime                                       | The date and time when the object was created.                                                                          |
| `CustomerKey`         | String                                         | User-supplied unique identifier for an object within an object type.                                                    |
| `ID`                  | Int                                            | Read-only legacy identifier for an object. Not supported on all objects.                                                |
| `IgnorableByPartners` | Boolean                                        | Specifies if a category can be seen by partners.                                                                        |
| `Ignore`              | Boolean                                        | Specifies if an account ignores the category.                                                                           |
| `ModifiedDate`        | DateTime                                       | Last time object information was modified.                                                                              |
| `Name`                | String                                         | Name of the object or property.                                                                                         |
| `ObjectID`            | String                                         | System-controlled, read-only text string identifier for object.                                                         |
| `ObjectState`         | String                                         | Not used.                                                                                                               |
| `Owner`               | [Owner](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/owner.md) object                       | Describes account ownership of subscriber in an on-your-behalf account.                                                 |
| `PartnerKey`          | String                                         | Unique identifier provided by partner for an object. This property is accessible only via API.                          |
| `PartnerProperties`   | Array of [APIProperty](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/apiproperty.md) objects | A collection of metadata supplied by the client and stored by the system. These properties are accessible only via API. |

## Related Items

- [Supported Operations for Objects and Methods](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/supported_operations_for_objects_and_methods.md)
