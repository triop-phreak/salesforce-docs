---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7daa5e8a2d5e2073875fe130e5e583759a9635a63dc2bc29cd1c9c524521510a
title: BaseMOKeyword
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/basemokeyword.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/basemokeyword.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8b4ab6c7271dc83b2c20ffe7f7a05307889366d0f9653eda158b3584d0af7ae7
products:
  - Marketing Cloud Engagement
---
# BaseMOKeyword

Defines the default opt-in keyword for an SMS messaging program.

## Properties

| Name                | Data Type                                      | Description                                                                                                                               |
| ------------------- | ---------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `Client`            | [ClientID](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/clientid.md) object                 | Specifies the account ownership and context of an object.                                                                                 |
| `CorrelationID`     | String                                         | Identifies correlation of objects across several requests.                                                                                |
| `CreatedDate`       | DateTime                                       | The date and time when the object was created.                                                                                            |
| `CustomerKey`       | String                                         | User-supplied unique identifier for an object within an object type. This property corresponds to the external key assigned to an object. |
| `ID`                | Int                                            | Read-only identifier for an object. Some objects use the ObjectID property as a unique ID.                                                |
| `IsDefaultKeyword`  | Boolean                                        | Specifies if account defaults to this SMS keyword action if no other options are available.                                               |
| `ModifiedDate`      | DateTime                                       | The date and time when the object was last modified.                                                                                      |
| `ObjectID`          | String                                         | System-controlled, read-only text string identifier for object.                                                                           |
| `ObjectState`       | String                                         | Not used.                                                                                                                                 |
| `Owner`             | [Owner](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/owner.md) object                       | Describes account ownership of subscriber in an on-your-behalf account.                                                                   |
| `PartnerKey`        | String                                         | Unique identifier provided by partner for an object. This property is accessible only via API.                                            |
| `PartnerProperties` | Array of [APIProperty](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/apiproperty.md) objects | A collection of metadata supplied by the client and stored by the system. These properties are accessible only via API.                   |

## Related Items

- [SendEmailMOKeyword](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/sendemailmokeyword.md)
