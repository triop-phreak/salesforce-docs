---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b88929d93b6256664c6a7c11f9b114d28d4ce4b8dda2db7a2088267c5758e865
title: Output Text (Deprecated)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/ui/outputText/ui-output-text.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/ui-output-text.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a615da4cb998cb575425fb0a17377004ca71a213713fc5e152dad79e49416224
products:
  - Salesforce Platform
---
# Output Text (Deprecated)

**`ui:outputText`**

Deprecated as of API version 47.0. We recommend migrating to Lightning Web Components and using the `lightning-formatted-text` component.

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App, Lightning Out (Beta), Standalone Lightning App


**Develop**


## Deprecation Guidelines

We recommend using [Lightning Web Components](https://developer.salesforce.com/docs/platform/lwc/guide/migrate-map-ui-components.html) whenever possible. When migrating to Lightning Web Components, use [lightning-formatted-text](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-formatted-text.html).

For more information, see [Aura Components in the ui Namespace Are Deprecated](https://help.salesforce.com/articleView?id=release-notes.rn_aura_ui_deprecate.htm&type=5&release=232).

## Usage Overview (Deprecated)

A `ui:outputText` component represents text output that is wrapped in an HTML `span` tag. We recommend using `lightning:formattedText` instead of `ui:outputText`.

`ui:outputText` can be used with `ui:inputText`, which takes in a text input. To apply Lightning Design System styling, we recommend that you use `lightning:input` instead of `ui:inputText`.

To display text, you can use an attribute value and bind it to the `ui:outputText` component.

```xml
<aura:attribute name="myText" type="String" default="some string" />

<ui:outputText value="{!v.myText}" />
```

The previous example renders the following HTML.

```html
<span dir="ltr" class="uiOutputText"> some string </span>
```

**note:** To display record data for Salesforce objects, use `lightning:outputField` with [`lightning:recordViewForm`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-record-view-form.html), or use [`lightning:recordForm`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-record-form.html). To display record data with a custom layout, use [`force:recordData`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/force-record-data.html).



**Specifications**



