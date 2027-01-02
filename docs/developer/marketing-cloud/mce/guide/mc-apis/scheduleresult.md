---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 574854aadba5a0e8855686ba21e3d57bd38fdf56db2de2c726252667e5475e76
title: ScheduleResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/scheduleresult.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/scheduleresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8ae12c67ac7a92d98f6d2ecce155b8f9933207bc58a30a2347acfe2ad7868f46
products:
  - Marketing Cloud Engagement
---
# ScheduleResult

Contains results of schedule.

## Properties

| Name                | Data Type                                   | Description                                                                                                         |
| ------------------- | ------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| `ConversationID`    | String                                      | Unique ID of initial async API call. All requests that are processed as a single unit have the same ConversationID. |
| `ErrorCode`         | Int                                         | Identifies the error of an API request via a numeric code.                                                          |
| `Object`            | [ScheduleDefinition](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/scheduledefinition.md) | Specifies definition of object.                                                                                     |
| `OrdinalID`         | Int                                         | Defines position of object within an array of information.                                                          |
| `OverallStatusCode` | String                                      | Represents overall status of conversation via async API.                                                            |
| `RequestID`         | String                                      | Unique ID of initial async API call.                                                                                |
| `RequestType`       | [RequestType](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/requesttype.md)               | Defines request as synchronous or asynchronous API.                                                                 |
| `ResultDetailXML`   | String                                      | Contains details of operation result in XML format.                                                                 |
| `ResultType`        | String                                      | Defines result as coming from synchronous or asynchronous API.                                                      |
| `StatusCode`        | String                                      | Status of async API request.                                                                                        |
| `StatusMessage`     | String                                      | Describes the status of an API call.                                                                                |
| `Task`              | [TaskResult](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/taskresult.md)                 | Identifier of scheduled task as part of results.                                                                    |
