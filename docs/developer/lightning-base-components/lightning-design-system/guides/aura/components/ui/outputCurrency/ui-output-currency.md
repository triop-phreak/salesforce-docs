---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ea62ce7dd6380d3bba8770d13ae8659503602bf9fec418c41d4a6914c7ad97a1
title: Output Currency (Deprecated)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/ui/outputCurrency/ui-output-currency.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/ui-output-currency.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b47454796388428afa176cfcca2f4c50acb9f357bc638534b84442f9fa95a8ce
products:
  - Salesforce Platform
---
# Output Currency (Deprecated)

**`ui:outputCurrency`**

Deprecated as of API version 47.0. We recommend migrating to Lightning Web Components and using the `lightning-formatted-number` component.

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App, Lightning Out (Beta), Standalone Lightning App


**Develop**


## Deprecation Guidelines

We recommend using [Lightning Web Components](https://developer.salesforce.com/docs/platform/lwc/guide/migrate-map-ui-components.html) whenever possible. When migrating to Lightning Web Components, use [lightning-formatted-number](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-formatted-number.html) with `format-style="currency"`.

For more information, see [Aura Components in the ui Namespace Are Deprecated](https://help.salesforce.com/articleView?id=release-notes.rn_aura_ui_deprecate.htm&type=5&release=232).

## Usage Overview (Deprecated)

A `ui:outputCurrency` component represents a number as a currency that is wrapped in an HTML `span` tag. We recommend using `lightning:formattedNumber` with `style="currency"` instead of `ui:outputCurrency`.

This component can be used with `ui:inputCurrency`, which takes in a number as a currency. To apply Lightning Design System styling, we recommend that you use `lightning:input` with `type="number"` and `formatter="currency"` instead of `ui:inputCurrency`.

To display a currency, you can use an attribute value and bind it to the `ui:outputCurrency` component.

```xml
<aura:attribute name="myCurr" type="Decimal" default="50000" />

<ui:outputCurrency aura:id="curr" value="{!v.myCurr}" />
```

The previous example renders the following HTML.

```html
<span class="uiOutputCurrency">$50,000.00</span>
```

To override the browser's locale, use the `currencySymbol` attribute.

```xml
<aura:attribute name="myCurr" type="Decimal" default="50" currencySymbol="£" />
```

You can also override it by specifying the format.

```javascript
var curr = cmp.find("curr");
curr.set("v.format", "£#,###.00");
```

**note:** To display record data for Salesforce objects, use `lightning:outputField` with [`lightning:recordViewForm`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-record-view-form.html), or use [`lightning:recordForm`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-record-form.html). To display record data with a custom layout, use [`force:recordData`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/force-record-data.html).



**Specifications**



