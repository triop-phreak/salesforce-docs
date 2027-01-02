---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 23c0a0a6a9dee02b70ca4ee27431b1b94dd94f15a8e0e9102ade36eabe90b195
title: ResultMessage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/resultmessage.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/resultmessage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5b41ebb1247bbbebc13aa28bd2f6622e6be6743cbab66b538fe522cb8db680a8
products:
  - Marketing Cloud Engagement
---
# ResultMessage

Contains the results of an asynchronous call.

## Properties

| Name                  | Data Type                                      | Description                                                                                                             |
| --------------------- | ---------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| `CallsInConversation` | Int                                            | Number of calls within an async API conversation.                                                                       |
| `Client`              | [ClientID](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/clientid.md)                        | Specifies the account ownership and context of an object.                                                               |
| `ConversationID`      | String                                         | Unique ID of initial async API call.                                                                                    |
| `CorrelationID`       | String                                         | Identifies correlation of objects across several requests.                                                              |
| `CreatedDate`         | DateTime                                       | The date and time when the object was created.                                                                          |
| `CustomerKey`         | String                                         | User-supplied unique identifier for an object within an object type.                                                    |
| `ErrorCode`           | Int                                            | Identifies the error of an API request.                                                                                 |
| `ID`                  | Int                                            | Read-only legacy identifier for an object. Not supported on all objects.                                                |
| `ModifiedDate`        | DateTime                                       | Last time object information was modified.                                                                              |
| `ObjectID`            | String                                         | System-controlled, read-only text string identifier for object.                                                         |
| `ObjectState`         | String                                         | Not used.                                                                                                               |
| `OverallStatusCode`   | String                                         | Represents overall status of conversation via async API.                                                                |
| `Owner`               | [Owner](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/owner.md)                              | Describes account ownership of subscriber in an on-your-behalf account.                                                 |
| `PartnerKey`          | String                                         | Unique identifier provided by partner for an object. This property is accessible only via API.                          |
| `PartnerProperties`   | Array of [APIProperty](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/apiproperty.md) objects | A collection of metadata supplied by the client and stored by the system. These properties are accessible only via API. |
| `RequestID`           | String                                         | Unique ID of initial async API call.                                                                                    |
| `RequestType`         | [RequestType](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/requesttype.md)                  | Defines request as synchronous or asynchronous API.                                                                     |
| `ResultDetailXML`     | String                                         | Contains details of operation result in XML format.                                                                     |
| `ResultType`          | String                                         | Defines result as coming from synchronous or asynchronous API.                                                          |
| `SequenceCode`        | Int                                            | Specifies the processing sequence of a multi-step conversation.                                                         |
| `StatusCode`          | String                                         | Status of async API request.                                                                                            |
| `StatusMessage`       | String                                         | Describes the status of an API call.                                                                                    |

## Related Items

- [Supported Operations for Objects and Methods](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/supported_operations_for_objects_and_methods.md)
