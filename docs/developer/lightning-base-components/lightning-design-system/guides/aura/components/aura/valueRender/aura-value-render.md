---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8bce147b8f7dc70a5dcc7da07db65099863442200fd04b3de3b070975de38308
title: Value Render
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/aura/valueRender/aura-value-render.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-value-render.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 50f781cf688b4668781e150353add8462ebbaf0fc28b738abdb18fc52c86b271
products:
  - Salesforce Platform
---
# Value Render

**`aura:valueRender`**

Indicates that a component has been rendered.


**Develop**


This event is fired when when an app or component is rendered or rerendered. Handle this event using the `aura:handler` tag.

```xml
<aura:handler name="render" value="{!this}" action="{!c.onRender}" />
```

In this example, the `onRender` action in your client-side controller handles initial rendering and rerendering of the component. You can choose any name for the `action` attribute.

Setting `value="{!this}"` marks this as a value event. You should always use this setting for an `init` event.

The `render` event is fired after the `init` event, which is fired after component construction but before rendering.

For more information, see [Handle the Render Event](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/js_render_handler.htm) in the _Lightning Aura Components Developer Guide_.



**Specifications**

## Attributes

| Name    | Description                    | Type   | Default | Required |
| ------- | ------------------------------ | ------ | ------- | -------- |
| `value` | The component that's rendered. | object |         |          |


