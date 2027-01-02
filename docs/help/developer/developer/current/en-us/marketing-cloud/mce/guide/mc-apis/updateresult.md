---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ec68f6f3ce6bda7dd3700a5c95eea2a8ef92be5dc553b7cce5ecb8ce04133fb5
title: UpdateResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/updateresult.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/updateresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: aaa0750fa9018c613396f1ec0562e817ab578a186081dc51f335aefc6b709ae9
products:
  - Marketing Cloud Engagement
---
# UpdateResult

Contains results of each object in an Update request. The objects are returned in the order acted upon: first in, first out. This array contains one UpdateResult object per input APIObject.

## Properties

| Name                 | Data Type                                        | Description                                                                                                         |
| -------------------- | ------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------- |
| `ConversationID`     | String                                           | Unique ID of initial async API call. All requests that are processed as a single unit have the same ConversationID. |
| `ErrorCode`          | Int                                              | Identifies the error of an API request via a numeric code.                                                          |
| `Object`             | [APIObject](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/apiobject.md) object                 | Specifies definition of object.                                                                                     |
| `OrdinalID`          | Int                                              | Defines position of object within an array of information.                                                          |
| `OverallStatusCode`  | String                                           | Represents overall status of conversation via async API.                                                            |
| `ParentPropertyName` | String                                           | Identifies parent node of property; populated in nested Create results. Deprecated.                                 |
| `RequestID`          | String                                           | Unique ID of initial async API call.                                                                                |
| `RequestType`        | [RequestType](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/requesttype.md) object             | Defines request as synchronous or asynchronous API.                                                                 |
| `ResultDetailXML`    | String                                           | Contains details of operation result in XML format.                                                                 |
| `ResultType`         | String                                           | Defines result as coming from synchronous or asynchronous API.                                                      |
| `StatusCode`         | String                                           | Status of async API request.                                                                                        |
| `StatusMessage`      | String                                           | Describes the status of an API call.                                                                                |
| `UpdateResults`      | Array of [UpdateResult](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/updateresult.md) objects | Indicates error information associated with an update to a data extension.                                          |
