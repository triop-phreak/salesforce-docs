---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 640cd21c7c907ac57bb9b1d6d1fafe9e6c620e26793568f41560a3f582b00dd9
title: Class Generator
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/TopLevel.Generator.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Generator.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 55aa5e3749afd8b47458b9f622426faae444c3a4550928e0ebcc4fb6ed06b77f
products:
  - B2C Commerce
---

# Class Generator

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [TopLevel.Generator](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Generator.md)

A generator is a special type of function that works as a factory for
iterators and it allows you to define an iterative algorithm by writing a
single function which can maintain its own state. A function becomes a
generator if it contains one or more **yield** statements.


When a generator function is called, the body of the function does not
execute straight away; instead, it returns a generator-iterator object.
Each call to the generator-iterator's next() method will execute the
body of the function up to the next **yield** statement and return its result.
When either the end of the function or a return statement is reached,
a StopIteration exception is thrown.


For example, the following fib() function is a Fibonacci number generator,
that returns the generator when it encounters the **yield** statement:

```
function fib() {
   var fibNum = 0, j = 1;
   while (true) {
      **_yield_** fibNum;
      var t = fibNum;
      fibNum = j;
      j += t;
   }
}
```


To use the generator, simply call the next() method to access the values
returned by the function:

```
 var gen = fib();
 for (var i = 0; i < 10; i++) {
   document.write(**_gen.next()_** " ");
 }
```


**See Also:**
- [Iterator](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Iterator.md)
- [StopIteration](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.StopIteration.md)


## Constructor Summary

| Constructor | Description |
| --- | --- |
| [Generator](#generator)() |  |

## Method Summary

| Method | Description |
| --- | --- |
| [close](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Generator.md#close)() | Closes the iteration of the generator. |
| [next](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Generator.md#next)() | Resumes the iteration of the generator by continuing the function  at the statement after the **yield** statement. |
| [send](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Generator.md#sendobject)([Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)) | Allows you to control the resumption of the iterative algorithm. |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Constructor Details

### Generator()
- Generator()
  - : 


---

## Method Details

### close()
- close(): void
  - : Closes the iteration of the generator. Any finally clauses active in
      the generator function are run. If a finally clause throws any
      exception other than StopIteration, the exception is propagated to
      the caller of the close() method.



---

### next()
- next(): [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - : Resumes the iteration of the generator by continuing the function
      at the statement after the **yield** statement. This function throws a
      StopIterator exception when there are no additional iterative steps.


    **Returns:**
    - the result of resuming the iterative algorithm or a StopIterator
      exception if the sequence is exhausted.


    **See Also:**
    - [StopIteration](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.StopIteration.md)


---

### send(Object)
- send(value: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - : Allows you to control the resumption of the iterative algorithm. Once a
      generator has been started by calling its next() method, you can use
      send() and pass a specific value that will be treated as the result
      of the last **yield**. The generator will then return the operand of the
      subsequent **yield**.
      
      
      You can't start a generator at an arbitrary point; you must start
      it with next() before you can send() it a specific value. Note that
      calling send(undefined) is equivalent to calling next(). However,
      starting a newborn generator with any value other than 'undefined' when
      calling send() will result in a TypeError exception.


    **Parameters:**
    - value - the value to use.


---


