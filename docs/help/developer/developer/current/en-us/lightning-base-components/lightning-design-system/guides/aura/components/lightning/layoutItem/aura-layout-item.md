---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0616c8e2254ca5955ec3d1920f255d065d469cc2418b5ba8fb232ae3c7947e8e
title: Layout Item
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/lightning/layoutItem/aura-layout-item.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-layout-item.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bccc508031a0522d33a23076b56925a5272e5c45b5f99038ee0be00608cf629b
products:
  - Salesforce Platform
---

# Layout Item

**`lightning:layoutItem`**

The basic element of `lightning:layout`.

For Aura components only. For LWC development, use [`lightning-layout-item`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-layout-item.html).

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App, Lightning Out (Beta), Standalone Lightning App, Mobile Offline


**Example**





**Develop**


A `lightning:layoutItem` defines content to display within `lightning:layout`. You can arrange one or more `lightning:layoutItem` components inside `lightning:layout`.

Use the attributes of `lightning:layoutItem` to configure the size of the layout item, and change how the layout is configured on different device sizes.

The layout system is mobile-first. Typically, the `smallDeviceSize` attribute indicates a smart phone, `mediumDeviceSize` indicates a tablet, and `largeDeviceSize` indicates a desktop or larger device.

If you specify the `smallDeviceSize`, `mediumDeviceSize`, or `largeDeviceSize` attributes, you must also specify the `size` attribute.

If you specify the `size` and `smallDeviceSize` attributes, the `size` attribute applies to small mobile phones, and the `smallDeviceSize` applies to smart phones. The sizing attributes are additive and apply to devices of the specified size and larger. For example, if you set `mediumDeviceSize=10` and don't set `largeDeviceSize`, then `mediumDeviceSize` applies to tablets, desktops, and larger devices. You'd also have to set `size` to apply to devices smaller than tablets.

For general information on sizing, see [Lightning Design System](https://v1.lightningdesignsystem.com/utilities/sizing/#overview).

Use the `flexibility` attribute to specify how the layout item adapts to the size of its container. With default attribute values of size and flexibility, layout items take the size of their content and don't occupy the entire width of the container.

Here is an example using default values.

```html
<aura:component>
  <div>
    <lightning:layout>
      <lightning:layoutItem padding="around-small">
        <div>1</div>
      </lightning:layoutItem>
      <lightning:layoutItem padding="around-small">
        <div>2</div>
      </lightning:layoutItem>
      <lightning:layoutItem padding="around-small">
        <div>3</div>
      </lightning:layoutItem>
      <lightning:layoutItem padding="around-small">
        <div>4</div>
      </lightning:layoutItem>
    </lightning:layout>
  </div>
</aura:component>
```



**Specifications**



