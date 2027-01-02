---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d6cd7fbaefb37d2f9b0b22afa165f6c14edc17d2fd3742b430b7ba9f3b11e92d
title: Input Checkbox (Deprecated)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/ui/inputCheckbox/ui-input-checkbox.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/ui-input-checkbox.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 98cfc2b21aa6d8bc2eea48fd5ee263ec633c27f741443f65f70fc8f0a3225fdd
products:
  - Salesforce Platform
---
# Input Checkbox (Deprecated)

**`ui:inputCheckbox`**

Deprecated as of API version 47.0. We recommend migrating to Lightning Web Components and using the `lightning-input` component.

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App, Lightning Out (Beta), Standalone Lightning App


**Develop**


## Deprecation Guidelines

We recommend using [Lightning Web Components](https://developer.salesforce.com/docs/platform/lwc/guide/migrate-map-ui-components.html) whenever possible. When migrating to Lightning Web Components, use [lightning-input](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-input.html) with `checkbox`, `toggle`, or `checkbox-button` type. For checkbox groups, use [lightning-checkbox-group](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-checkbox-group.html).

For more information, see [Aura Components in the ui Namespace Are Deprecated](https://help.salesforce.com/articleView?id=release-notes.rn_aura_ui_deprecate.htm&type=5&release=232).

## Usage Overview (Deprecated)

A `ui:inputCheckbox` component represents a checkbox whose state is controlled by the `value` and `disabled` attributes. It's rendered as an HTML `input` tag of type `checkbox`. To render the output from a `ui:inputCheckbox` component, use the `ui:outputCheckbox` component.

This is a basic set up of a checkbox.

```xml
<ui:inputCheckbox label="Reimbursed?" />
```

This example results in the following HTML.

```xml
<div class="uiInput uiInputCheckbox uiInput--default uiInput--checkbox">
  <label class="uiLabel-left form-element__label uiLabel">
    <span>Reimbursed?</span>
  </label>
  <input type="checkbox" />
</div>
```

The `value` attribute controls the state of a checkbox, and events such as `click` and `change` determine its behavior. This example updates the checkbox CSS class on a click event.

```xml
<!-- Component Markup -->

<ui:inputCheckbox label="Color me" click="{!c.update}" />
```

```javascript
/** Client-Side Controller **/
update : function (cmp, event) {
  $A.util.toggleClass(event.getSource(), "red");
}
```

**note:** To create forms for Salesforce objects without using Apex controllers, use `lightning:inputField` with [`lightning:recordEditForm`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-record-edit-form.html), or use [`lightning:recordForm`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-record-form.html). To create an input field for different data types, use [`lightning:input`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-input.html).



**Specifications**



