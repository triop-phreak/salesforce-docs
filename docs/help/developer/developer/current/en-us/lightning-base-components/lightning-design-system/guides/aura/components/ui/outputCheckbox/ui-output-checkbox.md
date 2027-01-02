---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3b0d1e2c80fd7fecb7717ed7b8600b2c8782eaaf30aa09dbf05a2921ccdbb7f4
title: Output Checkbox (Deprecated)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/ui/outputCheckbox/ui-output-checkbox.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/ui-output-checkbox.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a588db54c7cd0c23b763a146605f999695a04133d2694a06bf8c79cfdcc96015
products:
  - Salesforce Platform
---
# Output Checkbox (Deprecated)

**`ui:outputCheckbox`**

Deprecated as of API version 47.0. We recommend migrating to Lightning Web Components and using the `lightning-input` component.

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App, Lightning Out (Beta), Standalone Lightning App


**Develop**


## Deprecation Guidelines

We recommend using [Lightning Web Components](https://developer.salesforce.com/docs/platform/lwc/guide/migrate-map-ui-components.html) whenever possible. When migrating to Lightning Web Components, use [lightning-input](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-input.html) with `checkbox` type and set `readonly` to `true`.

For more information, see [Aura Components in the ui Namespace Are Deprecated](https://help.salesforce.com/articleView?id=release-notes.rn_aura_ui_deprecate.htm&type=5&release=232).

## Usage Overview (Deprecated)

A `ui:outputCheckbox` component represents a checkbox that is rendered as an HTML `img` tag. This component can be used with `ui:inputCheckbox`, which enables users to select or deselect the checkbox. To select or deselect the checkbox, set the `value` attribute to `true` or `false`. To display a checkbox, you can use an attribute value and bind it to the `ui:outputCheckbox` component.

```xml
<aura:attribute name="myBool" type="Boolean" default="true" />

<ui:outputCheckbox value="{!v.myBool}" />
```

The previous example renders the following HTML.

```html
<img class="checked uiImage uiOutputCheckbox" alt="checkbox checked" src="path/to/checkbox" />
```

**note:** To display record data for Salesforce objects, use `lightning:outputField` with [`lightning:recordViewForm`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-record-view-form.html), or use [`lightning:recordForm`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-record-form.html). To display record data with a custom layout, use [`force:recordData`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/force-record-data.html).



**Specifications**



