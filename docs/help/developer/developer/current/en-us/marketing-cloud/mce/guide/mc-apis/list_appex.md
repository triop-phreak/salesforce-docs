---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fd0ff5b5605ffd5da4e9ead13bbc4283610a7f1587ec15a73feb20959f88b46f
title: List
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/list_appex.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/list_appex.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a043b90d6ae19fd8a3c3b60fe200c091616b51294b79272d78a910ebddfae38d
products:
  - Marketing Cloud Engagement
---
# List

A list of marketing subscribers.

| Name                | Data Type                                      | Description                                                                                                             |
| ------------------- | ---------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| `Category`          | Int                                            | ID of the folder that an item is located in.                                                                            |
| `Client`            | [ClientID](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/clientid.md) object                 | Specifies the account ownership and context of an object.                                                               |
| `CorrelationID`     | String                                         | Identifies correlation of objects across several requests.                                                              |
| `CreatedDate`       | DateTime                                       | The date and time when the object was created.                                                                          |
| `CustomerKey`       | String                                         | User-supplied unique identifier for an object within an object type.                                                    |
| `Description`       | String                                         | Describes and provides information regarding the object.                                                                |
| `ID`                | Int                                            | Read-only legacy identifier for an object. Not supported on all objects.                                                |
| `ListName`          | String                                         | Name of a specific list.                                                                                                |
| `ModifiedDate`      | DateTime                                       | Last time object information was modified.                                                                              |
| `ObjectID`          | String                                         | System-controlled, read-only text string identifier for object.                                                         |
| `Owner`             | [Owner](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/owner.md) object                       | Describes account ownership of subscriber in an on-your-behalf account.                                                 |
| `PartnerKey`        | String                                         | Unique identifier provided by partner for an object. This property is accessible only via API.                          |
| `PartnerProperties` | Array of [APIProperty](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/apiproperty.md) objects | A collection of metadata supplied by the client and stored by the system. These properties are accessible only via API. |
| `Subscribers`       | Array of [Subscriber](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/subscriber.md) objects   | Indicates subscribers associated with an object.                                                                        |
| `Type`              | [ListTypeEnum](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/listtypeenum.md)                | Indicates type of specific list.                                                                                        |
