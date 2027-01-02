---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 19d72617c5c9c24253d544ddb66d4a91ddffb346694d01efb169547b049b1e3f
title: Subscribe to Platform Event Notifications with CometD
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/platform-events/guides/platform-events/platform-events-subscribe-cometd.md
canonical_url: https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-subscribe-cometd.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0563482fbb9a14c9c6e11ee3d23c8d28b92c1ea79d80de9778049c1c7711120d
products:
  - Salesforce Platform
---

# Subscribe to Platform Event Notifications with CometD

Use CometD to subscribe to platform events in an external client.

**important:** Pub/Sub API is newer than the CometD-based Streaming API. You can use Pub/Sub API to publish and subscribe to platform events and change data capture events. Based on gRPC API and HTTP/2, Pub/Sub API efficiently publishes and delivers binary event messages and supports multiple programming languages. For more information about Pub/Sub API, see [Subscribe to Platform Event Notifications with Pub/Sub API](https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-subscribe-pubsub-api.md).

Salesforce sends platform events to CometD clients sequentially in the order they’re received. The order of event notifications is based on the replay ID of events. A CometD client can receive a batch of events at once. The number of event messages in a batch can vary. If the client uses a buffer for the received events, ensure that the buffer size is large enough to hold all event messages in the batch. The buffer size needed depends on the publishing rate and the event message size. At a minimum, set the buffer size to 10 MB, and adjust it higher if needed.

The process of subscribing to platform event notifications through CometD is similar to subscribing to PushTopics or generic events. The only difference is the channel name. The platform event channel name is case-sensitive and is in the following format.

```nolang
/event/Event_Name__e
```

To subscribe to a custom channel, use this format.

```nolang
/event/Channel_Name__chn
```

Use this CometD endpoint with the API version appended to it.

```nolang
/cometd/68.0
```


## Example

If you have a platform event named `Low Ink`, provide this channel name when subscribing.

```nolang
/event/Low_Ink__e
```

The message of a delivered platform event looks similar to the following example for `Low Ink` events.

```nolang
{
  "data": {
    "schema": "dffQ2QLzDNHqwB8_sHMxdA", 
    "payload": {
      "CreatedDate": "2017-04-09T18:31:40.517Z", 
      "CreatedById": "005D0000001cSZs", 
      "Printer_Model__c": "XZO-5", 
      "Serial_Number__c": "12345", 
      "Ink_Percentage__c": 0.2
    }, 
    "event": {
      "EventUuid": "2ec0e371-1395-457f-9275-be1b527a72f7",
      "replayId": 2
    }
  }, 
  "channel": "/event/Low_Ink__e"
}
```

The `schema` field in the event message contains the ID of the platform event schema. The schema is versioned—when the schema changes, the schema ID changes as well. For more information about retrieving the event schema, see [Get the Event Schema](https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-event-schema.md).

Add custom logic to your client to perform some operations after a platform event notification is received. For example, the client can create a request to order a new cartridge for this printer model.

**See Also**  


-   [*Streaming API Developer Guide*: Message Durability](https://developer.salesforce.com/docs/atlas.en-us.api_streaming.meta/api_streaming/using_streaming_api_durability.htm)
-   [CometD](https://cometd.org/)
-   [Pub/Sub API Developer Guide](https://developer.salesforce.com/docs/platform/pub-sub-api/guide/intro.html)
-   [Considerations for Publishing and Subscribing to Platform Events with Apex and APIs](https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-api-considerations.md)

