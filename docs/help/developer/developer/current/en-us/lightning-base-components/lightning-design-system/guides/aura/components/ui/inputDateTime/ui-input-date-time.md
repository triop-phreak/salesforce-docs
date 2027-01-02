---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7e1f8b5e1c08d3f7e6b7aa93ee67d43c1a458c7d84e87be24befbcefe5058d5c
title: Input Date Time (Deprecated)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/ui/inputDateTime/ui-input-date-time.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/ui-input-date-time.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3c2e2657c4602008a10d5e04e2e2bc6ee524d2eb34a0087d7f00b2e915e88a56
products:
  - Salesforce Platform
---
# Input Date Time (Deprecated)

**`ui:inputDateTime`**

Deprecated as of API version 47.0. We recommend migrating to Lightning Web Components and using the `lightning-input` component.

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App, Lightning Out (Beta), Standalone Lightning App


**Develop**


## Deprecation Guidelines

We recommend using [Lightning Web Components](https://developer.salesforce.com/docs/platform/lwc/guide/migrate-map-ui-components.html) whenever possible. When migrating to Lightning Web Components, use [lightning-input](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-input.html) with `datetime` type.

For more information, see [Aura Components in the ui Namespace Are Deprecated](https://help.salesforce.com/articleView?id=release-notes.rn_aura_ui_deprecate.htm&type=5&release=232).

## Usage Overview (Deprecated)

A `ui:inputDateTime` component represents a date and time input field, which is rendered as an HTML `input` tag of type `text` on desktop. To apply Lightning Design System styling, we recommend that you use `lightning:input` with `type="datetime-local"` instead of `ui:inputDateTime`.

Web apps running on mobiles and tablets use an input field of type `datetime-local` for all browsers except Internet Explorer. The value is displayed based on the locale of the browser, for example, `MMM d, yyyy` and `h:mm:ss a`, which is returned by `$Locale.dateFormat` and `$Locale.timeFormat`.

This is a basic set up of a pair of date and time field with a date picker icon. The client-side controller sets the current date and time in the fields. On desktop, the `input` tag is wrapped in a `form` tag; the date and time fields display as two separate fields. The time picker displays a list of time in 30-minute increments.

```xml
<!-- Component markup -->

<aura:attribute name="today" type="DateTime" />

<ui:inputDateTime
  aura:id="expdate"
  label="Expense Date"
  class="form-control"
  value="{!v.today}"
  displayDatePicker="true"
/>
```

```javascript
/** Client-Side Controller **/
var today = new Date();
// Convert the date to an ISO string
component.set("v.today", today.toISOString());
```

## Selecting A Date and Time on Mobile Devices

When viewed on a mobile or tablet, the `ui:inputDateTime` component uses the native date and time picker, and the `format` attribute is not supported in this case. We recommend using the value change handler to retrieve date and time value change on the input field. On iOS devices, selecting a date and time on the date picker triggers the change handler on the component but the value is bound only on the blur event. This example binds the date value to a value change handler.

```xml
<aura:component>

  <aura:attribute name="myDateTime" type="DateTime" />

  <!-- Value change handler -->

  <aura:handler name="change" value="{!v.myDateTime}" action="{!c.handleValueChange}" />

  <ui:inputDateTime
    aura:id="mySelectedDateTime"
    label="Select a date and time"
    value="{!v.myDateTime}"
  />

</aura:component>
```

**note:** To create forms for Salesforce objects without using Apex controllers, use `lightning:inputField` with [`lightning:recordEditForm`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-record-edit-form.html), or use [`lightning:recordForm`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-record-form.html). To create an input field for different data types, use [`lightning:input`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-input.html).



**Specifications**



