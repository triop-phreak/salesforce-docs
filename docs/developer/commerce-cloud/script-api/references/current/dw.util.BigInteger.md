---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e1a8e1170a430af84e2a8b1ff8ad4d5de1e92f945c8054f7ff05bc8b9882f615
title: Class BigInteger
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.util.BigInteger.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.BigInteger.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ef0eea96d6079110f6757c87add5d5780e9e04dfa13b289434a70eb6e364540c
products:
  - B2C Commerce
---

# Class BigInteger

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.util.BigInteger](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.BigInteger.md)

The BigInteger class is a helper class to represent an arbitrary long integer number.
The Demandware framework doesn't use this class, but in some special cases
web services that declare an XML element with "xsd:integer", which is by definition
an arbitrary long integer number, require the use of this class.


The class is designed in a way that it can be used very similar to a
desktop calculator. For example:


```
var i = new BigInteger( 10 );
var result = d.add( 2 ).sub( 3 ).get();
```


The above code will return 9 as result.


**Deprecated:**
**warning:** Replaced by [BigInt](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.BigInt.md).
**API Version:**
**note:** No longer available as of version 22.7.

## Constructor Summary

| Constructor | Description |
| --- | --- |
| [BigInteger](#biginteger)() | Constructs a new BigInteger with the value 0. |
| [BigInteger](#bigintegernumber)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Constructs a new BigInteger using the specified Number value. |
| [BigInteger](#bigintegerstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Constructs a new BigInteger using the specified string representation of  a number. |

## Method Summary

| Method | Description |
| --- | --- |
| [abs](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.BigInteger.md#abs)() | Returns a new BigInteger with the absolute value of this BigInteger. |
| [add](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.BigInteger.md#addbiginteger)([BigInteger](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.BigInteger.md)) | Adds an BigInteger value to this BigInteger and returns the new BigInteger. |
| [add](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.BigInteger.md#addnumber)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Adds a Number value to this BigInteger and returns the new BigInteger. |
| [divide](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.BigInteger.md#dividebiginteger)([BigInteger](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.BigInteger.md)) | Divides this BigInteger by the specified BigInteger and returns the new BigInteger. |
| [divide](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.BigInteger.md#dividenumber)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Divides this BigInteger by the specified BigInteger and returns the new BigInteger. |
| [equals](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.BigInteger.md#equalsobject)([Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)) | Compares two BigInteger values whether they are equivalent. |
| [get](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.BigInteger.md#get)() | Returns the value of the BigInteger as a Number. |
| [hashCode](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.BigInteger.md#hashcode)() | Calculates the hash code for this BigInteger; |
| [multiply](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.BigInteger.md#multiplybiginteger)([BigInteger](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.BigInteger.md)) | Multiples the specified BigInteger value with this BigInteger and returns the new BigInteger. |
| [multiply](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.BigInteger.md#multiplynumber)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Multiples the specified Number value with this BigInteger and returns the new BigInteger. |
| [negate](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.BigInteger.md#negate)() | Returns a new BigInteger with the negated value of this BigInteger. |
| [subtract](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.BigInteger.md#subtractbiginteger)([BigInteger](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.BigInteger.md)) | Subtracts the specified BigInteger value from this BigInteger and returns the new BigInteger. |
| [subtract](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.BigInteger.md#subtractnumber)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Subtracts the specified Number value from this BigInteger and returns the new BigInteger. |
| [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.BigInteger.md#tostring)() | Returns a string representation of this object. |
| [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.BigInteger.md#valueof)() | The valueOf() method is called by the ECMAScript interpret to return  the "natural" value of an object. |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Constructor Details

### BigInteger()
- BigInteger()
  - : Constructs a new BigInteger with the value 0.


---

### BigInteger(Number)
- BigInteger(value: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md))
  - : Constructs a new BigInteger using the specified Number value.

    **Parameters:**
    - value - the value to use.


---

### BigInteger(String)
- BigInteger(value: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))
  - : Constructs a new BigInteger using the specified string representation of
      a number.


    **Parameters:**
    - value - the value to use.


---

## Method Details

### abs()
- abs(): [BigInteger](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.BigInteger.md)
  - : Returns a new BigInteger with the absolute value of this BigInteger.

    **Returns:**
    - the new BigInteger


---

### add(BigInteger)
- add(value: [BigInteger](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.BigInteger.md)): [BigInteger](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.BigInteger.md)
  - : Adds an BigInteger value to this BigInteger and returns the new BigInteger.

    **Parameters:**
    - value - the value to add to this BigInteger.

    **Returns:**
    - the new BigInteger with the value added.


---

### add(Number)
- add(value: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [BigInteger](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.BigInteger.md)
  - : Adds a Number value to this BigInteger and returns the new BigInteger.

    **Parameters:**
    - value - the value to add to this BigInteger.

    **Returns:**
    - the new BigInteger with the value added.


---

### divide(BigInteger)
- divide(value: [BigInteger](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.BigInteger.md)): [BigInteger](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.BigInteger.md)
  - : Divides this BigInteger by the specified BigInteger and returns the new BigInteger.

    **Parameters:**
    - value - the value to use to divide this BigInteger.

    **Returns:**
    - the new BigInteger.


---

### divide(Number)
- divide(value: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [BigInteger](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.BigInteger.md)
  - : Divides this BigInteger by the specified BigInteger and returns the new BigInteger.

    **Parameters:**
    - value - the value to use to divide this BigInteger.

    **Returns:**
    - the new BigInteger.


---

### equals(Object)
- equals(other: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Compares two BigInteger values whether they are equivalent.

    **Parameters:**
    - other - the object to compare against this BigInteger.


---

### get()
- get(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the value of the BigInteger as a Number.

    **Returns:**
    - the value of the BigInteger.


---

### hashCode()
- hashCode(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Calculates the hash code for this BigInteger;


---

### multiply(BigInteger)
- multiply(value: [BigInteger](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.BigInteger.md)): [BigInteger](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.BigInteger.md)
  - : Multiples the specified BigInteger value with this BigInteger and returns the new BigInteger.

    **Parameters:**
    - value - the value to multiply with this BigInteger.

    **Returns:**
    - the new BigInteger.


---

### multiply(Number)
- multiply(value: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [BigInteger](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.BigInteger.md)
  - : Multiples the specified Number value with this BigInteger and returns the new BigInteger.

    **Parameters:**
    - value - the value to multiply with this BigInteger.

    **Returns:**
    - the new BigInteger.


---

### negate()
- negate(): [BigInteger](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.BigInteger.md)
  - : Returns a new BigInteger with the negated value of this BigInteger.

    **Returns:**
    - the new BigInteger


---

### subtract(BigInteger)
- subtract(value: [BigInteger](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.BigInteger.md)): [BigInteger](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.BigInteger.md)
  - : Subtracts the specified BigInteger value from this BigInteger and returns the new BigInteger.

    **Parameters:**
    - value - the value to add to this BigInteger.

    **Returns:**
    - the new BigInteger with the value subtracted.


---

### subtract(Number)
- subtract(value: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [BigInteger](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.BigInteger.md)
  - : Subtracts the specified Number value from this BigInteger and returns the new BigInteger.

    **Parameters:**
    - value - the value to add to this BigInteger.

    **Returns:**
    - the new BigInteger with the value subtracted.


---

### toString()
- toString(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns a string representation of this object.

    **Returns:**
    - a string representation of this object.


---

### valueOf()
- valueOf(): [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - : The valueOf() method is called by the ECMAScript interpret to return
      the "natural" value of an object. The BigInteger object returns its
      current value as number. With this behavior script snippets can
      be written like:
      
      
      ```
      var i = new BigInteger( 10 );
      var x = 1 + d.add( 2 );
      ```
      
      
      where x will be at the end 13.


    **Returns:**
    - the value of this object.


---


