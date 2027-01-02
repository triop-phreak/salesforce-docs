---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aac2daeae49a18251f98d5b7928980d4f81eff32f2b1aba289f4e3bc4f9973ae
title: Input Number (Deprecated)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/ui/inputNumber/ui-input-number.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/ui-input-number.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 727c1cd6703b6a7a2d9df71c51148bfb07a9eb537edb185c63fa845b8aa2d732
products:
  - Salesforce Platform
---
# Input Number (Deprecated)

**`ui:inputNumber`**

Deprecated as of API version 47.0. We recommend migrating to Lightning Web Components and using the `lightning-input` component.

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App, Lightning Out (Beta), Standalone Lightning App


**Develop**


## Deprecation Guidelines

We recommend using [Lightning Web Components](https://developer.salesforce.com/docs/platform/lwc/guide/migrate-map-ui-components.html) whenever possible. When migrating to Lightning Web Components, use [lightning-input](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-input.html) with `number` type.

For more information, see [Aura Components in the ui Namespace Are Deprecated](https://help.salesforce.com/articleView?id=release-notes.rn_aura_ui_deprecate.htm&type=5&release=232).

## Usage Overview (Deprecated)

A `ui:inputNumber` component represents a number input field, which is rendered as an HTML `input` element of type `text`. It uses JavaScript's Number type MAX_SAFE_INTEGER and MIN_SAFE_INTEGER precision to determine the supported number of digits, which is about 16 digits. Numbers outside of the precision can get truncated or rounded.

To apply Lightning Design System styling, we recommend that you use `lightning:input` with `type="number"` instead of `ui:inputNumber`. To render the output from a `ui:inputNumber` component, use the `ui:outputNumber` component. Similarly, we recommend using `lightning:formattedNumber` instead of `ui:outputNumber`.

This example shows a number field, which displays a value of `10`.

```xml
<aura:attribute name="num" type="integer" default="10" />

<ui:inputNumber aura:id="num" label="Age" value="{!v.num}" />
```

The previous example results in the following HTML.

```html
<div class="uiInput uiInputNumber uiInput--default uiInput--input">
  <label class="uiLabel-left form-element__label uiLabel">
    <span>Age</span>
  </label>

  <input max="99999999999999" step="1" type="text" min="-99999999999999" class="input" />
</div>
```

To render the output from a `ui:inputNumber` component, use the `ui:outputNumber` component. When providing a number value with commas, use `type="integer"`. This example returns `100,000`.

```xml
<aura:attribute name="number" type="integer" default="100,000" />

<ui:inputNumber label="Number" value="{!v.number}" />
```

For `type="string"`, provide the number without commas for the output to be formatted accordingly. This example also returns `100,000`.

```xml
<aura:attribute name="number" type="string" default="100000" />

<ui:inputNumber label="Number" value="{!v.number}" />
```

Specifying `format="#,##0,000.00#"` returns a formatted number value like `10,000.00`.

```xml
<ui:inputNumber label="Cost" aura:id="costField" format="#,##0,000.00#" value="10000" />
```

**note:** To create forms for Salesforce objects without using Apex controllers, use `lightning:inputField` with [`lightning:recordEditForm`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-record-edit-form.html), or use [`lightning:recordForm`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-record-form.html). To create an input field for different data types, use [`lightning:input`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-input.html).



**Specifications**



