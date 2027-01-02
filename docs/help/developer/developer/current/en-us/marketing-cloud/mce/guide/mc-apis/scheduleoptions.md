---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 20d76f8f9f08aedb827ec5f1a3c0db2d5ecf8614c609fe07153132a906ddec9c
title: ScheduleOptions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/scheduleoptions.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/scheduleoptions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a3649dc662e27997e1e7c7fcd866641e3b120bdb4007d147ec2692dbe30c70cb
products:
  - Marketing Cloud Engagement
---
# ScheduleOptions

Contains options related to scheduling activities.

| Name                    | Data Type                                | Description                                                                                                                                                                                                                                                                                  |
| ----------------------- | ---------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `CallsInConversation`   | Integer                                  | The number of calls that must be received before the asynchronous API begins processing the conversation.                                                                                                                                                                                    |
| `Client`                | [ClientID](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/clientid.md)                  | Specifies the account ownership and context of an object.                                                                                                                                                                                                                                    |
| `ConversationID`        | String                                   | Unique ID of initial async API call. All requests that are processed as a single unit have the same ConversationID.                                                                                                                                                                          |
| `Priority`              | String                                   | Defines the priority for a triggered send.                                                                                                                                                                                                                                                   |
| `QueuePriority`         | [Priority](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/priority.md)                  | Defines the priority for asynchronous sends. Accepted values: `High`, `Medium`, and `Low`. The default value is `Medium`.                                                                                                                                                                    |
| `RequestExpirationTime` | String                                   | The date and time when the asynchronous API request expires. Specify the value in ISO 8601 format with UTC time or with a timezone offset. When you specify both `RequestExpirationTime` and `ScheduledTime` in a request, the `RequestExpirationTime` must occur after the `ScheduledTime`. |
| `RequestType`           | [RequestType](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/requesttype.md)            | The type of request. Possible values are `synchronous` and `asynchronous`.                                                                                                                                                                                                                   |
| `SaveOptions`           | [SaveOption](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/saveoption.md) object       | Specifies how information is overwritten.                                                                                                                                                                                                                                                    |
| `ScheduledTime`         | String                                   | The date and time at which the request must be processed. Specify the value in ISO 8601 format with UTC time or a timezone offset. The specified time can be up to 30 days in the future.                                                                                                    |
| `SendResponseTo`        | [AsyncResponse](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/asyncresponse.md) object | Defines how responses are returned and under what conditions.                                                                                                                                                                                                                                |
| `SequenceCode`          | Integer                                  | Specifies the processing sequence of a multi-step conversation.                                                                                                                                                                                                                              |
