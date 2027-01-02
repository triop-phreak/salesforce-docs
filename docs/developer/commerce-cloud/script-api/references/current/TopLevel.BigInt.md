---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6c0f7ddbb0c98b068d95bcbab1f76ea7b126c7c0b61b5a508f83e0f02a344f6e
title: Class BigInt
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/TopLevel.BigInt.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.BigInt.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bd14aec04eb21075f4b3e25fb5a0278d1c04c5d49185cc0133444cb359c6d041
products:
  - B2C Commerce
---

# Class BigInt

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [TopLevel.BigInt](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.BigInt.md)

A BigInt object is a wrapper for a primitive `bigint` value.
`bigint` values can be numbers too large to be stored as `number` values.


A `bigint` literal in code is an integer number with an appended `n`.


Example:

```
var hugeNumber = 1245678901234567890n;
var hugeNumberObject = BigInt( hugeNumber );
```


**API Version:**
**note:** Available from version 22.7.

## Constructor Summary

| Constructor | Description |
| --- | --- |
| [BigInt](#bigint)() | Constructs a BigInt with value 0. |
| [BigInt](#bigintbigint)([BigInt](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.BigInt.md)) | Constructs a new BigInt using the specified BigInt. |
| [BigInt](#bigintstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Constructs a BigInt using the specified value. |

## Method Summary

| Method | Description |
| --- | --- |
| static [asIntN](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.BigInt.md#asintnnumber-bigint)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), [BigInt](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.BigInt.md)) | Clamps the given BigInt value to a signed integer with a given precision. |
| static [asUintN](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.BigInt.md#asuintnnumber-bigint)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), [BigInt](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.BigInt.md)) | Clamps the given BigInt value to an unsigned integer with a given precision. |
| [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.BigInt.md#tolocalestring)() | Converts this BigInt to a String using local number formatting conventions. |
| [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.BigInt.md#tostring)() | A String representation of this BigInt. |
| [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.BigInt.md#tostringnumber)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Converts the BigInt into a string using the specified radix (base). |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Constructor Details

### BigInt()
- BigInt()
  - : Constructs a BigInt with value 0.


---

### BigInt(BigInt)
- BigInt(value: [BigInt](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.BigInt.md))
  - : Constructs a new BigInt using the specified BigInt.

    **Parameters:**
    - value - the BigInt to use.


---

### BigInt(String)
- BigInt(value: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))
  - : Constructs a BigInt using the specified value.
      
      
      Beside decimal numbers also binary, octal and hexadecimal numbers are supported:
      
      ```
      var decimal = BigInt( "12" );
      var binary  = BigInt( "0b1100" );
      var octal   = BigInt( "0o14" );
      var hex     = BigInt( "0xC" );
      ```


    **Parameters:**
    - value - the value to use when creating the BigInt.


---

## Method Details

### asIntN(Number, BigInt)
- static asIntN(bits: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), value: [BigInt](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.BigInt.md)): [BigInt](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.BigInt.md)
  - : Clamps the given BigInt value to a signed integer with a given precision.

    **Parameters:**
    - bits - Number of bits required for resulting integer.
    - value - The value to be clamped to the given number of bits.

    **Returns:**
    - The `value` modulo 2`bits`, as a signed integer.


---

### asUintN(Number, BigInt)
- static asUintN(bits: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), value: [BigInt](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.BigInt.md)): [BigInt](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.BigInt.md)
  - : Clamps the given BigInt value to an unsigned integer with a given precision.

    **Parameters:**
    - bits - Number of bits required for resulting integer.
    - value - The value to be clamped to the given number of bits.

    **Returns:**
    - The `value` modulo 2`bits`, as an unsigned integer.


---

### toLocaleString()
- toLocaleString(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Converts this BigInt to a String using local number formatting conventions. 
      
      The current implementation actually only returns the same as [toString()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.BigInt.md#tostring).


    **Returns:**
    - a String using local number formatting conventions.


---

### toString()
- toString(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : A String representation of this BigInt.

    **Returns:**
    - a String representation of this BigInt.


---

### toString(Number)
- toString(radix: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Converts the BigInt into a string using the specified radix (base).

    **Parameters:**
    - radix - the radix to use.

    **Returns:**
    - a String representation of this BigInt.


---


