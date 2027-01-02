---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 73b39bdad80c531542e18a41326fe3623d3345166592bfaf2d8af6f7906e6d6d
title: SystemStatusResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/systemstatusresult.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/systemstatusresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4f1a6919397108a7a675320d105bebcc1c283d8e1ab89aba217aa66c0b86dd41
products:
  - Marketing Cloud Engagement
---
# SystemStatusResult

Contains the result of the GetCurrentStatus call.

## Properties

| Name                | Data Type                               | Description                                                                                                         |
| ------------------- | --------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| `ConversationID`    | String                                  | Unique ID of initial async API call. All requests that are processed as a single unit have the same ConversationID. |
| `ErrorCode`         | Int                                     | Identifies the error of an API request via a numeric code.                                                          |
| `OrdinalID`         | Int                                     | Defines position of object within an array of information.                                                          |
| `Outages`           | Array of SystemOutage objects           | Specifies an array of outages.                                                                                      |
| `OverallStatusCode` | String                                  | Represents overall status of conversation via async API.                                                            |
| `RequestID`         | String                                  | Unique ID of initial async API call.                                                                                |
| `RequestType`       | [RequestType](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/requesttype.md)           | Defines request as synchronous or asynchronous API.                                                                 |
| `ResultDetailXML`   | String                                  | Contains details of operation result in XML format.                                                                 |
| `ResultType`        | String                                  | Defines result as coming from synchronous or asynchronous API.                                                      |
| `StatusCode`        | String                                  | Status of async API request.                                                                                        |
| `StatusMessage`     | String                                  | Describes the status of an API call.                                                                                |
| `SystemStatus`      | [SystemStatusType](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/systemstatustype.md) | Indicates status of the API system. Valid values include OK, UnplannedOutage, and InMaintenance.                    |
