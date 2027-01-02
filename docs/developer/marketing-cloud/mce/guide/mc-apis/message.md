---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1b0fb12a44b8c75e622d4c593ab9e3dba7b879b0ee0e7c1cdc672bfd453070ab
title: Message
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/message.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/message.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dbe09bcddac4680ae14cfe4fb259710ef7479481b29d6c25263114e147150a87
products:
  - Marketing Cloud Engagement
---
# Message

An object that contains information about a message.

## Properties

| Name                | Data Type                                      | Description                                                                                                                               |
| ------------------- | ---------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `Client`            | [ClientID](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/clientid.md) object                 | Specifies the account ownership and context of an object.                                                                                 |
| `CorrelationID`     | String                                         | Identifies correlation of objects across several requests.                                                                                |
| `CreatedDate`       | DateTime                                       | The date and time when the object was created.                                                                                            |
| `CustomerKey`       | String                                         | User-supplied unique identifier for an object within an object type. This property corresponds to the external key assigned to an object. |
| `ID`                | Int                                            | Read-only identifier for an object. Some objects use the ObjectID property as a unique ID.                                                |
| `ModifiedDate`      | DateTime                                       | The date and time when the object was last modified.                                                                                      |
| `ObjectID`          | String                                         | System-controlled, read-only text string identifier for object.                                                                           |
| `ObjectState`       | String                                         | Not used.                                                                                                                                 |
| `Owner`             | [Owner](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/owner.md) object                       | Describes account ownership of subscriber in an on-your-behalf account.                                                                   |
| `PartnerKey`        | String                                         | Unique identifier provided by partner for an object. This property is accessible only via API.                                            |
| `PartnerProperties` | Array of [APIProperty](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/apiproperty.md) objects | A collection of metadata supplied by the client and stored by the system. These properties are accessible only via API.                   |
| `TextBody`          | String                                         | Contains raw text body of a message.                                                                                                      |
