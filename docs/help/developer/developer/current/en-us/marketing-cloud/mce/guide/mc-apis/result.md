---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3a796193dce82a44c31ec1fdedd7ad8395558e9dd39f9e92e0e9f7bbaf16730d
title: Result
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/result.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/result.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9f9ef07c2e66a1d0d083de14466dcf7170a56f043c430cb29d03f1ad176df744
products:
  - Marketing Cloud Engagement
---
# Result

The Result object is the base class for all result objects.

## Properties

| Name                | Data Type                     | Description                                                                                                         |
| ------------------- | ----------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| `ConversationID`    | String                        | Unique ID of initial async API call. All requests that are processed as a single unit have the same ConversationID. |
| `ErrorCode`         | Int                           | Identifies the error of an API request via a numeric code.                                                          |
| `OrdinalID`         | Int                           | Defines position of object within an array of information.                                                          |
| `OverallStatusCode` | String                        | Represents overall status of conversation via async API.                                                            |
| `RequestID`         | String                        | Unique ID of initial async API call.                                                                                |
| `RequestType`       | [RequestType](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/requesttype.md) | Defines request as synchronous or asynchronous API.                                                                 |
| `ResultDetailXML`   | String                        | Contains details of operation result in XML format.                                                                 |
| `ResultType`        | String                        | Defines result as coming from synchronous or asynchronous API.                                                      |
| `StatusCode`        | String                        | Status of async API request. Valid values include:OKHas ErrorError.                                                 |
| `StatusMessage`     | String                        | Describes the status of an API call.                                                                                |
