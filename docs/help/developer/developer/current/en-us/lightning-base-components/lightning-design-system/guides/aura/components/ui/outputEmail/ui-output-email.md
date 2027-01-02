---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e80fc9fbb1b43ccc8c2b34e1f800672d2b049b63661a1165e60e4f7fd0c8261c
title: Output Email (Deprecated)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/ui/outputEmail/ui-output-email.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/ui-output-email.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e206b94bf6a4cf24078fae409ac45ef5c2febf53d5301742a69fa5e17c5a6ab3
products:
  - Salesforce Platform
---
# Output Email (Deprecated)

**`ui:outputEmail`**

Deprecated as of API version 47.0. We recommend migrating to Lightning Web Components and using the `lightning-formatted-email` component.

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App, Lightning Out (Beta), Standalone Lightning App


**Develop**


## Deprecation Guidelines

We recommend using [Lightning Web Components](https://developer.salesforce.com/docs/platform/lwc/guide/migrate-map-ui-components.html) whenever possible. When migrating to Lightning Web Components, use [lightning-formatted-email](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-formatted-email.html).

For more information, see [Aura Components in the ui Namespace Are Deprecated](https://help.salesforce.com/articleView?id=release-notes.rn_aura_ui_deprecate.htm&type=5&release=232).

## Usage Overview (Deprecated)

A `ui:outputEmail` component represents an email output that is wrapped in an HTML `span` tag. We recommend using `lightning:formattedEmail` instead of `ui:outputEmail`.

`ui:outputEmail` can be used with `ui:inputEmail`, which takes in an email input. To apply Lightning Design System styling, we recommend that you use `lightning:input` with `type="email"` instead of `ui:inputEmail`.

The email output is wrapped in an HTML anchor element and `mailto` is automatically appended to it. This is a simple set up of a `ui:outputEmail` component.

```xml
<ui:outputEmail value="abc@email.com" />
```

The previous example renders the following HTML.

```html
<span><a href="mailto:abc@email.com" class="uiOutputEmail">abc@email.com</a></span>
```

**note:** To display record data for Salesforce objects, use `lightning:outputField` with [`lightning:recordViewForm`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-record-view-form.html), or use [`lightning:recordForm`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-record-form.html). To display record data with a custom layout, use [`force:recordData`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/force-record-data.html).



**Specifications**



