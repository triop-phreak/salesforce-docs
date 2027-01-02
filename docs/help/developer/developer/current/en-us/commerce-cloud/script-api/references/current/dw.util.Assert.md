---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 22ac9dfae0a32e81ab45162184977d3ef92cd71d6cc2cfe02727323bab5778ae
title: Class Assert
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.util.Assert.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Assert.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 69eba3696b18aeb9c90bc595c4eeb6ef6bf6e16ca8bdbcf5592fce6918b2525d
products:
  - B2C Commerce
---

# Class Assert

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.util.Assert](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Assert.md)

The Assert class provides utility methods for assertion events.


## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

| Method | Description |
| --- | --- |
| static [areEqual](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Assert.md#areequalobject-object)([Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md), [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)) | Propagates an assertion  if the specified objects are not equal. |
| static [areEqual](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Assert.md#areequalobject-object-string)([Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md), [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Propagates an assertion using the specified message  if the specified objects are not equal. |
| static [areNotEqual](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Assert.md#arenotequalobject-object)([Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md), [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)) | Propagates an assertion  if the specified objects are equal. |
| static [areNotEqual](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Assert.md#arenotequalobject-object-string)([Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md), [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Propagates an assertion using the specified message  if the specified objects are equal. |
| static [areSame](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Assert.md#aresameobject-object)([Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md), [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)) | Propagates an assertion  if the specified objects are not the same. |
| static [areSame](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Assert.md#aresameobject-object-string)([Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md), [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Propagates an assertion using the specified message  if the specified objects are not the same. |
| static [fail](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Assert.md#fail)() | Propagates a failure assertion. |
| static [fail](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Assert.md#failstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Propagates a failure assertion using the  specified message. |
| static [isEmpty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Assert.md#isemptyobject)([Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)) | Propagates an assertion  if the specified check does not evaluate to  an empty object. |
| static [isEmpty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Assert.md#isemptyobject-string)([Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Propagates an assertion using the specified message  if the specified check does not evaluate to  an empty object. |
| static [isFalse](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Assert.md#isfalseboolean)([Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)) | Propagates an assertion if the  specified check does not evaluate to false. |
| static [isFalse](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Assert.md#isfalseboolean-string)([Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Propagates an assertion using the specified message  if the specified check does not evaluate to false. |
| static [isInstanceOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Assert.md#isinstanceofobject-object)([Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md), [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)) | Propagates an assertion if the specified object 'arg' is not an instance  of the specified class 'clazz'. |
| static [isInstanceOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Assert.md#isinstanceofobject-object-string)([Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md), [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Propagates an assertion using the specified message  if the specified object is not an instance of the specified class. |
| static [isNotEmpty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Assert.md#isnotemptyobject)([Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)) | Propagates an assertion  if the specified object is empty. |
| static [isNotEmpty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Assert.md#isnotemptyobject-string)([Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Propagates an assertion using the specified message  if the specified object is empty. |
| static [isNotNull](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Assert.md#isnotnullobject)([Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)) | Propagates an assertion if the  specified object is null. |
| static [isNotNull](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Assert.md#isnotnullobject-string)([Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Propagates an assertion using the specified message  if the specified object is null. |
| static [isNull](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Assert.md#isnullobject)([Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)) | Propagates an assertion  if the specified object is not null. |
| static [isNull](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Assert.md#isnullobject-string)([Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Propagates an assertion using the specified message  if the specified object is not null. |
| static [isTrue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Assert.md#istrueboolean)([Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)) | Propagates an assertion if the  specified check does not evaluate to true. |
| static [isTrue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Assert.md#istrueboolean-string)([Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Propagates an assertion using the specified message  if the specified check does not evaluate to true. |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Method Details

### areEqual(Object, Object)
- static areEqual(arg1: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md), arg2: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): void
  - : Propagates an assertion
      if the specified objects are not equal.


    **Parameters:**
    - arg1 - the first object to check.
    - arg2 - the second object to check.


---

### areEqual(Object, Object, String)
- static areEqual(arg1: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md), arg2: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md), msg: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Propagates an assertion using the specified message
      if the specified objects are not equal.


    **Parameters:**
    - arg1 - the first object to check.
    - arg2 - the second object to check.
    - msg - the assertion message.


---

### areNotEqual(Object, Object)
- static areNotEqual(arg1: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md), arg2: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): void
  - : Propagates an assertion
      if the specified objects are equal.


    **Parameters:**
    - arg1 - the first object to check.
    - arg2 - the second object to check.


---

### areNotEqual(Object, Object, String)
- static areNotEqual(arg1: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md), arg2: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md), msg: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Propagates an assertion using the specified message
      if the specified objects are equal.


    **Parameters:**
    - arg1 - the first object to check.
    - arg2 - the second object to check.
    - msg - the assertion message.


---

### areSame(Object, Object)
- static areSame(arg1: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md), arg2: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): void
  - : Propagates an assertion
      if the specified objects are not the same.


    **Parameters:**
    - arg1 - the first object to check.
    - arg2 - the second object to check.


---

### areSame(Object, Object, String)
- static areSame(arg1: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md), arg2: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md), msg: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Propagates an assertion using the specified message
      if the specified objects are not the same.


    **Parameters:**
    - arg1 - the first object to check.
    - arg2 - the second object to check.
    - msg - the assertion message.


---

### fail()
- static fail(): void
  - : Propagates a failure assertion.


---

### fail(String)
- static fail(msg: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Propagates a failure assertion using the
      specified message.


    **Parameters:**
    - msg - the assertion message.


---

### isEmpty(Object)
- static isEmpty(arg: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): void
  - : Propagates an assertion
      if the specified check does not evaluate to
      an empty object.


    **Parameters:**
    - arg - the object to check.


---

### isEmpty(Object, String)
- static isEmpty(arg: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md), msg: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Propagates an assertion using the specified message
      if the specified check does not evaluate to
      an empty object.


    **Parameters:**
    - arg - the object to check.
    - msg - the assertion message.


---

### isFalse(Boolean)
- static isFalse(check: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)): void
  - : Propagates an assertion if the
      specified check does not evaluate to false.


    **Parameters:**
    - check - the condition to check.


---

### isFalse(Boolean, String)
- static isFalse(check: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md), msg: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Propagates an assertion using the specified message
      if the specified check does not evaluate to false.


    **Parameters:**
    - check - the condition to check.
    - msg - the assertion message.


---

### isInstanceOf(Object, Object)
- static isInstanceOf(clazz: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md), arg: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): void
  - : Propagates an assertion if the specified object 'arg' is not an instance
      of the specified class 'clazz'.
      
      
      For example, the following call does not propagate an assertion:
      
      ```
      
          var test = new dw.util.HashMap();
          dw.util.Assert.isInstanceOf(dw.util.HashMap, test);
      ```
      
      
      
      But the following call will propagate an assertion:
      
      ```
      
          var test = new dw.util.Set();
          dw.util.Assert.isInstanceOf(dw.util.HashMap, test);
      ```
      
      
      
      Note that 'clazz' can only be a Demandware API Scripting class.


    **Parameters:**
    - clazz - the scripting class to use to check the object.
    - arg - the object to check.


---

### isInstanceOf(Object, Object, String)
- static isInstanceOf(clazz: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md), arg: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md), msg: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Propagates an assertion using the specified message
      if the specified object is not an instance of the specified class.
      
      
      For example, the following call does not propagate an assertion:
      
      ```
      
          var test = new dw.util.HashMap();
          dw.util.Assert.isInstanceOf(dw.util.HashMap, test);
      ```
      
      
      
      But the following call will propagate an assertion:
      
      ```
      
          var test = new dw.util.Set();
          dw.util.Assert.isInstanceOf(dw.util.HashMap, test);
      ```
      
      
      
      Note that 'clazz' can only be a Demandware API Scripting class.


    **Parameters:**
    - clazz - the scripting class to use to check the object.
    - arg - the object to check.
    - msg - the assertion message.


---

### isNotEmpty(Object)
- static isNotEmpty(arg: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): void
  - : Propagates an assertion
      if the specified object is empty.


    **Parameters:**
    - arg - the object to check.


---

### isNotEmpty(Object, String)
- static isNotEmpty(arg: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md), msg: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Propagates an assertion using the specified message
      if the specified object is empty.


    **Parameters:**
    - arg - the object to check.
    - msg - the assertion message.


---

### isNotNull(Object)
- static isNotNull(arg: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): void
  - : Propagates an assertion if the
      specified object is null.


    **Parameters:**
    - arg - the object to check.


---

### isNotNull(Object, String)
- static isNotNull(arg: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md), msg: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Propagates an assertion using the specified message
      if the specified object is null.


    **Parameters:**
    - arg - the object to check.
    - msg - the assertion message.


---

### isNull(Object)
- static isNull(arg: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): void
  - : Propagates an assertion
      if the specified object is not null.


    **Parameters:**
    - arg - the object to check.


---

### isNull(Object, String)
- static isNull(arg: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md), msg: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Propagates an assertion using the specified message
      if the specified object is not null.


    **Parameters:**
    - arg - the object to check.
    - msg - the assertion message.


---

### isTrue(Boolean)
- static isTrue(check: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)): void
  - : Propagates an assertion if the
      specified check does not evaluate to true.


    **Parameters:**
    - check - the condition to check.


---

### isTrue(Boolean, String)
- static isTrue(check: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md), msg: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Propagates an assertion using the specified message
      if the specified check does not evaluate to true.


    **Parameters:**
    - check - the condition to check.
    - msg - the assertion message.


---


