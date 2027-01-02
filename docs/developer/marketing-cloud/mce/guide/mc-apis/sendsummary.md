---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 46052bd77b38a11eb594ad702c3338b0b46517fd07d9c67c0da0b512bfb504e7
title: SendSummary
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/sendsummary.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/sendsummary.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f90727b8ae5dd8821d0ea943bd4426c1bffb905471d0e580e20579d7ee227682
products:
  - Marketing Cloud Engagement
---
# SendSummary

The SendSummary object is a retrieve-only object that contains summary information about a specific send event.

## Properties

| Name                | Data Type                                      | Description                                                                                                             |
| ------------------- | ---------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| `AccountEmail`      | String                                         | Specifies email address attached to account.                                                                            |
| `AccountID`         | Int                                            | Identifier for account.                                                                                                 |
| `AccountName`       | String                                         | Name of account.                                                                                                        |
| `Client`            | [ClientID](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/clientid.md)                        | Specifies the account ownership and context of an object.                                                               |
| `CorrelationID`     | String                                         | Identifies correlation of objects across several requests.                                                              |
| `CreatedDate`       | DateTime                                       | The date and time when the object was created.                                                                          |
| `CustomerKey`       | String                                         | User-supplied unique identifier for an object within an object type.                                                    |
| `DeliveredTime`     | String                                         | Indicates the time a message was delivered.                                                                             |
| `ID`                | Int                                            | Read-only legacy identifier for an object. Not supported on all objects.                                                |
| `IsTestAccount`     | Boolean                                        | Specifies whether an account is a "Test" account.                                                                       |
| `ModifiedDate`      | DateTime                                       | Last time object information was modified.                                                                              |
| `NonTransactional`  | Int                                            | Specifies number of marketing (non-transactional) messages included as part of a send.                                  |
| `ObjectID`          | String                                         | System-controlled, read-only text string identifier for object.                                                         |
| `ObjectState`       | String                                         | Not used.                                                                                                               |
| `Owner`             | [Owner](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/owner.md)                              | Describes account ownership of subscriber in an on-your-behalf account.                                                 |
| `PartnerKey`        | String                                         | Unique identifier provided by partner for an object. This property is accessible only via API.                          |
| `PartnerProperties` | Array of [APIProperty](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/apiproperty.md) objects | A collection of metadata supplied by the client and stored by the system. These properties are accessible only via API. |
| `SendID`            | Int                                            | Contains identifier for a specific send.                                                                                |
| `TotalSent`         | Int                                            | Indicates total number of messages sent as part of a send.                                                              |
| `Transactional`     | Int                                            | Indicates number of transactional messages included in a send.                                                          |

## Related Items

- [Supported Operations for Objects and Methods](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/supported_operations_for_objects_and_methods.md)
