---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 72922c87552b603c8208a766884f10c003ba0a68c8dda3308465b58cd4f7ae7e
title: Input URL (Deprecated)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/ui/inputURL/ui-input-url.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/ui-input-url.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 262f7bc749743a1846519af46447285dc22840276368aa34c20ea0c6af96539b
products:
  - Salesforce Platform
---
# Input URL (Deprecated)

**`ui:inputUrl`**

Deprecated as of API version 47.0. We recommend migrating to Lightning Web Components and using the `lightning-input` component.

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App, Lightning Out (Beta), Standalone Lightning App


**Develop**


## Deprecation Guidelines

We recommend using [Lightning Web Components](https://developer.salesforce.com/docs/platform/lwc/guide/migrate-map-ui-components.html) whenever possible. When migrating to Lightning Web Components, use [lightning-input](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-input.html) with `url` type.

For more information, see [Aura Components in the ui Namespace Are Deprecated](https://help.salesforce.com/articleView?id=release-notes.rn_aura_ui_deprecate.htm&type=5&release=232).

## Usage Overview (Deprecated)

A `ui:inputURL` component represents an input field for a URL, which is rendered as an HTML `input` tag of type `url`. To apply Lightning Design System styling, we recommend that you use `lightning:input` with `type="url"` instead of `ui:inputURL`.

This is a basic set up of a `ui:inputURL` component.

```xml
<ui:inputURL aura:id="url" label="Venue URL" class="field" value="http://www.example.com" />
```

This example results in the following HTML.

```html
<div class="uiInput uiInputText uiInputURL uiInput--default uiInput--input">
  <label class="uiLabel-left form-element__label uiLabel">
    <span>Venue URL</span>
  </label>

  <input class="field input" type="url" />
</div>
```

**note:** To create forms for Salesforce objects without using Apex controllers, use `lightning:inputField` with [`lightning:recordEditForm`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-record-edit-form.html), or use [`lightning:recordForm`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-record-form.html). To create an input field for different data types, use [`lightning:input`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-input.html).



**Specifications**



