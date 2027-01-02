---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7d083d84b29bbd973d5cea47eb2035925a56b8bc2f5b3d5a1db5a2176ce68cb3
title: PerformResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/performresult.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/performresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a14421f26020e902579dd3bf47e736d35c1ae9dafbd0a9a3add85f78f6a3dcae
products:
  - Marketing Cloud Engagement
---
# PerformResult

Contains the results of a Perform call.

## Properties

| Name                | Data Type                            | Description                                                                                                         |
| ------------------- | ------------------------------------ | ------------------------------------------------------------------------------------------------------------------- |
| `ConversationID`    | String                               | Unique ID of initial async API call. All requests that are processed as a single unit have the same ConversationID. |
| `ErrorCode`         | Int                                  | Identifies the error of an API request via a numeric code.                                                          |
| `Object`            | [APIObject](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/apiobject.md) object     | Specifies definition of object.                                                                                     |
| `OrdinalID`         | Int                                  | Defines position of object within an array of information.                                                          |
| `OverallStatusCode` | String                               | Represents overall status of conversation via async API.                                                            |
| `RequestID`         | String                               | Unique ID of initial async API call.                                                                                |
| `RequestType`       | [RequestType](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/requesttype.md) object | Defines request as synchronous or asynchronous API.                                                                 |
| `ResultDetailXML`   | String                               | Contains details of operation result in XML format.                                                                 |
| `ResultType`        | String                               | Defines result as coming from synchronous or asynchronous API.                                                      |
| `StatusCode`        | String                               | Status of async API request.                                                                                        |
| `StatusMessage`     | String                               | Describes the status of an API call.                                                                                |
| `Task`              | [TaskResult](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/taskresult.md) object   | Identifier of scheduled task as part of results.                                                                    |
