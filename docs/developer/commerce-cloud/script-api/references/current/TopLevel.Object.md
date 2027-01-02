---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9e1398e9c01121657270164359d28aa719d2a735fd2a705cae84e317a3335d15
title: Class Object
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/TopLevel.Object.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 367a3f453036d05f5a50190a699fef5cc27665a5793d0096955b30b9ab8ca64b
products:
  - B2C Commerce
---

# Class Object

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)

The _Object_ object is the foundation of all native JavaScript objects. Also,
the _Object_ object can be used to generate items in your scripts with behaviors
that are defined by custom properties and/or methods. You generally start by creating
a blank object with the constructor function and then assign values to new properties
of that object.



## Constructor Summary

| Constructor | Description |
| --- | --- |
| [Object](#object)() | Object constructor. |

## Method Summary

| Method | Description |
| --- | --- |
| static [assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object)([Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md), [Object...](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)) | Copies the values of all of the enumerable own properties from one or more source objects to a target object. |
| static [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject)([Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)) | Creates a new object based on a prototype object. |
| static [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object)([Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md), [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)) | Creates a new object based on a prototype object and additional property definitions. |
| static [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object)([Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md), [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)) | Defines or modifies properties of the passed object. |
| static [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object)([Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md), [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md), [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)) | Defines or modifies a single property of the passed object. |
| static [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject)([Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)) | Returns the enumerable property names and their values of the passed object. |
| static [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject)([Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)) | Freezes the passed object. |
| static [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable)([Iterable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Iterable.md)) | Creates a new object with defined properties. |
| static [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object)([Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md), [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)) | Returns the descriptor for a single property of the passed object. |
| static [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject)([Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)) | Returns an arrays containing the names of all enumerable and non-enumerable properties owned by the passed object. |
| static [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject)([Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)) | Returns an array containing the symbol of all symbol properties owned by the passed object. |
| static [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject)([Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)) | Returns the prototype of the passed object. |
| [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Returns Boolean true if at the time the current object's instance was created  its constructor (or literal assignment) contained a property with a name that  matches the parameter value. |
| static [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object)([Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md), [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)) | Checks if the two values are equal in terms of being the same value. |
| static [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject)([Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)) | Returns if new properties can be added to an object. |
| static [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject)([Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)) | Returns if the object is frozen. |
| [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject)([Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)) | Returns true if the current object and the object passed as a prameter conincide  at some point along each object's prototype inheritance chain. |
| static [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject)([Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)) | Returns if the object is sealed. |
| static [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject)([Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)) | Returns the enumerable property names of the passed object. |
| static [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject)([Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)) | Makes the passed object non-extensible. |
| [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Return true if the specified property exposes itself to for/in property  inspection through the object. |
| static [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject)([Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)) | Seals the passed object. |
| static [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object)([Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md), [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)) | Changes the prototype of the passed object. |
| [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring)() | Converts the object to a localized String. |
| [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring)() | Converts the object to a String. |
| [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof)() | Returns the object's value. |
| static [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)([Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)) | Returns the enumerable property values of the passed object. |

## Constructor Details

### Object()
- Object()
  - : Object constructor.


---

## Method Details

### assign(Object, Object...)
- static assign(target: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md), sources: [Object...](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - : Copies the values of all of the enumerable own properties from one or more source objects to a target object.

    **Parameters:**
    - target - The target object.
    - sources - The source objects.

    **Returns:**
    - The target object.

    **API Version:**
**note:** Available from version 21.2.

---

### create(Object)
- static create(prototype: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - : Creates a new object based on a prototype object.

    **Parameters:**
    - prototype - The prototype for the new object.

    **Returns:**
    - The newly created object.


---

### create(Object, Object)
- static create(prototype: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md), properties: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - : Creates a new object based on a prototype object and additional property definitions.
      The properties are given in the same format as described for [defineProperties(Object, Object)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object).


    **Parameters:**
    - prototype - The prototype for the new object.
    - properties - The property definitions.

    **Returns:**
    - The newly created object.


---

### defineProperties(Object, Object)
- static defineProperties(object: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md), properties: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - : Defines or modifies properties of the passed object.
      A descriptor for a property supports these properties: configurable, enumerable, value, writable, set and get.


    **Parameters:**
    - object - The object to change.
    - properties - The new property definitions.

    **Returns:**
    - The modified object.


---

### defineProperty(Object, Object, Object)
- static defineProperty(object: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md), propertyKey: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md), descriptor: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - : Defines or modifies a single property of the passed object.
      A descriptor for a property supports these properties: configurable, enumerable, value, writable, set and get.


    **Parameters:**
    - object - The object to change.
    - propertyKey - The property name.
    - descriptor - The property descriptor object.

    **Returns:**
    - The modified object.


---

### entries(Object)
- static entries(object: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): [Array](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Array.md)
  - : Returns the enumerable property names and their values of the passed object.

    **Parameters:**
    - object - The object to get the enumerable property names from.

    **Returns:**
    - An array of key/value pairs ( as two element arrays ) that holds all the enumerable properties of the given object.

    **API Version:**
**note:** Available from version 22.7.

---

### freeze(Object)
- static freeze(object: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - : Freezes the passed object. Properties can't be added or removed from the frozen object. Also, definitions of
      existing object properties can't be changed. Although property values are immutable, setters and getters can be
      called.


    **Parameters:**
    - object - The object to be frozen.

    **Returns:**
    - The frozen object.


---

### fromEntries(Iterable)
- static fromEntries(properties: [Iterable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Iterable.md)): [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - : Creates a new object with defined properties. The properties are defined by an iterable that produces two element array like objects, which are the key-value pairs.
      Iterables are e.g. [Array](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Array.md), [Map](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Map.md) or any other [Iterable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Iterable.md).


    **Parameters:**
    - properties - The properties.

    **Returns:**
    - The newly created object.

    **API Version:**
**note:** Available from version 22.7.

---

### getOwnPropertyDescriptor(Object, Object)
- static getOwnPropertyDescriptor(object: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md), propertyKey: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - : Returns the descriptor for a single property of the passed object.

    **Parameters:**
    - object - The property owning object.
    - propertyKey - The property to look for.

    **Returns:**
    - The descriptor object for the property or `undefined` if the property does not exist.


---

### getOwnPropertyNames(Object)
- static getOwnPropertyNames(object: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): [Array](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Array.md)
  - : Returns an arrays containing the names of all enumerable and non-enumerable properties owned by the passed object.

    **Parameters:**
    - object - The object owning properties.

    **Returns:**
    - An array of strings that are the properties found directly in the passed object.


---

### getOwnPropertySymbols(Object)
- static getOwnPropertySymbols(object: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): [Array](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Array.md)
  - : Returns an array containing the symbol of all symbol properties owned by the passed object.

    **Parameters:**
    - object - The object owning properties.

    **Returns:**
    - An array of symbol properties found directly in the passed object.

    **API Version:**
**note:** Available from version 21.2.

---

### getPrototypeOf(Object)
- static getPrototypeOf(object: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - : Returns the prototype of the passed object.

    **Parameters:**
    - object - The object to get the prototype from.

    **Returns:**
    - The prototype object or `null` if there is none.


---

### hasOwnProperty(String)
- hasOwnProperty(propName: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Returns Boolean true if at the time the current object's instance was created
      its constructor (or literal assignment) contained a property with a name that
      matches the parameter value.


    **Parameters:**
    - propName - the property name of the object's property.

    **Returns:**
    - true if at the object contains a property that matches the parameter,
      false otherwise.



---

### is(Object, Object)
- static is(value1: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md), value2: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Checks if the two values are equal in terms of being the same value. No coercion is performed, thus -0 and
      +0 is not equal and NaN is equal to NaN.


    **Parameters:**
    - value1 - The first value.
    - value2 - The second value.

    **Returns:**
    - `true` if both values are the same value else `false`.

    **API Version:**
**note:** Available from version 21.2.

---

### isExtensible(Object)
- static isExtensible(object: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Returns if new properties can be added to an object. By default new objects are extensible. The methods
      [freeze(Object)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [seal(Object)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject) and [preventExtensions(Object)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject) make objects
      non-extensible.


    **Parameters:**
    - object - The object to check.

    **Returns:**
    - `true` if new properties can be added else `false`.


---

### isFrozen(Object)
- static isFrozen(object: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Returns if the object is frozen.

    **Parameters:**
    - object - The object to check.

    **Returns:**
    - `true` if the object is frozen else `false`.


---

### isPrototypeOf(Object)
- isPrototypeOf(prototype: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Returns true if the current object and the object passed as a prameter conincide
      at some point along each object's prototype inheritance chain.


    **Parameters:**
    - prototype - the object to test.

    **Returns:**
    - true if the current object and the object passed as a prameter conincide
      at some point, false otherwise.



---

### isSealed(Object)
- static isSealed(object: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Returns if the object is sealed.

    **Parameters:**
    - object - The object to check.

    **Returns:**
    - `true` if the object is sealed else `false`.


---

### keys(Object)
- static keys(object: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): [Array](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Array.md)
  - : Returns the enumerable property names of the passed object.

    **Parameters:**
    - object - The object to get the enumerable property names from.

    **Returns:**
    - An array of strings that holds all the enumerable properties of the given object.


---

### preventExtensions(Object)
- static preventExtensions(object: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - : Makes the passed object non-extensible. This means that no new properties can be added to this object.

    **Parameters:**
    - object - The object to make non-extensible.

    **Returns:**
    - The passed object.


---

### propertyIsEnumerable(String)
- propertyIsEnumerable(propName: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Return true if the specified property exposes itself to for/in property
      inspection through the object.


    **Parameters:**
    - propName - the property to test.

    **Returns:**
    - true if the specified property exposes itself to for/in property
      inspection through the object, false otherwise.



---

### seal(Object)
- static seal(object: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - : Seals the passed object. This means properties can't be added or removed. Also, property definitions of
      existing properties can't be changed.


    **Parameters:**
    - object - The object to be frozen.

    **Returns:**
    - The sealed object.


---

### setPrototypeOf(Object, Object)
- static setPrototypeOf(object: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md), prototype: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - : Changes the prototype of the passed object.

    **Parameters:**
    - object - The object whose prototype should change.
    - prototype - The object to set as the new prototype.

    **Returns:**
    - The object with the changed prototype.

    **API Version:**
**note:** Available from version 21.2.

---

### toLocaleString()
- toLocaleString(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Converts the object to a localized String.

    **Returns:**
    - a localized version of the object.


---

### toString()
- toString(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Converts the object to a String.

    **Returns:**
    - the String representation of the object.


---

### valueOf()
- valueOf(): [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - : Returns the object's value.

    **Returns:**
    - the object's value.


---

### values(Object)
- static values(object: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): [Array](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Array.md)
  - : Returns the enumerable property values of the passed object.

    **Parameters:**
    - object - The object to get the enumerable property values from.

    **Returns:**
    - An array of values that holds all the enumerable properties of the given object.

    **API Version:**
**note:** Available from version 22.7.

---


