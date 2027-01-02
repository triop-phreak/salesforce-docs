---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2b53981934596211fb642f152734abf18a5d8063ac2bece2735f35f408bf2fd9
title: Input Field
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/force/inputField/force-input-field.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/force-input-field.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ab160d73a7d8ca4fe7ae11f1801662ea6f0df03b3dea55ff7031e752e71b26bc
products:
  - Salesforce Platform
---
# Input Field

**`force:inputField`**

Provides a concrete type-specific input component implementation based on the data to which it is bound.

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App


**Develop**


`force:inputField` represents an input field that corresponds to a field on a Salesforce object. This component respects the attributes of the associated field. For example, if the component is a number field with 2 decimal places, then the default input value contains the same number of decimal places. It loads the input field according to the field type. If the component corresponds to a date field, a date picker is displayed in the field. Dependent picklists and rich text fields are not supported. State and country fields in addresses display as read-only fields. Required fields are not enforced client-side.

**note:** `force:inputField` has been superseded by [`lightning:inputField`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-input-field.html). To create forms for Salesforce objects without using Apex controllers, use `lightning:inputField` with [`lightning:recordEditForm`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-record-edit-form.html), or use [`lightning:recordForm`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-record-form.html). To create a generic input field, use [`lightning:input`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-input.html).

This example creates an input field that displays data for a contact name. Bind the field using the `value` attribute and provide a default value to initialize the object.

```xml
<aura:component controller="ContactController">
    <aura:attribute name="contact" type="Contact"
               default="{ 'sobjectType': 'Contact' }"/>
    <aura:handler name="init" value="{!this}" action="{!c.doInit}" />
    <force:inputField aura:id="firstname" value="{!v.contact.FirstName}" change="{!c.handleChange}"/>
    <force:inputField aura:id="lastname" value="{!v.contact.LastName}" change="{!c.handleChange}"/>
</aura:component>
```

In this example, the `v.contact.FirstName` expression binds the value to the `FirstName` field on the contact. To load record data, wire up the container component to an Apex controller that returns the contact.

```apex
public with sharing class ContactController {
    @AuraEnabled
    public static Contact getContact() {
        return [select Id, FirstName, LastName from Contact Limit 1];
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

  handleChange: function (cmp, event, helper) {
    var firstname = cmp.find("firstname").get("v.value");
    var lastname = cmp.find("lastname").get("v.value");
  },
});
```

## Usage Considerations

Multi-select picklists display the API name of the field on the label, for example, `MyPicklistField__c`.

`force:inputField` doesn't use the Lightning Design System styling. If you're using `force:inputField` in a standalone app, this component doesn't support Lightning Design System styling from `force:slds`.

## Events

`change`

The event fired when the user changes the content of the input field and leaves the field.



**Specifications**



