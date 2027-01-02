---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f09dec05ccf313435d01335a6beb781daa02a9f1ebd1c536ebabcaec6c2d153a
title: Input Email (Deprecated)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/ui/inputEmail/ui-input-email.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/ui-input-email.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ab8aeae930fd4ee1f67a10cc2ed4d3e7cd62634d4aa79a3b58bed14970fd01d6
products:
  - Salesforce Platform
---
# Input Email (Deprecated)

**`ui:inputEmail`**

Deprecated as of API version 47.0. We recommend migrating to Lightning Web Components and using the `lightning-input` component.

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App, Lightning Out (Beta), Standalone Lightning App


**Develop**


## Deprecation Guidelines

We recommend using [Lightning Web Components](https://developer.salesforce.com/docs/platform/lwc/guide/migrate-map-ui-components.html) whenever possible. When migrating to Lightning Web Components, use [lightning-input](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-input.html) with `email` type.

For more information, see [Aura Components in the ui Namespace Are Deprecated](https://help.salesforce.com/articleView?id=release-notes.rn_aura_ui_deprecate.htm&type=5&release=232).

## Usage Overview (Deprecated)

A `ui:inputEmail` component represents an email input field, which is rendered as an HTML `input` tag of type `email`. To apply Lightning Design System styling, we recommend that you use `lightning:input` with `type="email"` instead of `ui:inputEmail`.

This is a basic set up of an email field.

```xml
<ui:inputEmail aura:id="email" label="Email" placeholder="abc@email.com" />
```

This example results in the following HTML.

```html
<div class="uiInput uiInputEmail uiInput--default uiInput--input">
  <label class="uiLabel-left form-element__label uiLabel">
    <span>Email</span>
  </label>

  <input placeholder="abc@email.com" type="email" class="field input" />
</div>
```

**note:** To create forms for Salesforce objects without using Apex controllers, use `lightning:inputField` with [`lightning:recordEditForm`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-record-edit-form.html), or use [`lightning:recordForm`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-record-form.html). To create an input field for different data types, use [`lightning:input`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-input.html).



**Specifications**



