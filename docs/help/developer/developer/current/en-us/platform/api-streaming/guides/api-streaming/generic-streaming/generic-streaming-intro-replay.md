---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aea46eba5f6bbba043060fec5199f9fa376e908725e78f0e2c3585ed28bf507b
title: Replay Generic Streaming Events with Durable Generic Streaming
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-streaming/guides/api-streaming/generic-streaming/generic-streaming-intro-replay.md
canonical_url: https://developer.salesforce.com/docs/platform/api-streaming/guide/generic-streaming-intro-replay.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a8a2e9a98a9d1286a4ba948ff1ea7922c779dbc83041cd579e394bc741c33be4
products:
  - Salesforce Platform
---

# Replay Generic Streaming Events with Durable Generic Streaming

A client can receive generic streaming events after it subscribes to a channel and as long as the Salesforce session is active. Events sent before a client subscribes to a channel or after a subscribed client disconnects from the Salesforce session are missed. However, a client can fetch the missed events within the 24-hour retention window by using Durable Generic Streaming.

For more information about durable events, see [Message Durability](https://developer.salesforce.com/docs/platform/api-streaming/using/using-streaming-api-durability.md).

## Code Sample

See theses code samples about replaying generic streaming events.

-   [Generic Streaming Quick Start](https://developer.salesforce.com/docs/platform/api-streaming/guide/generic-streaming-quick-start.md)

