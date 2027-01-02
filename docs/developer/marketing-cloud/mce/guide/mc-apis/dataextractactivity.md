---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c44e396f15595b68ecf658a325a64bfae88dbe3907b6919a7278c3d434a20ec8
title: DataExtractActivity
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/dataextractactivity.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/dataextractactivity.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5c9daa00c02b0c40158ffa9339dade61ca9453f8feee1b6e8bc8fffaac41907e
products:
  - Marketing Cloud Engagement
---
# DataExtractActivity

Defines the configuration of a data extract activity in Automation Studio.

To start a DataExtractActivity using the perform method, you need the **Email | Interactions | Activities | Data Extract | Start** permission.

## Properties

| Name                  | Data Type                                      | Description                                                                                                                               |
| --------------------- | ---------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `Client`              | [ClientID](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/clientid.md) object                 | Specifies the account ownership and context of an object.                                                                                 |
| `CorrelationID`       | String                                         | Identifies correlation of objects across several requests.                                                                                |
| `CreatedDate`         | DateTime                                       | The date and time when the object was created.                                                                                            |
| `CustomerKey`         | String                                         | User-supplied unique identifier for an object within an object type. This property corresponds to the external key assigned to an object. |
| `Description`         | String                                         | Describes and provides information regarding the object.                                                                                  |
| `ID`                  | Int                                            | Read-only identifier for an object. Some objects use the ObjectID property as a unique ID.                                                |
| `InteractionObjectID` | String                                         | Returns associated ID for activities within the asynchronous process of the overall conversation or program.                              |
| `Keyword`             | String                                         | Not used.                                                                                                                                 |
| `ModifiedDate`        | DateTime                                       | The date and time when the object was last modified.                                                                                      |
| `Name`                | String                                         | Name of the object or property.                                                                                                           |
| `ObjectID`            | String                                         | System-controlled, read-only text string identifier for object.                                                                           |
| `ObjectState`         | String                                         | Not used.                                                                                                                                 |
| `Owner`               | [Owner](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/owner.md) object                       | Describes account ownership of subscriber in an on-your-behalf account.                                                                   |
| `PartnerKey`          | String                                         | Unique identifier provided by partner for an object. This property is accessible only via API.                                            |
| `PartnerProperties`   | Array of [APIProperty](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/apiproperty.md) objects | A collection of metadata supplied by the client and stored by the system. These properties are accessible only via API.                   |

## Related Items

- [Supported Operations for Objects and Methods](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/supported_operations_for_objects_and_methods.md)
