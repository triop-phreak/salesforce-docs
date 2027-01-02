---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: de9df18d8898868367a495e59d6efc6fbfcb6c688697cf21d8ec3014b30a607a
title: ExtractResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/extractresult.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/extractresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4739d114601604c4dfe0d937dae01af2794af152e73b6a861bbfdc3681630e40
products:
  - Marketing Cloud Engagement
---
# ExtractResult

Contains result of an extract request. Returned information includes applicable status and error code information. You can have multiple `ExtractResult` objects returned as the result of a single call.

## Properties

| Name                | Data Type                                  | Description                                                                                                         |
| ------------------- | ------------------------------------------ | ------------------------------------------------------------------------------------------------------------------- |
| `ConversationID`    | String                                     | Unique ID of initial async API call. All requests that are processed as a single unit have the same ConversationID. |
| `ErrorCode`         | Int                                        | Identifies the error of an API request via a numeric code.                                                          |
| `OrdinalID`         | Int                                        | Defines position of object within an array of information.                                                          |
| `OverallStatusCode` | String                                     | Represents overall status of conversation via async API.                                                            |
| `Request`           | [ExtractRequest](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/extractrequest.md) object | Base objects for some types of requests.                                                                            |
| `RequestID`         | String                                     | Unique ID of initial async API call.                                                                                |
| `RequestType`       | [RequestType](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/requesttype.md) object       | Defines request as synchronous or asynchronous API.                                                                 |
| `ResultDetailXML`   | String                                     | Contains details of operation result in XML format.                                                                 |
| `ResultType`        | String                                     | Defines result as coming from synchronous or asynchronous API.                                                      |
| `StatusCode`        | String                                     | Status of async API request.                                                                                        |
| `StatusMessage`     | String                                     | Describes the status of an API call.                                                                                |
