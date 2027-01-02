---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e15aa79c47499f79aad832d39ec68ee83c8b3ec67412a941566a4c62e65696f0
title: lightningCommunity__Page_Layout Target
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/targets/targets-lightning-community-page-layout.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/targets-lightning-community-page-layout.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fc73f324c8943abac91db79ea3b2b2cf70801ab9569327bf11e65e33f71f7360
products:
  - Salesforce Platform
---
# `lightningCommunity__Page_Layout` Target

Enables a component to be used in Experience Builder as a page layout for an LWR site. Components appear in the Content Layout window.

## Syntax

```xml
<?xml version="1.0" encoding="UTF-8"?>
<LightningComponentBundle xmlns="http://soap.sforce.com/2006/04/metadata">
    <apiVersion>58.0</apiVersion>
    <isExposed>true</isExposed>
    <targets>
        <target>lightningCommunity__Page_Layout</target>
    </targets>
</LightningComponentBundle>
```

## Usage

`lightningCommunity__Page_Layout` doesn't support component properties. To create a region on the page, use a named slot. You can also use the [Lightning Design System utility classes](https://www.lightningdesignsystem.com/utilities/padding/) for padding or alignment.

```html
<template>
  <header class="slds-col_padded slds-p-vertical_small">
    <slot name="header"></slot>
  </header>
  <section class="slds-col_padded slds-p-vertical_small">
    <slot name="sidebar"></slot>
  </section>
</template>
```

In your component's JavaScript, include the `@slot` annotation in a JSDoc comment.

```javascript
import { LightningElement } from "lwc";
/**
 * @slot header
 * @slot sidebar
 */
export default class CustomThemeLayout extends LightningElement {}
```

The JSDoc annotation containing `@slot` followed by the name of the region is required for the platform to know which slots (or regions in Experience Builder) are exposed for your page layout component.

**See Also**

- [_LWR Sites for Experience Cloud_: Create Custom Layout Components](https://developer.salesforce.com/docs/atlas.en-us.exp_cloud_lwr.meta/exp_cloud_lwr/get_started_layout.htm)
- [Pass Markup into Slots](https://developer.salesforce.com/docs/platform/create/create-components-slots.md)
- [Configure a Component for Experience Builder Sites](https://developer.salesforce.com/docs/platform/use/use-config-for-community-builder.md)
- [XML Configuration File Elements](https://developer.salesforce.com/docs/platform/lwc/reference-configuration-tags.md)
