---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bd5155ee9e1546e6aa365768a4cfa6ecbf596479e0a308bcab0793463f449260
title: Output Date Time (Deprecated)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/ui/outputDateTime/ui-output-date-time.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/ui-output-date-time.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e923d7eab844975d3611ebd0032afdfb5e49a97881c004db113cdf3cc20b65eb
products:
  - Salesforce Platform
---
# Output Date Time (Deprecated)

**`ui:outputDateTime`**

Deprecated as of API version 47.0. We recommend migrating to Lightning Web Components and using the `lightning-formatted-date-time` or `lightning-formatted-time` component.

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App, Lightning Out (Beta), Standalone Lightning App


**Develop**


## Deprecation Guidelines

We recommend using [Lightning Web Components](https://developer.salesforce.com/docs/platform/lwc/guide/migrate-map-ui-components.html) whenever possible. When migrating to Lightning Web Components, use [lightning-formatted-date-time](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-formatted-date-time.html) or [lightning-formatted-time](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-formatted-time.html).

For more information, see [Aura Components in the ui Namespace Are Deprecated](https://help.salesforce.com/articleView?id=release-notes.rn_aura_ui_deprecate.htm&type=5&release=232).

## Usage Overview (Deprecated)

A `ui:outputDateTime` component represents a date and time output that is wrapped in an HTML `span` tag. We recommend using `lightning:formattedDateTime` instead of `ui:outputDateTime`.

This component can be used with `ui:inputDateTime`, which takes in a date input. To apply Lightning Design System styling, we recommend that you use `lightning:input` with `type="datetime-local"` instead of `ui:inputDateTime`.

`ui:outputDateTime` retrieves the browser's locale information and displays the date accordingly. To display a date and time, you can use an attribute value and bind it to the `ui:outputDateTime` component.

```xml
<aura:attribute name="myDateTime" type="Date" default="2014-09-29T00:17:08z" />

<ui:outputDateTime value="{!v.myDateTime}" />
```

The previous example renders the following HTML.

```html
<span class="uiOutputDateTime">Sep 29, 2014 12:17:08 AM</span>
```

**note:** To display record data for Salesforce objects, use `lightning:outputField` with [`lightning:recordViewForm`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-record-view-form.html), or use [`lightning:recordForm`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-record-form.html). To display record data with a custom layout, use [`force:recordData`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/force-record-data.html).



**Specifications**



