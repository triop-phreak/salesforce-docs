---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e890a45ecb666369722dce0cc3e6a3f0e4f369e6444936c650a85b1d16ce92bd
title: GlobalUnsubscribeCategory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/globalunsubscribecategory_appex.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/globalunsubscribecategory_appex.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 287184f972d5132618cabbe0c3bd7c23581efaeb30c3d961d31f222b1f101b5b
products:
  - Marketing Cloud Engagement
---
# GlobalUnsubscribeCategory

An object that represents subscription management categories.

| Name                  | Data Type                                      | Description                                                                                                             |
| --------------------- | ---------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| `Client`              | [ClientID](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/clientid.md) object                 | Specifies the account ownership and context of an object.                                                               |
| `CorrelationID`       | String                                         | Identifies correlation of objects across several requests.                                                              |
| `CreatedDate`         | DateTime                                       | The date and time when the object was created.                                                                          |
| `CustomerKey`         | String                                         | User-supplied unique identifier for an object within an object type.                                                    |
| `ID`                  | Int                                            | Read-only legacy identifier for an object. Not supported on all objects.                                                |
| `IgnorableByPartners` | Boolean                                        | Specifies if a category is seen by partners.                                                                            |
| `Ignore`              | Boolean                                        | Specifies if an account ignores the category.                                                                           |
| `ModifiedDate`        | DateTime                                       | Last time object information was modified.                                                                              |
| `Name`                | String                                         | Name of the object or property.                                                                                         |
| `ObjectID`            | String                                         | System-controlled, read-only text string identifier for object.                                                         |
| `Owner`               | [Owner](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/owner.md) object                       | Describes account ownership of subscriber in an on-your-behalf account.                                                 |
| `PartnerKey`          | String                                         | Unique identifier provided by partner for an object. This property is accessible only via API.                          |
| `PartnerProperties`   | Array of [APIProperty](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/apiproperty.md) objects | A collection of metadata supplied by the client and stored by the system. These properties are accessible only via API. |
