---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 42222ff4d33db92be0d99da121b50453ddf814175aab1bd4b57de1e9662c198c
title: Output Text Area (Deprecated)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/ui/outputTextArea/ui-output-text-area.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/ui-output-text-area.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 260b298fb421ce3102aa730e1709bac2c7ad11bd964fcfe41d2760ed2253c7d0
products:
  - Salesforce Platform
---
# Output Text Area (Deprecated)

**`ui:outputTextArea`**

Deprecated as of API version 47.0. We recommend migrating to Lightning Web Components and using the `lightning-formatted-text` component.

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App, Lightning Out (Beta), Standalone Lightning App


**Develop**


## Deprecation Guidelines

We recommend using [Lightning Web Components](https://developer.salesforce.com/docs/platform/lwc/guide/migrate-map-ui-components.html) whenever possible. When migrating to Lightning Web Components, use [lightning-formatted-text](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-formatted-text.html).

For more information, see [Aura Components in the ui Namespace Are Deprecated](https://help.salesforce.com/articleView?id=release-notes.rn_aura_ui_deprecate.htm&type=5&release=232).

## Usage Overview (Deprecated)

A `ui:outputTextArea` component represents text output that is wrapped in an HTML `span` tag. We recommend using `lightning:formattedText` instead of `ui:outputText`.

`ui:outputTextArea` can be used with `ui:inputTextArea`, which takes in a multiline text input. To apply Lightning Design System styling, we recommend that you use `lightning:textarea` instead of `ui:inputTextArea`.

To display text, you can use an attribute value and bind it to the `ui:outputTextArea` component. A `ui:outputTextArea` component displays URLs and email addresses as hyperlinks.

```xml
<aura:attribute name="myTextArea" type="String" default="some string" />

<ui:outputTextArea value="{!v.myTextArea}" />
```

The previous example renders the following HTML.

```html
<span class="uiOutputTextArea">some string</span>
```

**note:** To display record data for Salesforce objects, use `lightning:outputField` with [`lightning:recordViewForm`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-record-view-form.html), or use [`lightning:recordForm`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-record-form.html). To display record data with a custom layout, use [`force:recordData`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/force-record-data.html).



**Specifications**



