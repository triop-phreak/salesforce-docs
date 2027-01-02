---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c2b7c161ab1176491f6d40fb393b55d123cc075e95af75c8898d404e05e8061b
title: InteractionBaseObject
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/interactionbaseobject.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/interactionbaseobject.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d1b24529ae7e2f798149a054fe95c98b80e2115cb93b35503f70028f2c4e6ce4
products:
  - Marketing Cloud Engagement
---
# InteractionBaseObject

The InteractionBaseObject object is the base class for interaction definitions.

| Name                | Data Type                                      | Description                                                                                                                               |
| ------------------- | ---------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `Client`            | [ClientID](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/clientid.md) object                 | Specifies the account ownership and context of an object.                                                                                 |
| `CorrelationID`     | String                                         | Identifies correlation of objects across several requests.                                                                                |
| `CreatedDate`       | DateTime                                       | The date and time when the object was created.                                                                                            |
| `CustomerKey`       | String                                         | User-supplied unique identifier for an object within an object type. This property corresponds to the external key assigned to an object. |
| `Description`       | String                                         | Describes and provides information regarding the object.                                                                                  |
| `ID`                | Int                                            | Read-only identifier for an object. Some objects use the ObjectID property as a unique ID.                                                |
| `Keyword`           | String                                         | Not used.                                                                                                                                 |
| `ModifiedDate`      | DateTime                                       | The date and time when the object was last modified.                                                                                      |
| `Name`              | String                                         | Name of the object or property.                                                                                                           |
| `ObjectID`          | String                                         | System-controlled, read-only text string identifier for object.                                                                           |
| `ObjectState`       | String                                         | Not used.                                                                                                                                 |
| `Owner`             | [Owner](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/owner.md) object                       | Describes account ownership of subscriber in an on-your-behalf account.                                                                   |
| `PartnerKey`        | String                                         | Unique identifier provided by partner for an object. This property is accessible only via API.                                            |
| `PartnerProperties` | Array of [APIProperty](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/apiproperty.md) objects | A collection of metadata supplied by the client and stored by the system. These properties are accessible only via API.                   |
