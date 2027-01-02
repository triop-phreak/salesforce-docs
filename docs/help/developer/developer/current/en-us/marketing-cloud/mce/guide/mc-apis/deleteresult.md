---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b40b787bf51bb1679853d8a4ab37fdea513f3dc14c3d8e2be7a2c4b230c1efe0
title: DeleteResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/deleteresult.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/deleteresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c5c80b4d30b291132aeff91e2307b67edbb76e18de2e4fe88de9edee98e23bfe
products:
  - Marketing Cloud Engagement
---
# DeleteResult

An object that contains results of each object in a `Delete` request.

The API returns objects in this response object in the same order as they appeared in the request. For each `APIObject` in the request, the API returns one `DeleteResult`.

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

## Related Items

- [Delete method](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/delete.md)
