---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: abf64ae0f84a2444db27633512ee88c1e29dbaf05987e1de5a17eb17baf15a22
title: ContentValidationResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/contentvalidationresult.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/contentvalidationresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 79f36b6075cfc5484e7d6a44c2d192a5e4b089e038d458d1bc81a9643d9bad61
products:
  - Marketing Cloud Engagement
---
# ContentValidationResult

An object that contains results of content validation perform call.

This object is a response structure and isn’t queryable.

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

## Related Items

- [ContentValidation object](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/contentvalidation.md)
- [ContentValidationTaskResult object](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/contentvalidationtaskresult.md)
