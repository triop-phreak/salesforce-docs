---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8bfe9e057b753484e81b104b8a969a9e3d0ecd087f5e7144d501b6b022811c10
title: Navigate to a Record’s Create Page with Default Field Values
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/use/use-navigate-default.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/use-navigate-default.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6c06c7ecb799c4b197586b7a7ca5d338b200dffb28ce4cca4f9fcec227337fc1
products:
  - Salesforce Platform
---
# Navigate to a Record’s Create Page with Default Field Values

To launch a record’s create page with prepopulated field values, use `lightning/pageReferenceUtils` and `lightning/navigation` together.

The [`lightning/pageReferenceUtils`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-page-reference-utils) module provides the `encodeDefaultFieldValues()` and `decodeDefaultFieldValues()` functions, which encode default field values into a string and decode them. Assign an encoded string to the `pageReference.state.defaultFieldValues` attribute in a `standard__objectPage` page reference.

With standard actions, the default field values pass through the URL to the object as a string, and the redirect and replace is handled for you. With override actions, you are responsible for decoding the string of default field values from the URL.

**tip:** In the lwc-recipes sample repo, see the [`navToNewRecordWithDefaults`](https://github.com/trailheadapps/lwc-recipes/tree/master/force-app/main/default/lwc/navToNewRecordWithDefaults) component.

**note:** If you’re launching a flow from a Quick Action in a Salesforce Console app, and the flow contains a custom LWC that navigates to a record create page with default values, those default values are sometimes not saved.

## Launch a Contact Record with Default Field Values Using a Standard Action

This example launches a record’s create page with prepopulated default values.

This example HTML includes the link to create a contact.


```html
<!-- navToNewRecordWithDefaults.html -->
<template>
  <lightning-button
    name="new-with-defaults"
    label="Go to New Contact with Defaults"
    class="slds-m-around_medium"
    onclick={navigateToNewContactWithDefaults}>
  </lightning-button>
</template>
```

To encode the default field values into a string, pass them to `encodeDefaultFieldValues()`. Assign the encoded string to the `state.defaultFieldValues` property in the page reference.

```javascript
// navToNewRecordWithDefaults.js
import { LightningElement } from "lwc";
import { NavigationMixin } from "lightning/navigation";
import { encodeDefaultFieldValues } from "lightning/pageReferenceUtils";

export default class NavToNewRecordWithDefaults extends NavigationMixin(LightningElement) {
  navigateToNewContactWithDefaults() {
    const defaultValues = encodeDefaultFieldValues({
      FirstName: "Morag",
      LastName: "de Fault",
      LeadSource: "Other",
    });

    console.log(defaultValues);

    this[NavigationMixin.Navigate]({
      type: "standard__objectPage",
      attributes: {
        objectApiName: "Contact",
        actionName: "new",
      },
      state: {
        defaultFieldValues: defaultValues,
      },
    });
  }
}
```

## Send Dynamic Fields and Values

To dynamically create or modify your default values before passing them to the `Navigate` function, specify the values in `connectedCallback()`.

Here's how you can update the previous example to send several dynamic fields and values.

```javascript
//navToNewRecordWithDynamicValues.js
import { LightningElement } from "lwc";
import { NavigationMixin } from "lightning/navigation";
import { encodeDefaultFieldValues } from "lightning/pageReferenceUtils";

export default class NavToNewRecordWithDynamicValues extends NavigationMixin(LightningElement) {
  // An object that stores default values for the sObject
  obj = {
    FirstName: "Morag",
    LastName: "de Fault",
  };

  companyName = "Demo";
  newFieldName = "Company";

  connectedCallback() {
    // Dynamically adding a static field name and value
    this.obj.LeadSource = "Other";
    this.obj.LastName = "Some other name";

    // Dynamically adding a dynamic field name and value
    this.obj[this.newFieldName] = this.companyName;
  }

  navigateToNewContactWithDefaults() {
    const defaultValues = encodeDefaultFieldValues(this.obj);
  }
}
```

## Handle Default Field Values Using an Override Action

To override standard action behavior with a custom solution, wrap your module inside an Aura component.


```html
// auraOverrideWrapper.cmp
<aura:component implements="lightning:actionOverride">
  <c:lwcNewAccountOverride></c:lwcNewAccountOverride>
</aura:component>
```

The `lwcNewAccountOverride` component includes a form for a new account record page that displays default field values.


```html
<!-- lwcNewAccountOverride.html -->
<template>
  <lightning-record-edit-form object-api-name="Account" onsuccess={handleAccountCreated}>
    <lightning-input-field field-name="Name" value={dfv_AccountName}> </lightning-input-field>
    <lightning-input-field field-name="NumberOfEmployees" value={dfv_NumberOfEmployees}>
    </lightning-input-field>
    <lightning-input-field field-name="OwnerId" value={dfv_OwnerId}> </lightning-input-field>
    <lightning-input-field field-name="CustomCheckbox__c" value={dfv_CustomCheckbox}>
    </lightning-input-field>

    <lightning-button class="slds-m-top_small" type="submit" label="Create"> </lightning-button>
  </lightning-record-edit-form>
</template>
```

With override actions, you are responsible for decoding the string of default field values from the URL.

This example uses `CurrentPageReference` to read the default field values from `state` and get the encoded string. It then passes the string to `decodeDefaultFieldValues()` to decode it and handle the account creation.

This example is similar to prepopulating field values using `lightning-record-edit-form`, except that here the `defaultFieldValues` are dynamically generated when navigating to the form.

To perform an override with `currentPageReference.state.defaultFieldValues`, encode the string with `encodeDefaultFieldValues()` in the same component, such as from `connectedCallback()`. See the previous sections for examples on encoding the string.

```javascript
// lwcNewAccountOverride.js
import { LightningElement, wire } from "lwc";
import { CurrentPageReference } from "lightning/navigation";
import { decodeDefaultFieldValues } from "lightning/pageReferenceUtils";

export default class LwcNewAccountOverride extends LightningElement {
  @wire(CurrentPageReference)
  setCurrentPageReference(currentPageReference) {
    // defaultFieldValues must correspond to an encoded string
    if (currentPageReference.state.defaultFieldValues) {
      const dfvObject = decodeDefaultFieldValues(currentPageReference.state.defaultFieldValues);
      this.dfv_AccountName = dfvObject.Name;
      this.dfv_NumberOfEmployees = dfvObject.NumberOfEmployees;
      // Handling required for boolean because we don't support boolean field types
      this.dfv_CustomCheckbox = dfvObject.CustomCheckbox__c === "true";
      this.dfv_OwnerId = dfvObject.OwnerId;
    }
  }

  dfv_AccountName = "";
  dfv_NumberOfEmployees = "";
  dfv_OwnerId = "";
  dfv_CustomCheckbox = false;

  // Run code when account is created
  handleAccountCreated() {}
}
```

**important:** All encoded default field values are passed to the record create page as strings. For example, `35000` is passed into the page as a string instead of a number, and the Boolean values `true` and `false` are passed as strings.

To use this code, from Setup, enter `Object Manager`. On the Account object, create a checkbox field with the API name `CustomCheckbox__c`. Then select **Buttons, Links, and Actions** and edit the **New** action. For **Lightning Experience Override**, select **Lightning component** and select the `c:auraOverrideWrapper` component.

**See Also**

- [Component Reference: lightning-page-reference-utils](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-page-reference-utils/)
