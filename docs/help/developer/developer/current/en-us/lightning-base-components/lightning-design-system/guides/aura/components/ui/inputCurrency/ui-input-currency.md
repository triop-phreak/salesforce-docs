---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 20997aa26bec342827f9332e5a30e6a77650445be8ba0629c4f7ea601efe6690
title: Input Currency (Deprecated)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/ui/inputCurrency/ui-input-currency.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/ui-input-currency.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0813b9fa1b065f61f2c22a3a71393b6f6f7ba2498355e7d3c5c8e45ca0bc6a24
products:
  - Salesforce Platform
---
# Input Currency (Deprecated)

**`ui:inputCurrency`**

Deprecated as of API version 47.0. We recommend migrating to Lightning Web Components and using the `lightning-input` component.

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App, Lightning Out (Beta), Standalone Lightning App


**Develop**


## Deprecation Guidelines

We recommend using [Lightning Web Components](https://developer.salesforce.com/docs/platform/lwc/guide/migrate-map-ui-components.html) whenever possible. When migrating to Lightning Web Components, use [lightning-input](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-input.html) with `number` type and `currency` formatter.

For more information, see [Aura Components in the ui Namespace Are Deprecated](https://help.salesforce.com/articleView?id=release-notes.rn_aura_ui_deprecate.htm&type=5&release=232).

## Usage Overview (Deprecated)

A `ui:inputCurrency` component represents an input field for a number as a currency, which is rendered as an HTML `input` element of type `text`. It uses JavaScript's Number type MAX_SAFE_INTEGER and MIN_SAFE_INTEGER precision to determine the supported number of digits, which is about 16 digits. Numbers outside of the precision can get truncated or rounded.

To apply Lightning Design System styling, we recommend that you use `lightning:input` with `type="number"` and `formatter="currency"` instead of `ui:inputCurrency`. To render the output from a `ui:inputCurrency` component, use the `ui:outputCurrency` component.

This is a basic set up of a `ui:inputCurrency` component, which renders an input field with the value `$50.00` when the browser's currency locale is `$`.

```xml
<ui:inputCurrency aura:id="amount" label="Amount" class="field" value="50" />
```

This example results in the following HTML.

```xml
<div class="uiInput uiInput--default uiInput--input">
  <label class="uiLabel-left form-element__label uiLabel">
    <span>Amount</span>
  </label>
  <input class="field input" max="99999999999999" step="1" type="text" min="-99999999999999" />
</div>
```

To override the browser's locale, set the new format on the `v.format` attribute of the `ui:inputCurrency` component. This example renders an input field with the value `£50.00`.

```javascript
var curr = component.find("amount");
curr.set("v.format", "£#,###.00");
```

**note:** To create forms for Salesforce objects without using Apex controllers, use `lightning:inputField` with [`lightning:recordEditForm`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-record-edit-form.html), or use [`lightning:recordForm`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-record-form.html). To create an input field for different data types, use [`lightning:input`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-input.html).



**Specifications**



