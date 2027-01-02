---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f16bd6683ea01ed8c526c37ca9c7d85130dddcc5f8e60de089557bc4f8cd8c06
title: Input Default Error (Deprecated)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/ui/inputDefaultError/ui-input-default-error.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/ui-input-default-error.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 20e482976846787a7a4462093348d7ff91fc2f2cffb3d573bc22c144bfe2a4e1
products:
  - Salesforce Platform
---
# Input Default Error (Deprecated)

**`ui:inputDefaultError`**

Deprecated as of API version 47.0. We recommend migrating to Lightning Web Components and using the `lightning-input` component.

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App, Lightning Out (Beta), Standalone Lightning App


**Develop**


## Deprecation Guidelines

We recommend using [Lightning Web Components](https://developer.salesforce.com/docs/platform/lwc/guide/migrate-map-ui-components.html) whenever possible. When migrating to Lightning Web Components, use [lightning-input](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-input.html) with built-in field validation.

For more information, see [Aura Components in the ui Namespace Are Deprecated](https://help.salesforce.com/articleView?id=release-notes.rn_aura_ui_deprecate.htm&type=5&release=232).

## Usage Overview (Deprecated)

`ui:inputDefaultError` is the default error handling for your input components. This component displays as a list of errors below the field. Field-level error messages can be added using `set("v.errors")`. You can use the error atribute to show the error message. For example, this component validates if the input is a number.

```xml
<aura:component>
   Enter a number:
  <ui:inputNumber aura:id="inputCmp" label="number" />

  <ui:button label="Submit" press="{!c.doAction}" />

</aura:component>
```

This client-side controller displays an error if the input is not a number.

```javascript
doAction : function(component, event) {
    var inputCmp = cmp.find("inputCmp");
    var value = inputCmp.get("v.value");
    if (isNaN(value)) {
        inputCmp.set("v.errors", [{message:"Input not a number: " + value}]);
    } else {
        //clear error
        inputCmp.set("v.errors", null);
    }
}
```

Alternatively, you can provide your own `ui:inputDefaultError` component. This example returns an error message if the `warnings` attribute contains any messages.

```xml
<aura:component>
  <aura:attribute name="warnings" type="String[]" description="Warnings for input text" />
   Enter a number:
  <ui:inputNumber aura:id="inputCmp" label="number" />

  <ui:button label="Submit" press="{!c.doAction}" />
  <ui:inputDefaultError aura:id="number" value="{!v.warnings}" />
</aura:component>
```

This client-side controller diplays an error by adding a string to the `warnings` attribute.

```javascript
doAction : function(component, event) {
    var inputCmp = component.find("inputCmp");
    var value = inputCmp.get("v.value");

    // is input numeric?
    if (isNaN(value)) {
       component.set("v.warnings", "Input is not a number");
    } else {
       // clear error
       component.set("v.warnings", null);
    }
}
```

**note:** To create forms for Salesforce objects without using Apex controllers, use `lightning:inputField` with [`lightning:recordEditForm`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-record-edit-form.html), or use [`lightning:recordForm`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-record-form.html). To create an input field for different data types, use [`lightning:input`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-input.html).



**Specifications**



