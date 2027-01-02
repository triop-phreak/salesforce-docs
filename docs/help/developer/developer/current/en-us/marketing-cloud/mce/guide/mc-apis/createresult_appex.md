---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 50dc9c1931a2920abe72a0e439961dada15bbed680307164428b6f1bac082df5
title: CreateResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/createresult_appex.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/createresult_appex.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bfc8a0664c7949a2de4b453847791920850e7e466d4fd1b65e9e919b45ea11eb
products:
  - Marketing Cloud Engagement
---
# CreateResult

Contains results of each object in a Create request. The API returns objects in the same order it created them in, with `CreateResult` object for each `APIObject` in the request.

| Name                 | Data Type                                        | Description                                                                                    |
| -------------------- | ------------------------------------------------ | ---------------------------------------------------------------------------------------------- |
| `ConversationID`     | String                                           | Unique ID of initial async API call.                                                           |
| `CreateResults`      | Array of [CreateResult](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/createresult.md) objects | Not used.                                                                                      |
| `ErrorCode`          | Int                                              | Identifies the error of an API request.                                                        |
| `NewID`              | Int                                              | System identifier for new object.                                                              |
| `NewObjectID`        | String                                           | System identifier for new object.                                                              |
| `Object`             | [APIObject](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/apiobject.md) object                 | Specifies definition of object.                                                                |
| `OrdinalID`          | Int                                              | Defines position of object within an array of information.                                     |
| `OverallStatusCode`  | String                                           | Represents overall status of conversation via async API.                                       |
| `ParentPropertyName` | String                                           | Deprecated.                                                                                    |
| `PartnerKey`         | String                                           | Unique identifier provided by partner for an object. This property is accessible only via API. |
| `RequestID`          | String                                           | Unique ID of initial async API call.                                                           |
| `RequestType`        | [RequestType](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/requesttype.md) object             | Defines request as synchronous or asynchronous API.                                            |
| `ResultDetailXML`    | String                                           | Contains details of operation result in XML format.                                            |
| `ResultType`         | String                                           | Defines result as coming from synchronous or asynchronous API.                                 |
| `StatusCode`         | String                                           | Status of async API request.StatusMessage.                                                     |
| `StatusMessage`      | String                                           | Describes the status of an API call.                                                           |
