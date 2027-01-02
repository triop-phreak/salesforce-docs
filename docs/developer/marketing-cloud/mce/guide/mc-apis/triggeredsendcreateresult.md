---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ff8eeeec1ed6a1e239511e6265c8aa8ff28fe9f4bfc2d00f595a7e059bdc4485
title: TriggeredSendCreateResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/triggeredsendcreateresult.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/triggeredsendcreateresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c1c72549e45ac131b6491efef34434eb8f49e48c5ab32198011605ca5f19ba6e
products:
  - Marketing Cloud Engagement
---
# TriggeredSendCreateResult

Contains results of each triggered send object in a Create request. The objects are returned in the order acted upon: first in, first out. This array contains one TriggeredSendCreateResult object per input triggered send object.

## Properties

| Name                 | Data Type                                                | Description                                                                                                                 |
| -------------------- | -------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| `ConversationID`     | String                                                   | The unique ID of the initial async API call. All requests that are processed as a single unit have the same ConversationID. |
| `CreateResults`      | Array of [CreateResult](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/createresult.md) objects         | Not used.                                                                                                                   |
| `ErrorCode`          | Int                                                      | A code that identifies the type of error that occurred.                                                                     |
| `NewID`              | Int                                                      | System identifier for the new object. The API returns this property after creating an object.                               |
| `NewObjectID`        | String                                                   | System identifier for the new object. The application provides this ID after an object is created.                          |
| `Object`             | [APIObject](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/apiobject.md) object                         | Specifies the definition of the object.                                                                                     |
| `OrdinalID`          | Int                                                      | Defines the position of the object in an array of information.                                                              |
| `OverallStatusCode`  | String                                                   | Represents the overall status of a conversation via asynchronous API.                                                       |
| `ParentPropertyName` | String                                                   | Deprecated.                                                                                                                 |
| `PartnerKey`         | String                                                   | A unique identifier provided by a partner for an object. This property is accessible only via API.                          |
| `RequestID`          | String                                                   | The unique ID of the initial async API call.                                                                                |
| `RequestType`        | [RequestType](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/requesttype.md) object                     | Defines whether a request uses the synchronous or asynchronous API.                                                         |
| `ResultDetailXML`    | String                                                   | Contains details of the operation result in XML format.                                                                     |
| `ResultType`         | String                                                   | Defines a result as coming from synchronous or asynchronous API.                                                            |
| `StatusCode`         | String                                                   | The status of an asynchronous API request.                                                                                  |
| `StatusMessage`      | String                                                   | Describes the status of an API call.                                                                                        |
| `SubscriberFailures` | Array of [SubscriberResult](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/subscriberresult.md) objects | Lists the subscribers that the triggered send failed for.                                                                   |
