---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f8692880827d5fc0db6e99fdbfc8cbe8c0624be2c9246ea427a89226284e827c
title: UpdateOptions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/updateoptions.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/updateoptions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f50adeb5f9d2da6bef5d6a401ede6e5c2b2b97fe1cbe5dc11f88647dc8886ac9
products:
  - Marketing Cloud Engagement
---
# UpdateOptions

Defines the ability to save, update, or delete data extension fields using a container. If the Container property contains an instance of `DataExtensionField`, and the value of the `Action` property is `DELETE`, the call drops any child fields. Otherwise, the call adds or updates all child fields depending upon whether they exist.

## Properties

| Name                    | Data Type                                          | Description                                                                                                                                                                                                                                                                                  |
| ----------------------- | -------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Action`                | String                                             | Defines the action to take for the specified object. Valid values are `CREATE`, `DELETE`, and `UPDATE`.                                                                                                                                                                                      |
| `CallsInConversation`   | Integer                                            | Indicates the number of calls that are part of a conversation. Processing of the conversation begins when the specified number of calls has been received. When you specify this property, you must also specify the `ConversationID` property.                                              |
| `Client`                | [ClientID](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/clientid.md) object                     | Specifies the account ownership and context of an object.                                                                                                                                                                                                                                    |
| `Container`             | [ContainerID](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/containerid.md) object               | A common base type that other types within the API are inherited from.                                                                                                                                                                                                                       |
| `ConversationID`        | String                                             | A unique ID for grouping multiple calls into a single conversation. All calls with the same ConversationID are processed as a single unit.                                                                                                                                                   |
| `Priority`              | String                                             | This property is deprecated. The API accepts requests that contain this property, but we recommend that you use the `QueuePriority` property in new API calls.                                                                                                                               |
| `QueuePriority`         | [Priority](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/priority.md) object                     | Defines the priority for asynchronous sends. Possible values: `High`, `Medium`, and `Low`. The default value is `Medium`.                                                                                                                                                                    |
| `RequestExpirationTime` | String                                             | The date and time when the asynchronous API request expires. Specify the value in ISO 8601 format with UTC time or with a timezone offset. When you specify both `RequestExpirationTime` and `ScheduledTime` in a request, the `RequestExpirationTime` must occur after the `ScheduledTime`. |
| `RequestType`           | [RequestType](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/requesttype.md) object               | The type of request. Possible values are `synchronous` and `asynchronous`.                                                                                                                                                                                                                   |
| `SaveOptions`           | Array of [SaveOption](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/saveoption.md) objects       | Specifies how information is overwritten.                                                                                                                                                                                                                                                    |
| `ScheduledTime`         | String                                             | The date and time at which the request must be processed. Specify the value in ISO 8601 format with UTC time or a timezone offset. The specified time can be up to 30 days in the future.                                                                                                    |
| `SendResponseTo`        | Array of [AsyncResponse](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/asyncresponse.md) objects | Defines how responses are returned and under what conditions. Optional.                                                                                                                                                                                                                      |
| `SequenceCode`          | Integer                                            | Specifies the processing sequence of a multi-step conversation. This optional property requires the use of ConversationID.                                                                                                                                                                   |

## Related Items

- [Asynchronous Processing](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/soap_tech_articles_asynch.md)
