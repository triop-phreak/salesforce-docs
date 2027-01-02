---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7c9c9214cb8fb3dbff4e724f2d648da7ca64543ddad55e22fdd1bcbebff73da1
title: pause()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/aura-platform/guides/aura/ref-jsapi/ref-jsapi-event-pause.md
canonical_url: https://developer.salesforce.com/docs/platform/aura-platform/guide/ref-jsapi-event-pause.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 18e22ab40d8a4ba9443fad9b2a985a4235a6748bbb8123ee1668c8abaf46d4e5
products:
  - Salesforce Platform
---

# pause()

Pauses an event. Event handlers aren’t processed until `Event.resume()` is called. The handling process pauses in the current position of the event handler processing sequence. If the event is already paused, this method does nothing. This method throws an error if it’s called in the `"default"` phase.

## Signature

`pause()`

