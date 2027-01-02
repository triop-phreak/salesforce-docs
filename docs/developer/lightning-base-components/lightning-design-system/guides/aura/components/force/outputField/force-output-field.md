---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7a402da9de1ca4a46a0826f6e3408e1253436476f67cf55aa3dd61ef30f7bab6
title: Output Field
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/force/outputField/force-output-field.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/force-output-field.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 88ecbede24bec6b0568bdb2817a851182e13082f1ffbf944ae6f6eb6a35299db
products:
  - Salesforce Platform
---
# Output Field

**`force:outputField`**

Provides a concrete type-specific output component implementation based on the data to which it is bound.

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App


**Develop**


Represents a read-only display of a value for a field on a Salesforce object. This component respects the attributes of the associated field and how it should be displayed. For example, if the component contains a date and time value, then the default output value contains the date and time in the user's locale.

**note:** `force:outputField` has been superseded by [`lightning:outputField`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-output-field.html). To display record data without using Apex controllers, use `lightning:outputField` with [`lightning:recordViewForm`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-record-view-form.html), or use [`lightning:recordForm`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-record-form.html). To create a generic output field, use a component like [`lightning:formattedText`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-formatted-text.html) or `lightning:formattedName` and so on. For example, use `lightning:formattedEmail` to display an email address with the `mailto:` protocol. Alternatively, use `lightning:formattedRichText` to display rich text, which includes linking for URLs and email addresses.

This example displays data for a contact name. Bind the field using the `value` attribute and provide a default value to initialize the object.

```xml
<aura:component controller="ContactController">
  <aura:attribute name="contact" type="Contact" default="{ 'sobjectType': 'Contact' }" />
  <aura:handler name="init" value="{!this}" action="{!c.doInit}" />
  <force:outputField value="{!v.contact.Name}" />
</aura:component>
```

To load record data, wire up the container component to an Apex controller that returns the contact.

```apex
public with sharing class ContactController {
    @AuraEnabled
    public static Contact getContact() {
        return [select Id, Name from Contact Limit 1];
    }
}
```

Pass the contact data to the component via a client-side controller.

```javascript
({
  doInit: function (component, event, helper) {
    var action = component.get("c.getContact");
    action.setCallback(this, function (response) {
      var state = response.getState();
      if (state === "SUCCESS") {
        component.set("v.contact", response.getReturnValue());
        console.log(response.getReturnValue());
      }
    });
    $A.enqueueAction(action);
  },
});
```

## Usage Considerations

`force:outputField` doesn't use the Lightning Design System styling. If you're using `force:outputField` in a standalone app, this component doesn't support Lightning Design System styling from `force:slds`.



**Specifications**



