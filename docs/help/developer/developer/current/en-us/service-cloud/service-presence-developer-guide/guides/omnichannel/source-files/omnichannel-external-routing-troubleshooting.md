---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e115c10004e641288e22f3ba5bccacb85c13d37c0e1d77d98cb857ff442bc974
title: Troubleshooting External Routing for Omni-Channel
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-presence-developer-guide/guides/omnichannel/source-files/omnichannel-external-routing-troubleshooting.md
canonical_url: https://developer.salesforce.com/docs/service/service-presence-developer-guide/guide/omnichannel-external-routing-troubleshooting.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a3e538401f79f33a4decd11ef386a8ce801700d4abf3c85a67bd8e7ed6c6ebb1
products:
  - Service Cloud
---

# Troubleshooting External Routing for Omni-Channel

If you encounter issues with your implementation of External Routing for Omni-Channel, try the following troubleshooting steps.

## Recover from an External Routing Adaptor Restart

When the third-party adaptor recovers from restarting, it should leverage the durability feature of the Streaming API (since version 37.0) and replay from the last successful position of the PSR topic.

Reference the following code sample in Java.

```java
// Register streaming extension
var replayExtension = new cometdReplayExtension();
replayExtension.setChannel(***<Streaming Channel to Subscribe to>***);
replayExtension.setReplay(<Event Replay Option>);
cometd.registerExtension('myReplayExtensionName', replayExtension);

```

For more information, see [Message Durability](https://developer.salesforce.com/docs/atlas.en-us.api_streaming.meta/api_streaming/using_streaming_api_durability.htm) in the *Streaming API Developer Guide*.

## Recover from a Salesforce Data Recovery Instance

An org instance can be recovered from a Salesforce data center switch. The recovery process involves downtime, so all online agents must be logged out. All states maintained by the third-party adaptor, such as agent presence, aren’t applicable and must be reset. The third-party adaptor should reinitialize as when it first subscribed to the topic.

## Test the Client Solution

You can use the Streaming API to listen to CRUD events for `UserServicePresence` and `PendingServiceRouting`. For examples, see [Code Examples](https://developer.salesforce.com/docs/atlas.en-us.api_streaming.meta/api_streaming/api_streaming_code_examples.htm) in the *Streaming API Developer Guide*.

