---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4c8aff2f9fb7642dfff527b769c8f5dad1e61fbb87530338779870de96f6f1e3
title: ConfigureResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/configureresult.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/configureresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b37356b9c0d75097d27d76e1ae604c2b3ef9b30bc3d056cd1ec9b25c598f30dc
products:
  - Marketing Cloud Engagement
---
# ConfigureResult

An object that contains the result of a Configure call.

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

## Related Items

- [Configure method](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/configure.md)
