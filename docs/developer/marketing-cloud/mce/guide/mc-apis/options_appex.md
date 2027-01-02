---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cef66144cfea8e4de7009ae666eb9452fcacf0e978c9142bbbc25ab1c677dc5e
title: Options
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/options_appex.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/options_appex.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ab3d505b824af5caab9b2305f50a6101a5ceaa0d88938612cb155bb909c35e18
products:
  - Marketing Cloud Engagement
---
# Options

The `Options` object is the base object for all options on methods, such as `Create`. Specify ClientID on this option during a call to avoid having to specify ClientID on all objects within the call.

| Name                    | Data Type                                       | Description                                                                                                                                                                                                                                                                                  |
| ----------------------- | ----------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `CallsInConversation`   | Integer                                         | The number of calls that must be received before the asynchronous API begins processing the conversation.                                                                                                                                                                                    |
| `Client`                | [ClientID](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/clientid.md) object                  | Specifies the account ownership and context of an object.                                                                                                                                                                                                                                    |
| `ConversationID`        | String                                          | Unique ID of initial async API call.                                                                                                                                                                                                                                                         |
| `Priority`              | String                                          | Deprecated.                                                                                                                                                                                                                                                                                  |
| `RequestExpirationTime` | String                                          | The date and time when the asynchronous API request expires. Specify the value in ISO 8601 format with UTC time or with a timezone offset. When you specify both `RequestExpirationTime` and `ScheduledTime` in a request, the `RequestExpirationTime` must occur after the `ScheduledTime`. |
| `RequestType`           | [RequestType](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/requesttype.md) object            | The type of request. Possible values are `synchronous` and `asynchronous`.                                                                                                                                                                                                                   |
| `SaveOptions`           | Array of [SaveOption](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/saveoption.md) objects    | Specifies how information is overwritten.                                                                                                                                                                                                                                                    |
| `ScheduledTime`         | String                                          | The date and time at which the request must be processed. Specify the value in ISO 8601 format with UTC time or a timezone offset. The specified time can be up to 30 days in the future.                                                                                                    |
| `SendResponseTo`        | Array [AsyncResponse](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/asyncresponse.md) objects | Defines how responses are returned and under what conditions.                                                                                                                                                                                                                                |
| `SequenceCode`          | Integer                                         | Specifies the processing sequence of a multi-step conversation.                                                                                                                                                                                                                              |
