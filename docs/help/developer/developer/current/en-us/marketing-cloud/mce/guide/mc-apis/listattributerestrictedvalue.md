---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: af58f85d7663bc98f1bac6f45008306dcfc21008cc642fefc5dbbf82377a3ac5
title: ListAttributeRestrictedValue
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/listattributerestrictedvalue.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/listattributerestrictedvalue.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 15ffeea2144437716e0f37571d34088118b269edaa44f2f1e6c4347de13bd069
products:
  - Marketing Cloud Engagement
---
# ListAttributeRestrictedValue

Defines a restricted value in a list attribute.

| Name                | Data Type                                      | Description                                                                                                                               |
| ------------------- | ---------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `Client`            | [ClientID](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/clientid.md) object                 | Specifies the account ownership and context of an object.                                                                                 |
| `CorrelationID`     | String                                         | Identifies correlation of objects across several requests.                                                                                |
| `CreatedDate`       | DateTime                                       | The date and time when the object was created.                                                                                            |
| `CustomerKey`       | String                                         | User-supplied unique identifier for an object within an object type. This property corresponds to the external key assigned to an object. |
| `Description`       | String                                         | Describes and provides information regarding the object.                                                                                  |
| `DisplayOrder`      | Int                                            | Specifies the position in which the attribute appears on the Subscriber Profile Center page.                                              |
| `ID`                | Int                                            | Read-only identifier for an object. Some objects use the ObjectID property as a unique ID.                                                |
| `IsDefault`         | Boolean                                        | Indicates whether a list attribute restricted value is the default value. A value of true indicates a default value.                      |
| `ModifiedDate`      | DateTime                                       | The date and time when the object was last modified.                                                                                      |
| `ObjectID`          | String                                         | System-controlled, read-only text string identifier for object.                                                                           |
| `ObjectState`       | String                                         | Not used.                                                                                                                                 |
| `Owner`             | [Owner](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/owner.md) object                       | Describes account ownership of subscriber in an on-your-behalf account.                                                                   |
| `PartnerKey`        | String                                         | Unique identifier provided by partner for an object. This property is accessible only via API.                                            |
| `PartnerProperties` | Array of [APIProperty](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/apiproperty.md) objects | A collection of metadata supplied by the client and stored by the system. These properties are accessible only via API.                   |
| `ValueName`         | String                                         | Indicates the name of the value.                                                                                                          |
