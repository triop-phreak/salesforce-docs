---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 745eaecce684b67d3af05e25c9a4dfc583fa28d3839b8fee3518d8aa86f76008
title: removeEventHandler()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/aura-platform/guides/aura/ref-jsapi/ref-jsapi-component-removeeventhandler.md
canonical_url: https://developer.salesforce.com/docs/platform/aura-platform/guide/ref-jsapi-component-removeeventhandler.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ca66855cbbffd8a8294eb305c71f95ecb269a13c74673a5bbf8759f57e120d09
products:
  - Salesforce Platform
---

# removeEventHandler()

Dynamically removes a component event handler for the specified event.

## Signature

`removeEventHandler(String event, function handler, String phase)`

## Parameters

**_event_:** Type: `String`. The name of the event to remove; for example, `'c:myEvent'`.

**_handler_:** Type: `function`. A reference to the function or action to remove; for example., `'cmp.getReference("c.handleMyEvent");'`.

**_phase_:** Type: `String`. Optional. The event bubbling phase for which to remove the handler. The default value is `"default"`.

**See Also**  


-   [addEventHandler()](https://developer.salesforce.com/docs/platform/aura-platform/guide/ref-jsapi-component-addeventhandler.md)

