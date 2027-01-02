---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d0081ba870485ffbd4aa90328283e426ca1978e282f2ea0210a73dfdc66ce0ff
title: DeleteOptions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/deleteoptions.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/deleteoptions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e37c23736598b2c09eefbd53f18c8ff74fe4c4a71336bea6c8cd6158cc514701
products:
  - Marketing Cloud Engagement
---
# DeleteOptions

Defines the options associated with a `Delete` request.

## Properties

| Name                    | Data Type                                          | Description                                                                                                                                                                                                                                                                                  |
| ----------------------- | -------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `CallsInConversation`   | Integer                                            | The number of calls that are part of a conversation. Requests are processed when the specified number of calls have been received. When you specify this property, you must also specify the `ConversationID` property.                                                                      |
| `Client`                | [ClientID](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/clientid.md) object                     | Specifies the account ownership and context of an object.                                                                                                                                                                                                                                    |
| `ConversationID`        | String                                             | A unique ID for grouping multiple calls into a single conversation. All calls with the same ConversationID are processed as a single unit.                                                                                                                                                   |
| `Priority`              | String                                             | This property is deprecated. The API still honors this property, but we recommend that you use the `QueuePriority` property in new API calls.                                                                                                                                                |
| `QueuePriority`         | [Priority](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/priority.md) object                     | Defines the priority for asynchronous sends. Accepted values: `High`, `Medium`, and `Low`. The default value is `Medium`.                                                                                                                                                                    |
| `RequestExpirationTime` | String                                             | The date and time when the asynchronous API request expires. Specify the value in ISO 8601 format with UTC time or with a timezone offset. When you specify both `RequestExpirationTime` and `ScheduledTime` in a request, the `RequestExpirationTime` must occur after the `ScheduledTime`. |
| `RequestType`           | [RequestType](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/requesttype.md) object               | The type of request. Possible values are `synchronous` and `asynchronous`.                                                                                                                                                                                                                   |
| `SaveOptions`           | Array of [SaveOption](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/saveoption.md) objects       | Specifies how information is overwritten.                                                                                                                                                                                                                                                    |
| `ScheduledTime`         | String                                             | The date and time at which the request must be processed. Specify the value in ISO 8601 format with UTC time or a timezone offset. The specified time can be up to 30 days in the future.                                                                                                    |
| `SendResponseTo`        | Array of [AsyncResponse](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/asyncresponse.md) objects | Defines how responses are returned and under what conditions. Optional.                                                                                                                                                                                                                      |
| `SequenceCode`          | Integer                                            | Specifies the processing sequence of a multi-step conversation. This optional property requires the use of ConversationID.                                                                                                                                                                   |

## Related Items

- [Delete method](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/delete.md)
