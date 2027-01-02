---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 79f91172c2670c574879a2aebe5dfd80e692eae1a512a60ca504365e333fc0fb
title: CreateOptions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/createoptions_appex.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/createoptions_appex.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: af8b5e3f4d422d9310920a2776f16591f77c7f43148f3a344f52e3b014dc9861
products:
  - Marketing Cloud Engagement
---
# CreateOptions

Controls the upsert functionality for Send, List, and Subscriber objects using the SaveOptions parameter.

| Name                    | Data Type                                                | Description                                                                                                                                                                                                                                                                                  |
| ----------------------- | -------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `CallsInConversation`   | Integer                                                  | The number of calls that must be received before the asynchronous API begins processing the conversation.                                                                                                                                                                                    |
| `Client`                | [ClientID](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/clientid.md) object                           | Specifies the account ownership and context of an object.                                                                                                                                                                                                                                    |
| `Container`             | [ContainerID](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/containerid.md) object                     | Not used.                                                                                                                                                                                                                                                                                    |
| `ConversationID`        | String                                                   | Unique ID of initial async API call.                                                                                                                                                                                                                                                         |
| `Priority`              | String                                                   | Deprecated.                                                                                                                                                                                                                                                                                  |
| `RequestExpirationTime` | String                                                   | The date and time when the asynchronous API request expires. Specify the value in ISO 8601 format with UTC time or with a timezone offset. When you specify both `RequestExpirationTime` and `ScheduledTime` in a request, the `RequestExpirationTime` must occur after the `ScheduledTime`. |
| `RequestType`           | [RequestType](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/requesttype.md) object                     | The type of request. Possible values are `synchronous` and `asynchronous`.                                                                                                                                                                                                                   |
| `SaveOptions`           | Array of [SaveOption](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/saveoption_appex.md) objects       | Specifies how information is overwritten.                                                                                                                                                                                                                                                    |
| `ScheduledTime`         | String                                                   | The date and time at which the request must be processed. Specify the value in ISO 8601 format with UTC time or a timezone offset. The specified time can be up to 30 days in the future.                                                                                                    |
| `SendResponseTo`        | Array of [AsyncResponse](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/asyncresponse_appex.md) objects | Defines conditions for returning responses.                                                                                                                                                                                                                                                  |
| `SequenceCode`          | Integer                                                  | Specifies the processing sequence of a multi-step conversation.                                                                                                                                                                                                                              |
