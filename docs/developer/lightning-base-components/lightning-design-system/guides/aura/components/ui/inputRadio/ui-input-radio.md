---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bd327b8c18dba97b0c8a9352e446ad3568d1b8c6211840e65c3fa1d654accd1b
title: Input Radio (Deprecated)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/ui/inputRadio/ui-input-radio.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/ui-input-radio.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2d7378cae86863e7d1e5dbbf8cfca273b2c4b364dcea5cf9f3707113c2944e0c
products:
  - Salesforce Platform
---
# Input Radio (Deprecated)

**`ui:inputRadio`**

Deprecated as of API version 47.0. We recommend migrating to Lightning Web Components and using the `lightning-input` component. For radio groups, use `lightning-radio-group`.

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App, Lightning Out (Beta), Standalone Lightning App


**Develop**


## Deprecation Guidelines

We recommend using [Lightning Web Components](https://developer.salesforce.com/docs/platform/lwc/guide/migrate-map-ui-components.html) whenever possible. When migrating to Lightning Web Components, use [lightning-input](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-input.html) with `radio` type. For radio groups, use [lightning-radio-group](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-radio-group.html).

For more information, see [Aura Components in the ui Namespace Are Deprecated](https://help.salesforce.com/articleView?id=release-notes.rn_aura_ui_deprecate.htm&type=5&release=232).

## Usage Overview (Deprecated)

A `ui:inputRadio` component represents a radio button whose state is controlled by the `value` and `disabled` attributes. It's rendered as an HTML `input` tag of type `radio`. To apply Lightning Design System styling, we recommend that you use `lightning:radioGroup` instead of `ui:inputRadio`.

To group your radio buttons together, specify the `name` attribute with a unique name.

This is a basic set up of a radio button.

```xml
<ui:inputRadio label="Yes" />
```

This example results in the following HTML.

```html
<div class="uiInput uiInputRadio uiInput--default uiInput--radio">
  <label class="uiLabel-left form-element__label uiLabel">
    <span>Yes</span>
  </label>

  <input type="radio" />
</div>
```

**note:** To create forms for Salesforce objects without using Apex controllers, use `lightning:inputField` with [`lightning:recordEditForm`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-record-edit-form.html), or use [`lightning:recordForm`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-record-form.html). To create an input field for different data types, use [`lightning:input`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-input.html).



**Specifications**



