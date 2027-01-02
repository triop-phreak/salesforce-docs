---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fa4845d1e8430d23b48cf9a361fc0b91fb9f49441275203cc6648344a3dd196a
title: Call Apex Methods Imperatively
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/apex/apex-call-imperative.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/apex-call-imperative.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 21f163f25e34fdbd91eaca6812ba4f697d384ff64aead8d628b92989d68e96a5
products:
  - Salesforce Platform
---
# Call Apex Methods Imperatively

To control when the method invocation occurs (for example, in response to clicking a button), call the method imperatively. When you call a method imperatively, you receive only a single response. Compare this behavior with `@wire`, which delegates control to the framework and results in a stream of values being provisioned.

In the following scenarios, you must call an Apex method imperatively as opposed to using `@wire`.

- To call a method that isn’t annotated with `cacheable=true`, which includes any method that inserts, updates, or deletes data.
- To control when the invocation occurs.
- To work with objects that aren’t [supported by User Interface API](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_get_started_supported_objects.htm), like Task and Event.
- To call a method from an ES6 module that doesn’t extend `LightningElement`

If an Apex method is marked with `@AuraEnabled(cacheable=true)`, a client-side Lightning Data Service cache is checked before issuing the network call to invoke the Apex method on the server. However, Lightning Data Service doesn’t manage data provisioned by Apex. Therefore, to refresh stale data, invoke the Apex method and then call [notifyRecordUpdateAvailable(recordIds)](https://developer.salesforce.com/docs/platform/lwc/reference/reference-notify-record-update.md) to update the Lightning Data Service cache.

## Call an Apex Method

Let’s look at the [apexImperativeMethod component](https://github.com/trailheadapps/lwc-recipes/blob/main/force-app/main/default/lwc/apexImperativeMethod) from the [lwc-recipes](https://github.com/trailheadapps/lwc-recipes) repo that uses the same `getContactList` class as our previous examples. Instead of wiring it, when a user clicks a button, the component calls `getContactList()`.

![A Load Contacts button with a list of contacts underneath.](https://developer.salesforce.com/media/apex_imperative.png)

The imported function returns a promise. This code provides a one-time resolution given a set of parameters, whereas [`@wire(apexMethod)`](https://developer.salesforce.com/docs/platform/lwc/guide/apex-wire-method.md) provides a stream of values and supports dynamic parameters.

```
import { LightningElement } from 'lwc';
import getContactList from '@salesforce/apex/ContactController.getContactList';

export default class ApexImperativeMethod extends LightningElement {
    contacts;
    error;

    async handleLoad() {
        try {
            this.contacts = await getContactList();
            this.error = undefined;
        } catch (error) {
            this.contacts = undefined;
            this.error = error;
        }
    }
}

```

```
public with sharing class ContactController {
    @AuraEnabled(cacheable=true)
    public static List<Contact> getContactList() {
        return [
            SELECT Id, Name, Title, Phone, Email, Picture__c
            FROM Contact
            WHERE Picture__c != NULL
            WITH USER_MODE
            LIMIT 10
        ];
    }
}
```

The template uses `lwc:if` to render the list of contacts. It also uses `for:each` to iterate over the contacts.

```
<template>
  <lightning-card title="ApexImperativeMethod" icon-name="custom:custom63">
    <div class="slds-m-around_medium">
      <p class="slds-m-bottom_small">
        <lightning-button label="Load Contacts" onclick={handleLoad}></lightning-button>
      </p>
      <template lwc:if={contacts}>
        <template for:each={contacts} for:item="contact">
          <p key={contact.Id}>{contact.Name}</p>
        </template>
      </template>
      <template lwc:elseif={error}>
        <c-error-panel errors={error}></c-error-panel>
      </template>
    </div>
  </lightning-card>
</template>
```

## Call an Apex Method with Parameters

Pass parameters values to an Apex method in an object whose properties match the parameters of the Apex method. For example, if the Apex method takes a string parameter, don’t pass a string directly. Instead, pass an object that contains a property whose value is a string.

![Enter characters in a seach field and click Search to return a list of contacts.](https://developer.salesforce.com/media/apexImperativeWithParams.png)

```
import { LightningElement } from 'lwc';
import findContacts from '@salesforce/apex/ContactController.findContacts';

export default class ApexImperativeMethodWithParams extends LightningElement {
    searchKey = '';
    contacts;
    error;

    handleKeyChange(event) {
        this.searchKey = event.target.value;
    }

    async handleSearch() {
        try {
            this.contacts = await findContacts({ searchKey: this.searchKey });
            this.error = undefined;
        } catch (error) {
            this.error = error;
            this.contacts = undefined;
        }
    }
}

```

```
public with sharing class ContactController {
    @AuraEnabled(cacheable=true)
    public static List<Contact> findContacts(String searchKey) {
        String key = '%' + searchKey + '%';
        return [
            SELECT Id, Name, Title, Phone, Email, Picture__c
            FROM Contact
            WHERE Name LIKE :key AND Picture__c != NULL
            WITH USER_MODE
            LIMIT 10
        ];
    }
}
```

**tip:** To call a method with an object parameter, check out [the `apexImperativeMethodWithComplexParams` component](https://github.com/trailheadapps/lwc-recipes/tree/main/force-app/main/default/lwc/apexImperativeMethodWithComplexParams) in the [lwc-recipes](https://github.com/trailheadapps/lwc-recipes/tree/main/force-app/main/default/lwc) repo.

## Pass Values to Apex

When you pass values such as record data from LWC to Apex, use JavaScript objects or arrays. Map values are not serialized when passed to Apex methods.

Using maps isn’t supported for both imperative and wired Apex calls. The improper use of maps, such as with `map[key] = val`, allowed the data to be passed with Lightning Web Security (LWS) disabled. However, this usage no longer works when LWS is enabled. Furthermore, `map.set(key, val)` isn’t supported for passing values to Apex.

```javascript
//Don’t do this
Map map = new Map();
map.set(key, val);
apexMethod({map});
```

You can use a JavaScript object like this.

```javascript
import { LightningElement, wire } from "lwc";
import apexMethod from "@salesforce/apex/ReadValues.apexMethod";

export default class ApexValueExample extends LightningElement {
  objVal = {};

  val;

  connectedCallback() {
    this.objVal["one"] = "two";
    this.loadValue();
  }

  async loadValue() {
    this.val = await apexMethod({ theValues: this.objVal });
  }

  @wire(apexMethod, { theValues: "$objVal" })
  propertyOrFunction;
}
```

## Handle Errors in Imperative Apex Calls

When you call [Apex imperatively](https://developer.salesforce.com/docs/platform/lwc/apex/apex-call-imperative.md), use the try/catch block to handle errors.

```javascript
async handleApexMethod() {
  try {
    this.records = await getApexMethod();
    this.error = undefined;
  } catch (error) {
    this.records = undefined;
    this.error = error;
  }
}
```

Alternatively, you can also use the syntax of a promise like this.

```javascript
getContactList()
  .then((result) => {
    // handle result
  })
  .catch((error) => {
    // handle errors
  });
```

The Apex method calls the `then` or `catch` block depending if there's an error. Calling the `then` and `catch` blocks happens asynchronously, so you can't put the whole `getContactList()` method within a try-catch block.

In this case, the `catch` block handle errors from both the Apex method and the `then` block. If the `getContactList()` Apex method throws an exception, you can handle it in the `catch` block. If the Apex method runs successfully, your code in the `then` runs next. And if there's an error in the `then` block, you can also handle it in the `catch` block. See [Handle Errors from Apex](https://developer.salesforce.com/docs/platform/lwc/guide/apex-error-handling.md).

**See Also**

- [Wire Apex Methods to Lightning Web Components](https://developer.salesforce.com/docs/platform/lwc/guide/apex-wire-method.md)
- [getRecordNotifyChange(recordIds) (Deprecated)](https://developer.salesforce.com/docs/platform/lwc/reference/reference-get-record-notify.md)
- [_Security for Lightning Components_: Avoid Mutating Objects](https://developer.salesforce.com/docs/platform/lightning-components-security/guide/lws-mutation-alternatives.html)
- [_MDN Web Docs_: Rewriting a Promise chain with an async function](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function#rewriting_a_promise_chain_with_an_async_function)
- [Write Jest Tests: Test Imperative Apex Methods](https://developer.salesforce.com/docs/platform/lwc/testing/unit-testing-using-jest-create-tests.md#test-imperative-apex-methods)
