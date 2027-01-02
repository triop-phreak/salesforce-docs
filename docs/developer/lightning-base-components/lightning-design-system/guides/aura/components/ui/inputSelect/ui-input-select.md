---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 67ae04f81a7242c1a9ec6c7eb55ae416eb65230a8a11b644d5390103b56f34ca
title: Input Select (Deprecated)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/ui/inputSelect/ui-input-select.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/ui-input-select.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d4d426fd4cca58a915ad42c575dd13b85db95aea95aa6bd97cfa7382084d440b
products:
  - Salesforce Platform
---
# Input Select (Deprecated)

**`ui:inputSelect`**

Deprecated as of API version 47.0. We recommend migrating to Lightning Web Components and using the `lightning-combobox` component.

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App, Lightning Out (Beta), Standalone Lightning App


**Develop**


## Deprecation Guidelines

We recommend using [Lightning Web Components](https://developer.salesforce.com/docs/platform/lwc/guide/migrate-map-ui-components.html) whenever possible. When migrating to Lightning Web Components, use [lightning-combobox](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-combobox.html) for desktop devices. To support mobile screens, use the HTML `select` element.

For more information, see [Aura Components in the ui Namespace Are Deprecated](https://help.salesforce.com/articleView?id=release-notes.rn_aura_ui_deprecate.htm&type=5&release=232).

## Usage Overview (Deprecated)

A `ui:inputSelect` component is rendered as an HTML `select` element. To apply Lightning Design System styling, we recommend that you use `lightning:select` instead of `ui:inputSelect`.

`ui:inputSelect` contains options, represented by the `ui:inputSelectOption` components. To enable multiple selections, set `multiple="true"`. To wire up any client-side logic when an input value is selected, use the `change` event.

```xml
<ui:inputSelect multiple="true">

  <ui:inputSelectOption text="All Primary" label="All Contacts" value="true" />

  <ui:inputSelectOption text="All Primary" label="All Primary" />

  <ui:inputSelectOption text="All Secondary" label="All Secondary" />

</ui:inputSelect>
```

`v.value` represents the option's HTML `selected` attribute, and `v.text` represents the option's
HTML `value` attribute.

## Generating Options with `aura:iteration`

You can use `aura:iteration` to iterate over a list of items to generate options. This example iterates over a list of items and handles the change event.

```xml
<aura:attribute
  name="contactLevel"
  type="String[]"
  default="Primary Contact, Secondary Contact, Other"
/>

<ui:inputSelect aura:id="levels" label="Contact Levels" change="{!c.onSelectChange}">

  <aura:iteration items="{!v.contactLevel}" var="level">

    <ui:inputSelectOption text="{!level}" label="{!level}" />

  </aura:iteration>

</ui:inputSelect>
```

When the selected option changes, this client-side controller retrieves the new text value.

```javascript
onSelectChange : function(component, event, helper) {
    var selected = component.find("levels").get("v.value");
    //do something else
}
```

## Generating Options Dynamically

Generate the options dynamically on component initialization using a controller-side action.

```xml
<aura:component>

  <aura:handler name="init" value="{!this}" action="{!c.doInit}" />

  <ui:inputSelect label="Select me:" class="dynamic" aura:id="InputSelectDynamic" />

</aura:component>
```

The following client-side controller generates options using the options attribute on the `ui:inputSelect` component. `v.options` takes in the list of objects and converts them into list options. The `opts` object constructs `InputOption` objects to create the `ui:inputSelectOptions` components within `ui:inputSelect`. Although the sample code generates the options during initialization, the list of options can be modified anytime when you manipulate the list in `v.options`. The component automatically updates itself and rerenders with the new options.

```javascript
({
  doInit: function (cmp) {
    var opts = [
      { class: "optionClass", label: "Option1", value: "opt1", selected: "true" },
      { class: "optionClass", label: "Option2", value: "opt2" },
      { class: "optionClass", label: "Option3", value: "opt3" },
    ];
    cmp.find("InputSelectDynamic").set("v.options", opts);
  },
});
```

`class` is a reserved keyword that might not work with older versions of Internet Explorer. We recommend using `"class"` with double quotes. If you’re reusing the same set of options on multiple drop-down lists, use different attributes for each set of options. Otherwise, selecting a different option in one list also updates other list options bound to the same attribute.

```xml
<aura:attribute name="options1" type="String" />

<aura:attribute name="options2" type="String" />

<ui:inputSelect aura:id="Select1" label="Select1" options="{!v.options1}" />

<ui:inputSelect aura:id="Select2" label="Select2" options="{!v.options2}" />
```

## Usage Considerations

Using `ui:inputSelect` with Lightning Runtime for Flows is supported, but empty option labels are not supported. To create a picklist field on an object and set an empty default value, use a formula inside the flow to substitute empty values to a value like `--EMPTY--`. Using the substitute value ensures that the empty picklist value does not get replaced by the label of the picklist variable created in the flow.



**Specifications**



