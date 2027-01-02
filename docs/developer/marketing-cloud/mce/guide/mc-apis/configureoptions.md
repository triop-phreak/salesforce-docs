---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b9ba897a5b939e389f72d4b3fc374f084a712714fbe98b5082efd938d1c892f7
title: ConfigureOptions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/configureoptions.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/configureoptions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0f15abf424c0fa36e52136adf57b072c7d68901bfe8adb22d872b8d8f608557a
products:
  - Marketing Cloud Engagement
---
# ConfigureOptions

An object that contains options for asynchronous requests that use the `Configure` method.

## Properties

| Name                    | Data Type                                          | Description                                                                                                                                                                                                                                                                                  |
| ----------------------- | -------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `CallsInConversation`   | Integer                                            | The number of calls that must be received before the asynchronous API begins processing the conversation.                                                                                                                                                                                    |
| `Client`                | [ClientID](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/clientid.md) object                     | Specifies the account ownership and context of an object.                                                                                                                                                                                                                                    |
| `ConversationID`        | String                                             | Unique ID of initial async API call. All requests that are processed as a single unit have the same `ConversationID`.                                                                                                                                                                        |
| `Priority`              | String                                             | Defines the priority for a triggered send.                                                                                                                                                                                                                                                   |
| `QueuePriority`         | [Priority](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/priority.md) object                     | Defines the priority for asynchronous sends. Accepted values are `High`, `Medium`, and `Low`. The default value is `Medium`.                                                                                                                                                                 |
| `RequestExpirationTime` | String                                             | The date and time when the asynchronous API request expires. Specify the value in ISO 8601 format with UTC time or with a timezone offset. When you specify both `RequestExpirationTime` and `ScheduledTime` in a request, the `RequestExpirationTime` must occur after the `ScheduledTime`. |
| `RequestType`           | [RequestType](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/requesttype.md) object               | The type of request. Possible values are `synchronous` and `asynchronous`.                                                                                                                                                                                                                   |
| `SaveOptions`           | Array of [SaveOption](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/saveoption.md) objects       | Specifies how information is overwritten.                                                                                                                                                                                                                                                    |
| `ScheduledTime`         | String                                             | The date and time at which the request must be processed. Specify the value in ISO 8601 format with UTC time or a timezone offset. The specified time can be up to 30 days in the future.                                                                                                    |
| `SendResponseTo`        | Array of [AsyncResponse](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/asyncresponse.md) objects | Defines how responses are returned and under what conditions.                                                                                                                                                                                                                                |
| `SequenceCode`          | Integer                                            | Specifies the processing sequence of a multi-step conversation. This optional property requires the use of `ConversationID`.                                                                                                                                                                 |

## Related Items

- [Configure method](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/configure.md)
