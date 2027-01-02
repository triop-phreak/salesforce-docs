---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 150db6b9312e236df94604d8e214902524be7333d8a2c8cfeb5e8930c101147e
title: Output Phone (Deprecated)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/ui/outputPhone/ui-output-phone.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/ui-output-phone.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6551260080aca657ca7ac4e9ab1a0c4f64705a45e094679cc8f365848aa9ae37
products:
  - Salesforce Platform
---
# Output Phone (Deprecated)

**`ui:outputPhone`**

Deprecated as of API version 47.0. We recommend migrating to Lightning Web Components and using the `lightning-formatted-phone` component.

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App, Lightning Out (Beta), Standalone Lightning App


**Develop**


## Deprecation Guidelines

We recommend using [Lightning Web Components](https://developer.salesforce.com/docs/platform/lwc/guide/migrate-map-ui-components.html) whenever possible. When migrating to Lightning Web Components, use [lightning-formatted-phone](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-formatted-phone.html).

For more information, see [Aura Components in the ui Namespace Are Deprecated](https://help.salesforce.com/articleView?id=release-notes.rn_aura_ui_deprecate.htm&type=5&release=232).

## Usage Overview (Deprecated)

A `ui:outputPhone` component represents a phone number output that is wrapped in an HTML `span` tag. We recommend using `lightning:formattedPhone` instead of `ui:outputPhone`.

`ui:outputPhone` can be used with `ui:inputPhone`, which takes in a phone number input. To apply Lightning Design System styling, we recommend that you use `lightning:input` with `type="tel"` instead of `ui:inputPhone`.

The following example is a simple set up of a `ui:outputPhone` component.

```xml
<ui:outputPhone value="415-123-4567" />
```

The previous example renders the following HTML.

```html
<span class="uiOutputPhone">415-123-4567</span>
```

When viewed on a mobile device, the example renders as an actionable link.

```html
<span class="uiOutputPhone">
  <a href="tel:415-123-4567">415-123-4567</a>
</span>
```

**note:** To display record data for Salesforce objects, use `lightning:outputField` with [`lightning:recordViewForm`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-record-view-form.html), or use [`lightning:recordForm`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-record-form.html). To display record data with a custom layout, use [`force:recordData`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/force-record-data.html).



**Specifications**



