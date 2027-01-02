---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f197848d9dbe9ad72d0e8d92c3d99cfd2958a21cac609d7ba0cfa2f23429514a
title: Clients and Timeouts
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-streaming/guides/api-streaming/using/using-streaming-api-timeouts.md
canonical_url: https://developer.salesforce.com/docs/platform/api-streaming/guide/using-streaming-api-timeouts.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cdec8cefe2e4999fdf14ba489eefa0af277f9fa164e7d1a89fb638bb3cb8144c
products:
  - Salesforce Platform
---

# Clients and Timeouts

Streaming API imposes two timeouts, as supported in the Bayeux protocol.

## Socket timeout: 110 seconds

A client receives events (JSON-formatted HTTP responses) while it waits on a connection. If no events are generated and the client is still waiting, the connection times out after 110 seconds and the client closes the connection. Clients should reconnect before two minutes to avoid the Bayeux session timeout.

## Reconnect timeout: 40 seconds

After receiving the events, a client needs to reconnect to receive the next set of events. If the reconnection doesn't happen within 40 seconds, the server expires the subscription and the connection is closed. If this happens, the client must start again and handshake, subscribe, and connect.

Each Streaming API client logs into an instance and maintains a session. When the client handshakes, connects, or subscribes, the session timeout is restarted. A client session times out if the client doesn’t reconnect to the server within 40 seconds after receiving a response (an event, subscribe result, and so on).

Note that these timeouts apply to the Streaming API client session and not the Salesforce authentication session. If the client session times out, the authentication session remains active until the organization-specific timeout policy goes into effect.

In addition to timeouts, a client might disconnect from the channel due to network failures. For more information, see [Short Network Failures](https://docs.cometd.org/current/reference/#_short_network_failures) and [Long Network Failures or Server Failures](https://docs.cometd.org/current/reference/#_long_network_failures_or_server_failures) in the [CometD Reference Documentation](https://docs.cometd.org/current/reference/).

