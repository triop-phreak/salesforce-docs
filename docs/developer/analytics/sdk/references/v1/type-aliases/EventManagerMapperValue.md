---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 67cdcaabce43a1565c965aaa2ab0b3914cce8d44a70c0ce926976e6e2028f0ce
title: "Type Alias: EventManagerMapperValue"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v1/type-aliases/EventManagerMapperValue.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v1/EventManagerMapperValue.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9e9c06f95d4fe6fbbd5a8c6949cf2da385dca12b31f97eb9f92f9b94409cf0ba
products:
  - Tableau Next
---
# Type Alias: EventManagerMapperValue

> **EventManagerMapperValue**: `object`

Represents the mapping of the event manager properties.

## Type declaration

### activeEventsCallbackMapper?

> `optional` **activeEventsCallbackMapper**: `Record`\<`string`, [`promiseResolveTypeForEvents`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v1/promiseResolveTypeForEvents.md)\>

The callback mapper for active events.

### callbackForComponentLoadedEvent?

> `optional` **callbackForComponentLoadedEvent**: `FunctionStringCallback`

The callback for the COMPONENT_LOADED event.

### callbackForContextUpdateEvent?

> `optional` **callbackForContextUpdateEvent**: [`FunctionEventCallback`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v1/FunctionEventCallback.md)

An event callback for a function.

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
