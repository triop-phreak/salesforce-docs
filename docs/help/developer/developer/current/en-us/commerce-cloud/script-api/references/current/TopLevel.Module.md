---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9d69d2c7038b9231df2a7f0980abff8746caa590bbf83f3bbcca4f09d353b70c
title: Class Module
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/TopLevel.Module.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Module.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5c25d2a568ce257bab21d178b46bacc421f333baa38fb5915cfa7a5c4937ba87
products:
  - B2C Commerce
---

# Class Module

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [TopLevel.Module](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Module.md)

CommonJS modules are JavaScript files that are loaded using the [require(String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.global.md#requirestring)
function. This function returns a module object, which wraps the script code from the file. Within a module
implementation, the module object can be accessed via the [module](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.global.md#module) variable.


A module has a unique absolute id. The same module may be resolved by [require(String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.global.md#requirestring)
for different path arguments, like relative paths (starting with "./" or "../"), or absolute paths. See the
documentation of require for more details about the lookup procedure.


Every module object has an [exports](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Module.md#exports) property which can be used by the module implementation to expose its
public functions or properties. Only functions and properties that are explicitly exported are accessible from other
modules, all others are private and not visible. For convenience, the global [exports](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.global.md#exports) variable
is by default also initialized with the [module.exports](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Module.md#exports) property of the current module.
In the most simple case, module elements can be exposed by adding them to the exports object, like:


```
// Greeting.js
exports.sayHello = function() {
    return 'Hello World!';
};
```


This is equivalent to:


```
// Greeting.js
module.exports.sayHello = function() {
    return 'Hello World!';
};
```


With the above implementation, a caller (for example another module in the same directory) could call the module
function like this:


```
var message = require('./Greeting').sayHello();
```


It is also possible to replace the whole module exports object with a completely different value, for example with a
function:


```
// Greeting.js
module.exports = function sayHello() {
    return 'Hi!';
}
```


Now the result of require would be a function, which can be invoked directly like:


```
var message = require('./Greeting')();
```


This construction can be used for exporting constructor functions, so that a module becomes something like a class:


```
// Greeting.js
function Greeting()
{
    this.message = 'Hi!';
}

Greeting.prototype.getMessage = function() {
    return this.message;
}

module.exports = Greeting;
```


which would be used like:


```
var Greeting = require('./Greeting');
var m = new Greeting().getMessage();
```



## Property Summary

| Property | Description |
| --- | --- |
| [cartridge](#cartridge): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) | The name of the cartridge which contains the module. |
| [exports](#exports): [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md) | The exports of the module. |
| [id](#id): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) | The absolute, normalized id of the module, which uniquely identifies it. |
| [superModule](#supermodule): [Module](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Module.md) | The module (if exists) that is overridden by this module. |

## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Property Details

### cartridge
- cartridge: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : The name of the cartridge which contains the module.


---

### exports
- exports: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - : The exports of the module.


---

### id
- id: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : The absolute, normalized id of the module, which uniquely identifies it. A call to the
      [global.require(String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.global.md#requirestring) function with this id would resolve this module.



---

### superModule
- superModule: [Module](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Module.md)
  - : The module (if exists) that is overridden by this module. The super module would have the same path as the
      current module but its code location would be checked later in the lookup sequence. This property is useful to
      reuse functionality implemented in overridden modules.



---


