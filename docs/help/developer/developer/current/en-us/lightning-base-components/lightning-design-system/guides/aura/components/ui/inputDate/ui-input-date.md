---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fcc13e88bfa8a774274c6ed8485c27ec5cf8c573e6eff646218ab4316c8b8f75
title: Input Date (Deprecated)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/ui/inputDate/ui-input-date.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/ui-input-date.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 30bae792117c50cae88100181a45a77695d8a06be743ad07c553a972c559c9e3
products:
  - Salesforce Platform
---
# Input Date (Deprecated)

**`ui:inputDate`**

Deprecated as of API version 47.0. We recommend migrating to Lightning Web Components and using the `lightning-input` component.

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App, Lightning Out (Beta), Standalone Lightning App


**Develop**


## Deprecation Guidelines

We recommend using [Lightning Web Components](https://developer.salesforce.com/docs/platform/lwc/guide/migrate-map-ui-components.html) whenever possible. When migrating to Lightning Web Components, use [lightning-input](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-input.html) with `date` type.

For more information, see [Aura Components in the ui Namespace Are Deprecated](https://help.salesforce.com/articleView?id=release-notes.rn_aura_ui_deprecate.htm&type=5&release=232).

## Usage Overview (Deprecated)

A `ui:inputDate` component represents a date input field, which is rendered as an HTML `input` tag of type `text` on desktop. To apply Lightning Design System styling, we recommend that you use `lightning:input` with `type="date"` instead of `ui:inputDate`.

Web apps running on mobiles and tablets use an input field of type `date` for all browsers except Internet Explorer. The value is displayed based on the locale of the browser, for example, `MMM d, yyyy`, which is returned by `$Locale.dateFormat`.

This is a basic set up of a date field with a date picker icon, which displays the field value `Jan 30, 2014` based on the locale format. On desktop, the `input` tag is wrapped in a `form` tag.

```xml
<ui:inputDate aura:id="dateField" label="Birthday" value="2014-01-30" displayDatePicker="true" />
```

## Selecting A Date on Mobile Devices

When viewed on a mobile or tablet, the `ui:inputDate` component uses the native date picker, and the `format` attribute is not supported in this case. We recommend using the value change handler to retrieve date value change on the input field. On iOS devices, selecting a date on the date picker triggers the change handler on the component but the value is bound only on the blur event. This example binds the date value to a value change handler.

```xml
<aura:component>

  <aura:attribute name="myDate" type="Date" />

  <!-- Value change handler -->

  <aura:handler name="change" value="{!v.myDate}" action="{!c.handleValueChange}" />

  <ui:inputDate
    aura:id="mySelectedDate"
    label="Select a date"
    displayDatePicker="true"
    value="{!v.myDate}"
  />

</aura:component>
```

**note:** To create forms for Salesforce objects without using Apex controllers, use `lightning:inputField` with [`lightning:recordEditForm`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-record-edit-form.html), or use [`lightning:recordForm`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-record-form.html). To create an input field for different data types, use [`lightning:input`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-input.html).



**Specifications**



