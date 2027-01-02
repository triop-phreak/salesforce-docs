---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1221314b481067932d281d0e88fefc8c3a25034c098fac93159df93d928e33ed
title: Output Date (Deprecated)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/ui/outputDate/ui-output-date.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/ui-output-date.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a36f1070a039be050bf73e52fd8d918860a9de5e4242b748ce5ea73c43374d22
products:
  - Salesforce Platform
---
# Output Date (Deprecated)

**`ui:outputDate`**

Deprecated as of API version 47.0. We recommend migrating to Lightning Web Components and using the `lightning-formatted-date-time` component.

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App, Lightning Out (Beta), Standalone Lightning App


**Develop**


## Deprecation Guidelines

We recommend using [Lightning Web Components](https://developer.salesforce.com/docs/platform/lwc/guide/migrate-map-ui-components.html) whenever possible. When migrating to Lightning Web Components, use [lightning-formatted-date-time](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-formatted-date-time.html).

For more information, see [Aura Components in the ui Namespace Are Deprecated](https://help.salesforce.com/articleView?id=release-notes.rn_aura_ui_deprecate.htm&type=5&release=232).

## Usage Overview (Deprecated)

A `ui:outputDate` component represents a date output in the YYYY-MM-DD format and is wrapped in an HTML `span` tag. We recommend using `lightning:formattedDateTime` instead of `ui:outputDate`.

`ui:outputDate` can be used with `ui:inputDate`, which takes in a date input. To apply Lightning Design System styling, we recommend that you use `lightning:input` with `type="date"` instead of `ui:inputDate`.

`ui:outputDate` retrieves the browser's locale information and displays the date accordingly. To display a date, you can use an attribute value and bind it to the `ui:outputDate` component.

```xml
<aura:attribute name="myDate" type="Date" default="2014-09-29" />

<ui:outputDate value="{!v.myDate}" />
```

The previous example renders the following HTML.

```html
<span class="uiOutputDate">Sep 29, 2014</span>
```

**note:** To display record data for Salesforce objects, use `lightning:outputField` with [`lightning:recordViewForm`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-record-view-form.html), or use [`lightning:recordForm`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-record-form.html). To display record data with a custom layout, use [`force:recordData`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/force-record-data.html).



**Specifications**



