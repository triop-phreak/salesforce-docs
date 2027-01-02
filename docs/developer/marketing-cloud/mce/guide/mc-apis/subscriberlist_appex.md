---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6377cb202750e6d4c934e09066dbf2e6005dd8d419b01e76e4ccd96aaf0f8cd0
title: SubscriberList
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/subscriberlist_appex.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/subscriberlist_appex.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 40a4bee7d79a11ee1bd69cc0a568a086c84e1b6ab422eb039faa88eef506178e
products:
  - Marketing Cloud Engagement
---
# SubscriberList

Use to retrieve lists for a specific subscriber.

### Properties

| Name                | Data Type                                      | Description                                                                                                             |
| ------------------- | ---------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| `Action`            | String                                         | Defines the action to take for the specified object.                                                                    |
| `Client`            | [ClientID](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/clientid.md)                        | Specifies the account ownership and context of an object.                                                               |
| `CorrelationID`     | String                                         | Identifies correlation of objects across several requests.                                                              |
| `CreatedDate`       | DateTime                                       | The date and time when the object was created.                                                                          |
| `CustomerKey`       | String                                         | User-supplied unique identifier for an object within an object type.                                                    |
| `ID`                | Int                                            | Read-only legacy identifier for an object. Not supported on all objects.                                                |
| `List`              | [List](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/list.md)                                | List associated with an object.                                                                                         |
| `ModifiedDate`      | DateTime                                       | Last time object information was modified.                                                                              |
| `ObjectID`          | String                                         | System-controlled, read-only text string identifier for object.                                                         |
| `Owner`             | [Owner](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/owner.md)                              | Describes account ownership of subscriber in an on-your-behalf account.                                                 |
| `PartnerKey`        | String                                         | Unique identifier provided by partner for an object. This property is accessible only via API.                          |
| `PartnerProperties` | Array of [APIProperty](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/apiproperty.md) objects | A collection of metadata supplied by the client and stored by the system. These properties are accessible only via API. |
| `Status`            | [SubscriberStatus](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/subscriberstatus.md)        | Defines status of object.                                                                                               |
| `Subscriber`        | [Subscriber](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/subscriber.md)                    | Identifies subscriber used in call.                                                                                     |
