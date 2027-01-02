---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1d3e79868fff237b7a4549c122d5dc2e1eefdc883c2ffa2775048378968a0a36
title: "Type Alias: EventManagerMapperValue"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v2.0/type-aliases/EventManagerMapperValue.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v2/EventManagerMapperValue.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fdfb4213114f05dd86874f1247fd6abb62e88579fc63e7d1be032b78b178e704
products:
  - Tableau Next
---
# Type Alias: EventManagerMapperValue

> **EventManagerMapperValue**: `object`

Represents the mapping of the event manager properties.

## Type declaration

### activeEventsCallbackMapper?

> `optional` **activeEventsCallbackMapper**: `Record`\<`string`, [`promiseResolveTypeForEvents`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v2/promiseResolveTypeForEvents.md)\>

The callback mapper for active events.

### callbackForComponentLoadedEvent?

> `optional` **callbackForComponentLoadedEvent**: `FunctionStringCallback`

The callback for the COMPONENT_LOADED event.

### callbackForContextUpdateEvent?

> `optional` **callbackForContextUpdateEvent**: [`FunctionEventCallback`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v2/FunctionEventCallback.md)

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
