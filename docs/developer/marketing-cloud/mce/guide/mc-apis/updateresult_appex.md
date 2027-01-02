---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f23bae6f2296482e7eb1102c17cf3bf5868d52616cfaae8c465c86317de45636
title: UpdateResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/updateresult_appex.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/updateresult_appex.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 849169757a4dfc763f6592cd447e48e6442889419662791ed4aa6a0701451751
products:
  - Marketing Cloud Engagement
---
# UpdateResult

Contains results of each object in an Update request as an array of objects. The objects are returned in the order acted upon: first in, first out. This array contains one UpdateResult object per input APIObject.

## Properties

| Name                 | Data Type                                        | Description                                                                |
| -------------------- | ------------------------------------------------ | -------------------------------------------------------------------------- |
| `ConversationID`     | String                                           | The unique ID of the initial async API call.                               |
| `ErrorCode`          | Int                                              | A code that corresponds to the type of error received for the request.     |
| `Object`             | [APIObject](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/apiobject.md) object                 | Specifies the definition of an object.                                     |
| `OrdinalID`          | Int                                              | The position of the object within an array of information.                 |
| `OverallStatusCode`  | String                                           | The overall status of a conversation.                                      |
| `ParentPropertyName` | String                                           | Deprecated.                                                                |
| `RequestID`          | String                                           | The unique ID of the initial async API call.                               |
| `RequestType`        | [RequestType](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/requesttype.md) object             | Defines a request as synchronous or asynchronous.                          |
| `ResultDetailXML`    | String                                           | Contains details of the operation result in XML format.                    |
| `ResultType`         | String                                           | Defines the result as coming from the synchronous or asynchronous API.     |
| `StatusCode`         | String                                           | The status of an async API request.                                        |
| `StatusMessage`      | String                                           | Describes the status of an API call.                                       |
| `UpdateResults`      | Array of [UpdateResult](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/updateresult.md) objects | Indicates error information associated with an update to a data extension. |
