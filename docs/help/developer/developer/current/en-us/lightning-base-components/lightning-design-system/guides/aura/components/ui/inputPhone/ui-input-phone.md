---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4107cf8fbe0a8e2860589acd71015f8cc62c5805066e4ad903509677274b473a
title: Input Phone (Deprecated)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/ui/inputPhone/ui-input-phone.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/ui-input-phone.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6da84a78c87ae926e828af8d4549eb9b3161a2005e332331968854c366866585
products:
  - Salesforce Platform
---
# Input Phone (Deprecated)

**`ui:inputPhone`**

Deprecated as of API version 47.0. We recommend migrating to Lightning Web Components and using the `lightning-input` component.

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App, Lightning Out (Beta), Standalone Lightning App


**Develop**


## Deprecation Guidelines

We recommend using [Lightning Web Components](https://developer.salesforce.com/docs/platform/lwc/guide/migrate-map-ui-components.html) whenever possible. When migrating to Lightning Web Components, use [lightning-input](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-input.html) with `phone` type.

For more information, see [Aura Components in the ui Namespace Are Deprecated](https://help.salesforce.com/articleView?id=release-notes.rn_aura_ui_deprecate.htm&type=5&release=232).

## Usage Overview (Deprecated)

A `ui:inputPhone` component represents an input field for entering a phone number, which is rendered as an HTML `input` tag of type `tel`. To apply Lightning Design System styling, we recommend that you use `lightning:input` with `type="tel"` instead of `ui:inputPhone`.

This example shows a phone field, which displays the specified phone number.

```xml
<ui:inputPhone label="Phone" value="415-123-4567" />
```

The previous example results in the following HTML.

```xml
<ui:inputPhone label="Phone" value="415-123-4567" />
```

The previous example results in the following HTML.

```xml
<div class="uiInput uiInputPhone uiInput--default uiInput--input">

  <label class="uiLabel-left form-element__label uiLabel">

    <span>Phone</span>

  </label>

  <input class="input" type="tel" />

</div>
```

**note:** To create forms for Salesforce objects without using Apex controllers, use `lightning:inputField` with [`lightning:recordEditForm`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-record-edit-form.html), or use [`lightning:recordForm`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-record-form.html). To create an input field for different data types, use [`lightning:input`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-input.html).



**Specifications**



