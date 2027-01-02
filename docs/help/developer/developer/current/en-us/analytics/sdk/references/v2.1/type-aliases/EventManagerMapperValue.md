---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c0d513871866cc7b93148796b3eede38c2e3fb479dc2ab9ab50432753ecb7d55
title: "Type Alias: EventManagerMapperValue"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v2.1/type-aliases/EventManagerMapperValue.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v21/EventManagerMapperValue.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a3d9b63e997ce563d9d29bce02d2dd31927ec0526e7c560f518b75b32cdb09de
products:
  - Tableau Next
---
# Type Alias: EventManagerMapperValue

> **EventManagerMapperValue**: `object`

Represents the mapping of the event manager properties.

## Type declaration

### activeEventsCallbackMapper?

> `optional` **activeEventsCallbackMapper**: `Record`\<`string`, [`promiseResolveTypeForEvents`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v21/promiseResolveTypeForEvents.md)\>

The callback mapper for active events.

### callbackForComponentLoadedEvent?

> `optional` **callbackForComponentLoadedEvent**: `FunctionStringCallback`

The callback for the COMPONENT_LOADED event.

### callbackForContextUpdateEvent?

> `optional` **callbackForContextUpdateEvent**: [`FunctionEventCallback`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v21/FunctionEventCallback.md)

The callback for the CONTEXT_UPDATE event.

### loApplicationId?

> `optional` **loApplicationId**: `string`

The Lightning Out application ID.

### loComponentId?

> `optional` **loComponentId**: `string`

The Lightning Out component ID.

### sdkWebComponent?

> `optional` **sdkWebComponent**: `AnalyticsComponent`

The SDK web component ID.

### target?

> `optional` **target**: `HTMLElement` \| `WindowProxy`

The target element. Valid values are HTMLElement or WindowProxy.
