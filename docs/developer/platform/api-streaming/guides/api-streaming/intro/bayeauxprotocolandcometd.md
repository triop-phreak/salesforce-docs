---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aeb741675f3249498319f07870ea153480fef757aee2a0d3b3006689817057ad
title: Bayeux Protocol, CometD, and Long Polling
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-streaming/guides/api-streaming/intro/bayeauxprotocolandcometd.md
canonical_url: https://developer.salesforce.com/docs/platform/api-streaming/guide/bayeauxprotocolandcometd.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 40d62231700d05e2c35b8c69c25a9522436d3f1307c592811f86899de1fd7217
products:
  - Salesforce Platform
---

# Bayeux Protocol, CometD, and Long Polling

Streaming API uses the Bayeux protocol and CometD for long polling.

-   Bayeux is a protocol for transporting asynchronous messages, primarily over HTTP.
-   CometD is a scalable HTTP-based event routing bus that uses an AJAX push technology pattern known as Comet. It implements the Bayeux protocol.
-   Long polling, also called Comet programming, allows emulation of an information push from a server to a client. Similar to a normal poll, the client connects and requests information from the server. However, instead of sending an empty response if information isn't available, the server holds the request and waits until information is available (an event occurs). The server then sends a complete response to the client. The client then immediately re-requests information. The client continually maintains a connection to the server, so it’s always waiting to receive a response. In the case of server timeouts, the client connects again and starts over.

If you’re not familiar with long polling, Bayeux, or CometD, review the [CometD documentation](https://docs.cometd.org/).

Streaming API supports the following CometD methods:

|Method|Description|
|------|-----------|
|`connect`|The client connects to the server.|
|`disconnect`|The client disconnects from the server.|
|`handshake`|The client performs a handshake with the server and establishes a long polling connection.|
|`subscribe`|The client subscribes to a channel defined by a PushTopic. After the client subscribes, it can receive messages from that channel. You must successfully call the `handshake` method before you can subscribe to a channel.|
|`unsubscribe`|The client unsubscribes from a channel.|

