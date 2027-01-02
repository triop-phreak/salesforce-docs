---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 41ba4c72ba8e2f9598da0bb8eff505978d1c0e7981e0c6132bbaf36cf5a51671
title: Value Init
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/aura/valueInit/aura-value-init.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-value-init.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f7981b35fb129ea2a06633d7a400d5b02b8298a6879f20f10a359a0aaf37bf9a
products:
  - Salesforce Platform
---
# Value Init

**`aura:valueInit`**

Indicates that a component has been initialized.


**Develop**


This event is fired when when an app or component is initialized, prior to rendering. Handle this event using the `aura:handler` tag.

```xml
<aura:handler name="init" value="{!this}" action="{!c.doInit}" />
```

Setting `value="{!this}"` marks this as a value event. You should always use this setting for an `init` event.

For more information, see the [Lightning Aura Components Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/js_cb_init_handler.htm).



**Specifications**

## Attributes

| Name    | Description                       | Type   | Default | Required |
| ------- | --------------------------------- | ------ | ------- | -------- |
| `value` | The component that's initialized. | object |         |          |


