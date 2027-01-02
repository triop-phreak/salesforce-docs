---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ae7907e7cdf0f1ea5997f82665bc6e28403e46c0f2423728a4d7c620869d96bd
title: Set Flow Input Variables
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/use/use-flow-embed-input-variables-example.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/use-flow-embed-input-variables-example.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2aadfb09217d597bea623cc91e180aeac083726b8596f4c79e8e9d144656cde4
products:
  - Salesforce Platform
---
# Set Flow Input Variables

When you embed a flow in a custom `lightning-flow` component, give the flow more context by initializing its variables. To create a flow in your component, set the `lightning-flow` component’s `flow-api-name` attribute to the API name of the flow that you want to use.

To use this component, build a flow with the Salesforce Flow Builder first. The component includes the navigation buttons Back, Next, Pause, and Finish.

**note:** If your flow has custom Lightning web components or Aura components, then you can’t use `lightning-flow` on Experience Cloud sites that use Lightning Web Runtime.

## Create Input Variables for the Flow

In the component's Javascript file, create a list of maps and pass that list to the `flow-input-variables` attribute.

**note:** You can only set variables at the beginning of an interview, and the variables you set must allow input access. If you reference a variable that doesn’t allow input access, attempts to set the variable are ignored.

For each variable that you set, provide the variable's name, type, and value. For type, use the API name for the flow data type. For example, for a record variable use **SObject**, for a text variable use String.

```javascript
{
  name : "varName",
  type : "flowDataType",
  value : valueToSet
},
{
  name : "varName",
  type : "flowDataType",
  value : [ value1, value2 ]
}, ...
```

This method in the JavaScript file returns an array of values for a number variable, a date collection variable, and a couple of record variables. The Record data type in Flow Builder corresponds to **SObject** here.

```javascript
// myComponent.js
get inputVariables() {
  return [
    { name: 'numVar', type: 'Number', value: 30 },
    { name: 'dateColl', type: 'String', value: [ '2016-10-27', '2017-08-01' ] },
    // Sets values for fields in the account record (sObject) variable.
    // Id uses the value of the accountId property. Rating uses a string.
    { name: 'account', type: 'SObject', value: {
      'Id': this.accountId,
      'Rating': 'Warm'
    }},
    // Set the contact record (sObject) variable to the value of the contact property.
    // We're assuming the property contains the entire sObject for a contact record.
    { name: 'contact', type: 'SObject', value: this.contact }
  ]
}
```

## Example: Pass Account Data to the Flow

This example component gets an account via an Apex controller. The Apex controller passes the data to the flow's record variable through a wire in the JavaScript file.


```html
<!-- myComponent.html -->
<template>
  <lightning-flow flow-api-name="myFlow" flow-input-variables={inputVariables}> </lightning-flow>
</template>
```

```apex
// AccountController.apex
public with sharing class AccountController {
    @AuraEnabled(cacheable=true)
    public static Account getAccount() {
        return [SELECT Id, Name, LastModifiedDate, FROM Account LIMIT 1];
    }
}
```

```javascript
// myComponent.js
import { LightningElement, track, wire } from "lwc";
import getAccount from "@salesforce/apex/AccountController.getAccount";

export default class MyComponent extends LightningElement {
  @track
  inputVariables = [];

  @wire(getAccount)
  getAccountFromApex({ error, data }) {
    if (error) {
      console.log("Failed to get account data.");
    } else if (data) {
      this.inputVariables = [
        {
          name: "account",
          type: "SObject",
          value: data,
        },
      ];
    }
  }
}
```
