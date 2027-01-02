---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6671839f40f3afcdc6a3d992170fba286069d1402eafc9d53ef1320400909351
title: Input Secret (Deprecated)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/ui/inputSecret/ui-input-secret.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/ui-input-secret.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 885a3d316fc01d17f306e2fe641fa5b55673c8798e6f1d7c153ca4d224804ff7
products:
  - Salesforce Platform
---
# Input Secret (Deprecated)

**`ui:inputSecret`**

Deprecated as of API version 47.0. We recommend migrating to Lightning Web Components and using the `lightning-input` component.

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App, Lightning Out (Beta), Standalone Lightning App


**Develop**


## Deprecation Guidelines

We recommend using [Lightning Web Components](https://developer.salesforce.com/docs/platform/lwc/guide/migrate-map-ui-components.html) whenever possible. When migrating to Lightning Web Components, use [lightning-input](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-input.html) with `password` type.

For more information, see [Aura Components in the ui Namespace Are Deprecated](https://help.salesforce.com/articleView?id=release-notes.rn_aura_ui_deprecate.htm&type=5&release=232).

## Usage Overview (Deprecated)

A `ui:inputSecret` component represents a password field, which is rendered as an HTML `input` tag of type `password`. To apply Lightning Design System styling, we recommend that you use `lightning:input` with `type="password"` instead of `ui:inputSecret`.

This is a basic set up of a password field.

```xml
<ui:inputSecret aura:id="secret" label="Pin" class="field" value="123456" />
```

This example results in the following HTML.

```xml
<div class="uiInput uiInputSecret uiInput--default uiInput--input">

  <label class="uiLabel-left form-element__label uiLabel">

    <span>Pin</span>

  </label>

  <input class="field input" type="password" />

</div>
```

**note:** To create forms for Salesforce objects without using Apex controllers, use `lightning:inputField` with [`lightning:recordEditForm`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-record-edit-form.html), or use [`lightning:recordForm`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-record-form.html). To create an input field for different data types, use [`lightning:input`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-input.html).



**Specifications**



