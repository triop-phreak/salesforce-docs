---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 750323eb0856ac7f35e9eb7f9fb8c3457571f3e288a6d2d7dac9fa484102bde3
title: resume()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/aura-platform/guides/aura/ref-jsapi/ref-jsapi-event-resume.md
canonical_url: https://developer.salesforce.com/docs/platform/aura-platform/guide/ref-jsapi-event-resume.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d872e7b209d2a646db5bc259c73c95087cb52bee86be4cdda78eeb4f2a0e79b7
products:
  - Salesforce Platform
---

# resume()

Resumes event handling for this event from the same position in the event handler processing sequence from which it was previously paused. If the event isn’t paused, this method does nothing. This method throws an error if it’s called in the `"default"` phase. Any remaining event handlers might execute in the current call stack or might be deferred and executed in a new call stack. Therefore, the exact timing behavior is not predictable.

## Signature

`resume()`

