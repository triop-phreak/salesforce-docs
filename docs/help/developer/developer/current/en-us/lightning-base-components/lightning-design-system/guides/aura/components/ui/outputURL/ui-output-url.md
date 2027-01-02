---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d4e7559ecc715f989dec612fba1ab6e9378322fa850a52657ba8ccdeae66504a
title: Output URL (Deprecated)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/ui/outputURL/ui-output-url.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/ui-output-url.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9ce105395dd779ac7ccdd9e990bccfb706c92410a74b39d6865f3755849b2afc
products:
  - Salesforce Platform
---
# Output URL (Deprecated)

**`ui:outputUrl`**

Deprecated as of API version 47.0. We recommend migrating to Lightning Web Components and using the `lightning-formatted-url` component.

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App, Lightning Out (Beta), Standalone Lightning App


**Develop**


## Deprecation Guidelines

We recommend using [Lightning Web Components](https://developer.salesforce.com/docs/platform/lwc/guide/migrate-map-ui-components.html) whenever possible. When migrating to Lightning Web Components, use [lightning-formatted-url](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-formatted-url.html).

For more information, see [Aura Components in the ui Namespace Are Deprecated](https://help.salesforce.com/articleView?id=release-notes.rn_aura_ui_deprecate.htm&type=5&release=232).

## Usage Overview (Deprecated)

A `ui:outputURL` component represents a URL that is wrapped in an HTML `a` tag. We recommend using `lightning:formattedUrl` instead of `ui:outputURL`.

`ui:outputURL` can be used with `ui:inputURL`, which takes in a URL input. To apply Lightning Design System styling, we recommend that you use `lightning:input` with `type="url"` instead of `ui:inputURL`.

To display a URL, you can use an attribute value and bind it to the `ui:outputURL` component.

```xml
<aura:attribute name="myURL" type="String" default="http://www.google.com" />

<ui:outputURL value="{!v.myURL}" label="Search" />
```

The previous example renders the following HTML.

```html
<a href="http://www.google.com" class="uiOutputURL">Search</a>
```

**note:** To display record data for Salesforce objects, use `lightning:outputField` with [`lightning:recordViewForm`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-record-view-form.html), or use [`lightning:recordForm`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-record-form.html). To display record data with a custom layout, use [`force:recordData`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/force-record-data.html).



**Specifications**



