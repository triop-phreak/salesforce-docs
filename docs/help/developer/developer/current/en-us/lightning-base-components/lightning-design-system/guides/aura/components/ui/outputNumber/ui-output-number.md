---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dc2aa1a85dcffafc1b7b96679e95d1f4092de87029e47acef0ba6b198cc67894
title: Output Number (Deprecated)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/ui/outputNumber/ui-output-number.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/ui-output-number.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 08318fbd70b17aee75ca3b48d0049aa350ef2c95387849601e77a54045e9a08a
products:
  - Salesforce Platform
---
# Output Number (Deprecated)

**`ui:outputNumber`**

Deprecated as of API version 47.0. We recommend migrating to Lightning Web Components and using the `lightning-formatted-number` component.

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App, Lightning Out (Beta), Standalone Lightning App


**Develop**


## Deprecation Guidelines

We recommend using [Lightning Web Components](https://developer.salesforce.com/docs/platform/lwc/guide/migrate-map-ui-components.html) whenever possible. When migrating to Lightning Web Components, use [lightning-formatted-number](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-formatted-number.html).

For more information, see [Aura Components in the ui Namespace Are Deprecated](https://help.salesforce.com/articleView?id=release-notes.rn_aura_ui_deprecate.htm&type=5&release=232).

## Usage Overview (Deprecated)

A `ui:outputNumber` component represents a number output that is rendered as an HTML `span` tag. We recommend using `lightning:formattedNumber` instead of `ui:outputNumber`.

`ui:outputNumber` can be used with `ui:inputNumber`, which takes in a number input. To apply Lightning Design System styling, we recommend that you use `lightning:input` with `type="number"` instead of `ui:inputNumber`.

`ui:outputNumber` retrieves the locale information and displays the number in the given decimal format. To display a number, you can use an attribute value and bind it to the `ui:outputNumber` component.

```xml
<aura:attribute name="myNum" type="Decimal" default="10.10" />

<ui:outputNumber value="{!v.myNum}" format=".00" />
```

The previous example renders the following HTML.

```html
<span class="uiOutputNumber">10.10</span>
```

**note:** To display record data for Salesforce objects, use `lightning:outputField` with [`lightning:recordViewForm`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-record-view-form.html), or use [`lightning:recordForm`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-record-form.html). To display record data with a custom layout, use [`force:recordData`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/force-record-data.html).



**Specifications**



