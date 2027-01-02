---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 69a48df51c7c1cfc21b0c4b247432000e11d16a7447d8957447efb3684d483fd
title: Wire Apex Methods to Lightning Web Components
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/apex/apex-wire-method.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/apex-wire-method.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 309c1db2d9a8f19c6fe696da561e0dcec9c1085d4b7e21851ecd1f4ac4e5a3a8
products:
  - Salesforce Platform
---
# Wire Apex Methods to Lightning Web Components

To read Salesforce data, Lightning web components use a reactive wire service. Use `@wire` in a component’s JavaScript class to specify an Apex method. You can `@wire` a property or a function to receive the data. To operate on the returned data, `@wire` a function.

To use `@wire` to call an Apex method, annotate the Apex method with `@AuraEnabled(cacheable=true)`. A client-side Lightning Data Service cache is checked before issuing the network call to invoke the Apex method on the server. To refresh stale data, call `refreshApex()`, because Lightning Data Service doesn’t manage data provisioned by Apex.

Use this syntax to import an Apex method and wire it to a component.

```javascript
import apexMethodName from '@salesforce/apex/namespace.classname.apexMethodReference';
@wire(apexMethodName, { apexMethodParams })
propertyOrFunction;
```

- `apexMethodName`—A symbol that identifies the Apex method.
- `apexMethodReference`—The name of the Apex method to import.
- `classname`—The name of the Apex class.
- `namespace`—The namespace of the Salesforce organization. Specify a namespace unless the organization uses the default namespace (`c`), in which case don’t specify it.
- `apexMethodParams`—An object with properties that match the parameters of the `apexMethod`, if needed. If a parameter value is `null`, the method is called. If a parameter value is `undefined`, the method isn’t called. If the Apex method is overloaded, the choice of what method to call is non-deterministic (effectively random), and the parameters passed may cause errors now or in the future. Don't overload `@AuraEnabled` Apex methods.

  **important:** `apexMethodParams` is an object. To pass parameter values to an Apex method, pass an object whose properties match the parameters of the Apex method. For example, if the Apex method takes a string parameter, don’t pass a string directly. Instead, pass an object that contains a property whose value is a string. Using maps isn’t supported for both imperative and wired Apex calls. See [Pass Values to Apex](https://developer.salesforce.com/docs/platform/lwc/guide/apex-call-imperative.md#pass-values-to-apex).

- `propertyOrFunction`—A private property or function that receives the stream of data from the wire service. If a property is decorated with `@wire`, the results are returned to the property’s `data` property or `error` property. If a function is decorated with `@wire`, the results are returned in an object with a `data` property or an `error` property.

  **note:** The `data` property and the `error` property are hardcoded values in the API. You must use these values.

The return value from Apex is serialized if it contains a decimal value. If the decimal value has more than 15 digits of precision, the value is serialized as a JSON string to preserve exact precision. Otherwise, the value is serialized as a JSON number literal. This serialization prevents precision loss for high-precision decimal values that exceed JavaScript's double precision limits. You can handle these values as strings in JavaScript and convert the values as needed.

## Wire an Apex Method to a Property

Let’s look at the `apexWireMethodToProperty` component from the [lwc-recipes](https://github.com/trailheadapps/lwc-recipes) repo. This component prints a list of contacts returned by an Apex method.

![A list of contacts in the LWC recipes app.](https://developer.salesforce.com/media/apex_wire_to_prop.png)

To get its data, the component wires an Apex method. The Apex method makes a SOQL query that returns a list of contacts that each have a picture. (This component doesn’t render the pictures, but other sample components do.) As we’ve learned, to return a simple list of contacts, it’s best to use [`getListUi`](https://developer.salesforce.com/docs/platform/lwc/reference/reference-get-list-ui.md). But to use a SOQL query to select certain records, we must use an Apex method.

Remember that the method must be `static`, and `global` or `public`. The method must be decorated with `@AuraEnabled(cacheable=true)`.

```apex
public with sharing class ContactController {
    @AuraEnabled(cacheable=true)
    public static List<Contact> getContactList() {
        return [
            SELECT Id, Name, Title, Phone, Email, Picture__c
            FROM Contact
            WHERE Picture__c != null
            WITH SECURITY_ENFORCED
            LIMIT 10
        ];
    }
}
```

The component’s JavaScript code imports the Apex method and invokes it via the wire service. The wire service either provisions the list of contacts to the `contacts.data` property, or returns an error to the `contacts.error` property.

```
import { LightningElement, wire } from 'lwc';
import getContactList from '@salesforce/apex/ContactController.getContactList';

export default class ApexWireMethodToProperty extends LightningElement {
    @wire(getContactList) contacts;
}

```

The template uses the [`lwc:if`](https://developer.salesforce.com/docs/platform/lwc/reference/reference-directives.md) directive to check whether the `contacts.data` property is truthy. If it is, it iterates over it and renders the name of each contact. If `contacts.error` is truthy, the component renders `<c-error-panel>`.


```html
<!-- apexWireMethodToProperty.html -->
<template>
  <lightning-card title="ApexWireMethodToProperty" icon-name="custom:custom63">
    <div class="slds-m-around_medium">
      <template lwc:if={contacts.data}>
        <template for:each={contacts.data} for:item="contact">
          <p key={contact.Id}>{contact.Name}</p>
        </template>
      </template>
      <template lwc:elseif={contacts.error}>
        <c-error-panel errors={contacts.error}></c-error-panel>
      </template>
    </div>
  </lightning-card>
</template>
```

## Wire an Apex Method with a Dynamic Parameter

Now let’s wire an Apex method that takes a parameter. This component is also in the [lwc-recipes](https://github.com/trailheadapps/lwc-recipes) repo.

![A search field with the letters "Jo" and two contacts listed below it, Michael Jones and Jonathan Bradley.](https://developer.salesforce.com/media/apex_wire_params.png)

The Apex method takes a string parameter called `searchKey`, and returns a list of contacts whose name contains the string.

```apex
// ContactController.cls
public with sharing class ContactController {
    @AuraEnabled(cacheable=true)
    public static List<Contact> findContacts(String searchKey) {
        String key = '%' + searchKey + '%';
        return [
            SELECT Id, Name, Title, Phone, Email, Picture__c
            FROM Contact
            WHERE Name LIKE :key AND Picture__c != null
            WITH USER_MODE
            LIMIT 10
        ];
    }
}
```

The component’s JavaScript prefaces the value of the `searchKey` parameter with `$` to indicate that it’s dynamic and reactive. It references a property of the component instance. If its value changes, the template rerenders.

**important:** To `@wire` the component to the Apex method, the first parameter is a string, which is the name of the Apex method—in this case, `findContacts`. The second `@wire` parameter is an object that contains the parameters to pass to the Apex method. So, for example, even though `findContacts` takes a string, we don’t pass a string as the second `@wire` parameter. Instead, we pass an object that contains a property whose value is a string: `{ searchKey: '$searchKey' }`. (If the Apex method took another parameter, we would add another property to the object.)

```
import { LightningElement, wire } from 'lwc';
import findContacts from '@salesforce/apex/ContactController.findContacts';

/** The delay used when debouncing event handlers before invoking Apex. */
const DELAY = 300;

export default class ApexWireMethodWithParams extends LightningElement {
    searchKey = '';

    @wire(findContacts, { searchKey: '$searchKey' })
    contacts;

    handleKeyChange(event) {
        // Debouncing this method: Do not update the reactive property as long as this function is
        // being called within a delay of DELAY. This is to avoid a very large number of Apex method calls.
        window.clearTimeout(this.delayTimeout);
        const searchKey = event.target.value;
        // eslint-disable-next-line @lwc/lwc/no-async-operation
        this.delayTimeout = setTimeout(() => {
            this.searchKey = searchKey;
        }, DELAY);
    }
}

```

The template uses `searchKey` as the `value` of the `<lightning-input>` field.


```html
<!-- apexWireMethodWithParams.html -->
<template>
  <lightning-card title="ApexWireMethodWithParams" icon-name="custom:custom63">
    <div class="slds-m-around_medium">
      <lightning-input
        type="search"
        onchange={handleKeyChange}
        class="slds-m-bottom_small"
        label="Search"
        value={searchKey}
      ></lightning-input>
      <template lwc:if={contacts.data}>
        <template for:each={contacts.data} for:item="contact">
          <p key={contact.Id}>{contact.Name}</p>
        </template>
      </template>
      <template lwc:elseif={contacts.error}>
        <c-error-panel errors={contacts.error}></c-error-panel>
      </template>
    </div>
  </lightning-card>
</template>
```

**tip:** To watch a walk though of this sample code, see **Wire an Apex Method to a Property** in the [Lightning Web Components Video Gallery](https://developer.salesforce.com/tv/lwc-video-gallery/).

## Wire an Apex Method with Complex Parameters

This example demonstrates how to call an Apex method that takes an object as a parameter. The `@wire` syntax is the same for any Apex method, but this example shows a pattern for building and passing an object.

The component has three input fields that take a string, a number, and a number of list items that the component uses to generate a list. The Apex method simply concatenates and returns a string based on the values. When an input value changes, the `@wire` calls the Apex method and provisions new data.

![Form that gathers multiple data types to send to Apex.](https://developer.salesforce.com/media/apexWireMethodComplexParam.png)


```html
<!-- apexWireMethodWithComplexParams.html -->
<template>
  <lightning-card title="ApexWireMethodWithComplexParams" icon-name="custom:custom63">
    <div class="slds-var-m-around_medium">
      <lightning-input
        label="String"
        type="string"
        value={stringValue}
        class="string-input"
        onchange={handleStringChange}
      ></lightning-input>
      <lightning-input
        label="Number"
        type="number"
        min="0"
        max="100"
        value={numberValue}
        class="number-input"
        onchange={handleNumberChange}
      ></lightning-input>
      <lightning-input
        label="List items"
        type="number"
        min="0"
        max="10"
        value={listItemValue}
        class="list-item-input"
        onchange={handleListItemChange}
      ></lightning-input>
      <br />
      <template lwc:if={apexResponse.data}>
        <p>{apexResponse.data}</p>
      </template>
    </div>
    <template lwc:elseif={apexResponse.error}>
      <c-error-panel errors={error}></c-error-panel>
    </template>
  </lightning-card>
</template>
```

The Apex method takes an object, `CustomWrapper`.

```
public with sharing class ApexTypesController {
    @AuraEnabled(cacheable=true)
    public static String checkApexTypes(CustomWrapper wrapper) {
        // Using System.debug() isn't good practice for production applications.
        // It's used here to showcase how the received data looks like in Apex.
        System.debug(wrapper);
        // The values are based on the data that is defined in the
        // apexImperativeMethodWithComplexParams Lightning web component.
        String response =
            'You entered "' +
            wrapper.someString +
            '" as String, and "' +
            wrapper.someInteger +
            '" as Integer value. The list contained ' +
            wrapper.someList.size() +
            ' items.';
        return response;
    }
}

```

```
/**
 * Wrapper class used to demonstrate how we can pass complex paramters from LWC.
 */
public with sharing class CustomWrapper {
    @AuraEnabled
    public Integer someInteger { get; set; }
    @AuraEnabled
    public String someString { get; set; }
    @AuraEnabled
    public List<String> someList { get; set; }
}

```

To pass parameter values from a component to an Apex method, use an object. In this example, the Apex method takes an object, `CustomWrapper`, so the component builds a matching object to pass in the `@wire`.

```
import { LightningElement, wire } from 'lwc';
import checkApexTypes from '@salesforce/apex/ApexTypesController.checkApexTypes';

export default class ApexWireMethodWithComplexParams extends LightningElement {
    listItemValue = 0;
    numberValue = 50;
    stringValue = 'Some string';

    parameterObject = {
        someString: this.stringValue,
        someInteger: this.numberValue,
        someList: []
    };

    @wire(checkApexTypes, { wrapper: '$parameterObject' })
    apexResponse;

    handleStringChange(event) {
        this.parameterObject = {
            ...this.parameterObject,
            someString: (this.stringValue = event.target.value)
        };
    }

    handleNumberChange(event) {
        this.parameterObject = {
            ...this.parameterObject,
            someInteger: (this.numberValue = parseInt(event.target.value, 10))
        };
    }

    handleListItemChange(event) {
        const someList = [];
        for (let i = 0; i < event.target.value; i++) {
            someList.push(this.stringValue);
        }
        this.parameterObject = {
            ...this.parameterObject,
            someList
        };
    }
}

```

## Wire an Apex Method to a Function

Now let’s look at the `apexWireMethodToFunction` component from the [lwc-recipes](https://github.com/trailheadapps/lwc-recipes) repo. This component wires an Apex method call to a function. Because the results are provisioned to a function, the JavaScript can operate on the results. Also, the template accesses the data a bit differently than if results were provisioned to a property.

The rendered component is the same as `apexWireMethodToProperty` (except for the header).

![A list of contacts in the LWC recipes app.](https://developer.salesforce.com/media/apex_wire_to_function.png)

This component calls the same Apex method as `apexWireMethodToProperty`. The method must be `static`, and `global` or `public`. The method must be decorated with `@AuraEnabled(cacheable=true)`.

```apex
// ContactController.cls
public with sharing class ContactController {
    @AuraEnabled(cacheable=true)
    public static List<Contact> getContactList() {
        return [
            SELECT Id, Name, Title, Phone, Email, Picture__c
            FROM Contact
            WHERE Picture__c != null
            WITH USER_MODE
            LIMIT 10
        ];
    }
}
```

The component’s JavaScript code imports the Apex method and invokes it via the wire service. The wire service provisions the results to the `wiredContacts()` function via an object with either an `error` or `data` property. If the wire service provisions `data`, it’s assigned to `this.contacts`, which is used in the template. If it provisions `error`, it’s assigned to `this.error`, which is also used in the template. If the value of these properties change, the template rerenders.

```
import { LightningElement, wire } from 'lwc';
import getContactList from '@salesforce/apex/ContactController.getContactList';

export default class ApexWireMethodToFunction extends LightningElement {
    contacts;
    error;

    @wire(getContactList)
    wiredContacts({ error, data }) {
        if (data) {
            this.contacts = data;
            this.error = undefined;
        } else if (error) {
            this.error = error;
            this.contacts = undefined;
        }
    }
}

```

The template uses the `lwc:if` directive to check for the JavaScript `contacts` property. If it exists, it iterates over it and renders the name of each contact. If the `error` property exists, the component renders `<c-error-panel>`.


```html
<!-- apexWireMethodToFunction.html -->
<template>
  <lightning-card title="ApexWireMethodToFunction" icon-name="custom:custom63">
    <div class="slds-m-around_medium">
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

## Work with Multiple Wire Methods

To execute multiple wires consecutively, retrieve data from the first wire and use that data to retrieve more data from the second wire. To ensure that the wires execute consecutively, wait until the first wire completes before you set the required parameters for the second wire. For example, pass a property into the first wire, and then use that property with a second property for the second wire. Then use both properties in a separate function.

```javascript
property1;
property2;
@wire(myApexMethod1, {})
method1result({ data, error }) {
  if(data) {
    this.property1 = data;
    // call another function
    // to do something with property1 and property2
  }
}
@wire(myApexMethod2, {})
method2result({ data, error }) {
  if(data) {
    this.property2 = data;
    // call another function
    // do something with property1 and property2
  }
}
```

To pass in a property value that's dependent on a previous wire call, make the property reactive so that the wire provisions new data when the property's value changes. For an example, see [getPicklistValues](https://developer.salesforce.com/docs/platform/lwc/reference/wire-adapters/reference-wire-adapters-picklist-values.md).

```javascript
property1;
property2;

  @wire(myWireCall, { objectApiName: ACCOUNT_OBJECT })
  results({ error, data }) {
    if (data) {
      this.property1 = data.someField;
      this.error = undefined;
    } else if (error) {
      this.error = error;
      this.property1 = undefined;
    }
  }

  @wire(myOtherWireCall, { recordTypeId: "$property1", fieldApiName: RATING_FIELD })
  picklistResults({ error, data }) {
    if (data) {
      this.property2 = data;
      this.error = undefined;
    } else if (error) {
      this.error = error;
      this.property2 = undefined;
    }
  }

  doSomething() {
  // do something with property1 and property2
}
```

To work with multiple Apex method calls and then process the results when the component loads, you can call a common function when both property values are available.

**See Also**

- [Client-Side Caching of Apex Method Results](https://developer.salesforce.com/docs/platform/lwc/guide/apex-result-caching.md)
- [Use the Wire Service to Get Data](https://developer.salesforce.com/docs/platform/lwc/data/data-wire-service.md)
- [Lightning Web Components Video Gallery: Wire an Apex Method to a Property](https://developer.salesforce.com/tv/lwc-video-gallery)
