---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f7e61a5bb57381fcf78e7401c94d6263e9312f6fc88a8c51e2f5e7e941805439
title: "Type Alias: EventManagerMapperValue"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v1.1/type-aliases/EventManagerMapperValue.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v11/EventManagerMapperValue.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 435d9bffba6619f39841e42d7415723e97a78b8800989a7f14d1a4880cbeb767
products:
  - Tableau Next
---
# Type Alias: EventManagerMapperValue

> **EventManagerMapperValue**: `object`

Represents the mapping of the event manager properties.

## Type declaration

### activeEventsCallbackMapper?

> `optional` **activeEventsCallbackMapper**: `Record`\<`string`, [`promiseResolveTypeForEvents`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v11/promiseResolveTypeForEvents.md)\>

The callback mapper for active events.

### callbackForComponentLoadedEvent?

> `optional` **callbackForComponentLoadedEvent**: `FunctionStringCallback`

The callback for the COMPONENT_LOADED event.

### callbackForContextUpdateEvent?

> `optional` **callbackForContextUpdateEvent**: [`FunctionEventCallback`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v11/FunctionEventCallback.md)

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
