---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c7c2bd283361620fa2e0297cf838c6d9a3f77d2ef11a0845417d25a247077813
title: "Example: SObject Input for Invocable Actions"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/use/use-flow-custom-property-editor-literal-sobject-action-example.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/use-flow-custom-property-editor-literal-sobject-action-example.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 30cbddb893fce9b9c58da180fa27022f1521055ee55679e5b596c25a96235531
products:
  - Salesforce Platform
---
# Example: SObject Input for Invocable Actions

This example creates a custom property editor component named `createContactActionEditor` for an invocable action that uses a Contact object input parameter. An invocable action is an Apex method that you can add to your flow. In Flow Builder, an admin uses text fields to set the invocable action’s contact input parameter. When users run a flow for this example, the invocable action stores a new contact.

This Apex class file defines the `createContact` method that can run as an invocable action and its input variables. The `@InvocableMethod` annotation identifies the method that can run as an invocable action. The `@InvocableVariable` annotation identifies the variables used by the invocable method.

The invocable method registers the custom property editor component in the `configurationEditor` modifier. The component namespace is `c` unless the org has a custom namespace. If the org has a custom namespace, use that namespace to register the custom property editor component. For this example, the name of the component is `c-create-contact-action-editor`.

```apex
//CreateContactAction.cls
global class CreateContactAction {
    global class CreateContactRequest {

        @InvocableVariable
        global Contact contact;
    }

    global class CreateContactResult {
        @InvocableVariable
        global Boolean isSuccess;

        @InvocableVariable
        global String errorMessage;

        @InvocableVariable
        global String contactId;
   }

    @InvocableMethod(label='Create Contact' configurationEditor='c-create-contact-action-editor')
    global static List<CreateContactResult> createContact(List<CreateContactRequest> requests) {
        List<CreateContactResult> results = new List<CreateContactResult>();
            for(CreateContactRequest request : requests){
        results.add(insertContact(request));
        }
        return results;
    }

    public static CreateContactResult insertContact(CreateContactRequest request) {
        List<Contact> contactList = new List<Contact>();
        contactList.add(request.contact);

        Database.SaveResult[] srList = Database.insert(contactList, true);

        CreateContactResult contactResult = new CreateContactResult();
            for(Database.SaveResult sr: srList) {
                if (sr.isSuccess()) {
                    contactResult.isSuccess = sr.isSuccess();
                    contactResult.contactId = sr.getId();
                }
                else {
                    for(Database.Error err : sr.getErrors()) {
                        contactResult.errorMessage = err.getStatusCode() + ': ' + err.getMessage();
                    }
                }
            }

    return contactResult;
    }
}
```

Here’s the configuration file for `CreateContactAction`.

```xml
<!--CreateContactAction.cls-meta.xml-->

<?xml version="1.0" encoding="UTF-8"?>
<ApexClass xmlns="urn:metadata.tooling.soap.sforce.com" fqn="CreateContactAction">
    <apiVersion>53.0</apiVersion>
    <status>Active</status>
</ApexClass>

```

These HTML, CSS, JavaScript, and configuration files define the custom property editor component `createContactActionEditor` for the action.

The component’s HTML template defines the UI for the custom property editor in Flow Builder.


```html
<!--createContactActionEditor.html-->

<template>
  <div class="slds-m-top_small">
    <h2 class="slds-text-heading_medium slds-p-around_xx-small lgc-bg-inverse">
      Contact Primary Information
    </h2>

    <lightning-input
      label="First Name"
      value={defaultContact.FirstName}
      onchange={handleFirstNameChange}
    >
    </lightning-input>

    <lightning-input
      label="Last Name"
      value={defaultContact.LastName}
      onchange={handleLastNameChange}
    >
    </lightning-input>
  </div>

  <div class="slds-m-top_small">
    <h2 class="slds-text-heading_medium slds-p-around_xx-small lgc-bg-inverse">Contact Source</h2>

    <lightning-input
      label="European Country Code"
      value={defaultContact.European_Country_Code__c}
      onchange={handleCountryCodeChange}
    >
    </lightning-input>
  </div>
</template>
```

This example shows the custom property editor UI.

![Create Contact action's custom property editor in Flow Builder](https://developer.salesforce.com/media/flow_custom_property_editor_create_contact.png)

When the custom property editor component is initialized, its JavaScript class receives a copy of the flow metadata from Flow Builder. When the admin changes a value in the custom property editor, the custom property editor component dispatches an event to propagate the change back to Flow Builder.

**note:** Use `@api` properties to capture data from flows. Use events to report changes to flows at run time.

```javascript
//createContactActionEditor.js

import { LightningElement, api } from "lwc";

export default class CreateContactActionEditor extends LightningElement {
  @api
  inputVariables;

  defaultContact = {
    attributes: {
      type: "Contact",
    },
    European_Country_Code__c: "FRA",
  };

  get contact() {
    const param = this.inputVariables.find(({ name }) => name === "contact");
    return param && param.value;
  }

  handleFirstNameChange(event) {
    this.defaultContact["FirstName"] = event.detail.value;
    this.handleContact();
  }

  handleLastNameChange(event) {
    this.defaultContact["LastName"] = event.detail.value;
    this.handleContact();
  }

  handleCountryCodeChange(event) {
    this.defaultContact["European_Country_Code__c"] = event.detail.value;
    this.handleContact();
  }

  handleContact() {
    const newValue = JSON.stringify(this.defaultContact);
    const valueChangedEvent = new CustomEvent("configuration_editor_input_value_changed", {
      bubbles: true,
      cancelable: false,
      composed: true,
      detail: {
        name: "contact",
        newValue,
        newValueDataType: "SObject",
      },
    });
    this.dispatchEvent(valueChangedEvent);
  }
}
```

Flow Builder has a [JavaScript interface](https://developer.salesforce.com/docs/platform/lwc/use/use-flow-custom-property-editor-interface.md) for communicating with a custom property editor. This JavaScript class uses the `inputVariables` interface.

When the custom property editor is initialized, `inputVariables` receives the value of the input variable in the invocable action from Flow Builder. The default values are set for type and `European_Country_Code__c`. When you use a literal value for an input that’s an sObject data type, specify the `type` value such as `Contact`.

The `inputVariables` data structure includes the name, value, and data type for each input variable.

```javascript
[{
    name: 'contact',
    value: '{
        "attributes": {
            "type": "Contact"
        },
        "FirstName" : "",
        "LastName": "",
        "European_Country_Code__c" : "FRA"
    }',
    valueDataType: 'SObject'
}]

```

The `get contact()` method gets the value for the input variable for use in the custom property editor.

When an admin enters a value for an input in the custom property editor, the `handleContact` method dispatches a `configuration_editor_input_value_changed` event to Flow Builder. Flow Builder receives the event and updates the value in the flow.

Here’s the configuration file for `createContactActionEditor`.

```xml
<!---createContactActionEditor.js-meta.xml-->
<?xml version="1.0" encoding="UTF-8"?>
<LightningComponentBundle xmlns="http://soap.sforce.com/2006/04/metadata">
    <apiVersion>53.0</apiVersion>
    <!--isExposed can be true or false-->
    <isExposed>true</isExposed>
</LightningComponentBundle>
```
