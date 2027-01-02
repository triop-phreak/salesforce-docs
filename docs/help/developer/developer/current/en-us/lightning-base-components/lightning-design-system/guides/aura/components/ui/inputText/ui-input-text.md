---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3a676350e3db71821caed1482ab3df5074f43c320372779e311376cceb48dde8
title: Input Text (Deprecated)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/ui/inputText/ui-input-text.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/ui-input-text.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b04a54e4130c84a64400f29619da2582be283cb99dc38147bf8704e05ae4c7e9
products:
  - Salesforce Platform
---
# Input Text (Deprecated)

**`ui:inputText`**

Deprecated as of API version 47.0. We recommend migrating to Lightning Web Components and using the `lightning-input` component.

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App, Lightning Out (Beta), Standalone Lightning App


**Develop**


## Deprecation Guidelines

We recommend using [Lightning Web Components](https://developer.salesforce.com/docs/platform/lwc/guide/migrate-map-ui-components.html) whenever possible. When migrating to Lightning Web Components, use [lightning-input](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-input.html).

For more information, see [Aura Components in the ui Namespace Are Deprecated](https://help.salesforce.com/articleView?id=release-notes.rn_aura_ui_deprecate.htm&type=5&release=232).

## Usage Overview (Deprecated)

A `ui:inputText` component represents a text input field, which is rendered as an HTML `input` tag of type `text`. To apply Lightning Design System styling, we recommend that you use `lightning:input` instead of `ui:inputText`.

This is a basic set up of a text field.

```xml
<ui:inputText label="Expense Name" value="My Expense" required="true" />
```

This example results in the following HTML.

```html
<div class="uiInput uiInputTextuiInput--default uiInput--input">
  <label class="uiLabel-left form-element__label uiLabel">
    <span>Expense Name</span>

    <span class="required">*</span>
  </label>

  <input required="required" class="input" type="text" />
</div>
```

**note:** To create forms for Salesforce objects without using Apex controllers, use `lightning:inputField` with [`lightning:recordEditForm`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-record-edit-form.html), or use [`lightning:recordForm`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-record-form.html). To create an input field for different data types, use [`lightning:input`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-input.html).



**Specifications**



