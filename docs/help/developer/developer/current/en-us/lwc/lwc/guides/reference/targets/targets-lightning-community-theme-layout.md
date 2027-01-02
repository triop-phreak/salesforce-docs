---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e47b6d02fea0de4825a21987943ef5bee4b58a2d9747691cd2c69994eb3d7632
title: lightningCommunity__Theme_Layout Target
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/targets/targets-lightning-community-theme-layout.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/targets-lightning-community-theme-layout.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3d30a79e4286e88b50aaf880b34afd1acde55fb514f6ca664d949a774b6f43c9
products:
  - Salesforce Platform
---
# `lightningCommunity__Theme_Layout` Target

Enables a component to be used in Experience Builder as a theme layout for an LWR site. Components appear in Settings in the Theme area.

## Syntax

```xml
<?xml version="1.0" encoding="UTF-8"?>
<LightningComponentBundle xmlns="http://soap.sforce.com/2006/04/metadata">
    <apiVersion>58.0</apiVersion>
    <isExposed>true</isExposed>
    <targets>
        <target>lightningCommunity__Theme_Layout</target>
    </targets>
</LightningComponentBundle>
```

## Usage

`lightningCommunity__Theme_Layout` doesn't support component properties. To indicate the region for your main content, include a default slot `<slot></slot>` in your template. You can also use the [Lightning Design System utility classes](https://www.lightningdesignsystem.com/utilities/padding/) for padding or alignment. In this example, `F6-navigable region` indicates an [F6-navigable region](https://developer.salesforce.com/docs/atlas.en-us.exp_cloud_lwr.meta/exp_cloud_lwr/get_started_layout.htm).

```html
<template>
  <header data-f6-region class="slds-col_padded slds-p-vertical_small">
    <slot name="sidebar"></slot>
  </header>
  <section data-f6-region>
    <slot></slot>
  </section>
</template>
```

In your component's JavaScript, include the `@slot` annotation in a JSDoc comment.

```javascript
import { LightningElement } from "lwc";

/**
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
