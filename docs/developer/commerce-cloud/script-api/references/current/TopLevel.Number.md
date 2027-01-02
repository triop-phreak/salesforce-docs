---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3b4ef94366499179b107a9ddb8e6af2f84816a47cb2d06891226b4e1b42986f0
title: Class Number
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/TopLevel.Number.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6b270e8bb9da85938d246ea4b2de2cb7cb8dcbb67781bbcdbf2d02974095f48a
products:
  - B2C Commerce
---

# Class Number

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [TopLevel.Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)

A Number object represents any numerical value, whether it is an integer
or floating-point number. Generally, you do not need to worry about a Number
object because a numerical value automatically becomes a Number object instance
when you use a numerical value or assign it to a variable.



## Constant Summary

| Constant | Description |
| --- | --- |
| [EPSILON](#epsilon): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) | EPSILON is the Number value for the magnitude of the difference between 1 and the smallest  value greater than 1 that is representable as a Number value, which is approximately  2.2204460492503130808472633361816 × 10-16. |
| [MAX_SAFE_INTEGER](#max_safe_integer): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) | The maximum safe integer in JavaScript. |
| [MAX_VALUE](#max_value): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) | The largest representable Number. |
| [MIN_SAFE_INTEGER](#min_safe_integer): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) | The minimum safe integer in JavaScript. |
| [MIN_VALUE](#min_value): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) | The smallest representable Number. |
| [NEGATIVE_INFINITY](#negative_infinity): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) | Negative infinite value; returned on overflow; |
| [NaN](#nan): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) | Not a Number. |
| [POSITIVE_INFINITY](#positive_infinity): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) | Negative infinite value; returned on overflow; |

## Constructor Summary

| Constructor | Description |
| --- | --- |
| [Number](#number)() | Constructs a Number with value 0 |
| [Number](#numbernumber)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Constructs a new Number using the specified Number. |
| [Number](#numberstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Constructs a Number using the specified value. |

## Method Summary

| Method | Description |
| --- | --- |
| static [isFinite](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md#isfiniteobject)([Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)) | Determines whether the passed value is a finite number. |
| static [isInteger](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md#isintegerobject)([Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)) | Determines whether the passed value is an integer number. |
| static [isNaN](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md#isnanobject)([Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)) | Determines whether the passed value is `NaN`. |
| static [isSafeInteger](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md#issafeintegerobject)([Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)) | Determines whether the passed value is a safe integer number. |
| static [parseFloat](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md#parsefloatstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Parses a String into an float Number. |
| static [parseInt](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md#parseintstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Parses a String into an integer Number. |
| static [parseInt](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md#parseintstring-number)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Parses a String into an integer Number using the  specified radix. |
| [toExponential](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md#toexponential)() | Converts this Number to a String using exponential notation. |
| [toExponential](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md#toexponentialnumber)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Converts this Number to a String using exponential notation with  the specified number of digits after the decimal place. |
| [toFixed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md#tofixed)() | Converts a Number to a String that contains a no fractional part. |
| [toFixed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md#tofixednumber)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Converts a Number to a String that contains a specified number  of digits after the decimal place. |
| [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md#tolocalestring)() | Converts this Number to a String using local number formatting conventions. |
| [toPrecision](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md#toprecisionnumber)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Converts a Number to a String using the specified number  of significant digits. |
| [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md#tostring)() | A String representation of this Number. |
| [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md#tostringnumber)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Converts the number into a string using the specified radix (base). |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Constant Details

### EPSILON

- EPSILON: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : EPSILON is the Number value for the magnitude of the difference between 1 and the smallest
      value greater than 1 that is representable as a Number value, which is approximately
      2.2204460492503130808472633361816 × 10-16.


    **API Version:**
**note:** Available from version 22.7.

---

### MAX_SAFE_INTEGER

- MAX_SAFE_INTEGER: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : The maximum safe integer in JavaScript.

    **API Version:**
**note:** Available from version 21.2.

---

### MAX_VALUE

- MAX_VALUE: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : The largest representable Number.


---

### MIN_SAFE_INTEGER

- MIN_SAFE_INTEGER: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : The minimum safe integer in JavaScript.

    **API Version:**
**note:** Available from version 21.2.

---

### MIN_VALUE

- MIN_VALUE: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : The smallest representable Number.


---

### NEGATIVE_INFINITY

- NEGATIVE_INFINITY: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Negative infinite value; returned on overflow;


---

### NaN

- NaN: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Not a Number.


---

### POSITIVE_INFINITY

- POSITIVE_INFINITY: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Negative infinite value; returned on overflow;


---

## Constructor Details

### Number()
- Number()
  - : Constructs a Number with value 0


---

### Number(Number)
- Number(num: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md))
  - : Constructs a new Number using the specified Number.

    **Parameters:**
    - num - the Number to use.


---

### Number(String)
- Number(value: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))
  - : Constructs a Number using the specified value.

    **Parameters:**
    - value - the value to use when creating the Number.


---

## Method Details

### isFinite(Object)
- static isFinite(value: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Determines whether the passed value is a finite number.

    **Parameters:**
    - value - The value to check.

    **Returns:**
    - `true` if the passed value is a finite number, else `false`.

    **API Version:**
**note:** Available from version 21.2.

---

### isInteger(Object)
- static isInteger(value: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Determines whether the passed value is an integer number.

    **Parameters:**
    - value - The value to check.

    **Returns:**
    - `true` if the passed value is a finite integer number, else `false`.

    **API Version:**
**note:** Available from version 21.2.

---

### isNaN(Object)
- static isNaN(value: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Determines whether the passed value is `NaN`. Unlike the global function, the passed parameter is not converted to number before doing the check.

    **Parameters:**
    - value - The value to check.

    **Returns:**
    - `true` if the passed value is the `NaN` number value, else `false`.

    **API Version:**
**note:** Available from version 21.2.

---

### isSafeInteger(Object)
- static isSafeInteger(value: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Determines whether the passed value is a safe integer number.

    **Parameters:**
    - value - The value to check.

    **Returns:**
    - `true` if the passed value is a safe integer number, else `false`.

    **API Version:**
**note:** Available from version 21.2.

---

### parseFloat(String)
- static parseFloat(s: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Parses a String into an float Number.

    **Parameters:**
    - s - the String to parse.

    **Returns:**
    - Returns the float as a Number.

    **API Version:**
**note:** Available from version 21.2.

---

### parseInt(String)
- static parseInt(s: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Parses a String into an integer Number.
      This function is a short form for the call to [parseInt(String, Number)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md#parseintstring-number) with automatic determination of the radix.
      If the string starts with "0x" or "0X" then the radix is 16. In all other cases the radix is 10.


    **Parameters:**
    - s - the String to parse.

    **Returns:**
    - Returns the integer as a Number.

    **API Version:**
**note:** Available from version 21.2.

---

### parseInt(String, Number)
- static parseInt(s: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), radix: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Parses a String into an integer Number using the
      specified radix.


    **Parameters:**
    - s - the String to parse.
    - radix - the radix to use.

    **Returns:**
    - Returns the integer as a Number.

    **API Version:**
**note:** Available from version 21.2.

---

### toExponential()
- toExponential(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Converts this Number to a String using exponential notation.

    **Returns:**
    - a String using exponential notation.


---

### toExponential(Number)
- toExponential(digits: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Converts this Number to a String using exponential notation with
      the specified number of digits after the decimal place.


    **Parameters:**
    - digits - the number of digits after the decimal place.

    **Returns:**
    - a String using exponential notation with
      the specified number of digits after the decimal place.



---

### toFixed()
- toFixed(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Converts a Number to a String that contains a no fractional part.

    **Returns:**
    - a String representation of the number


---

### toFixed(Number)
- toFixed(digits: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Converts a Number to a String that contains a specified number
      of digits after the decimal place.


    **Parameters:**
    - digits - the number of digits after the decimal place.

    **Returns:**
    - a String that contains a specified number
      of digits after the decimal place.



---

### toLocaleString()
- toLocaleString(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Converts this Number to a String using local number formatting conventions. 
      
      The current implementation actually only returns the same as [toString()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md#tostring).


    **Returns:**
    - a String using local number formatting conventions.


---

### toPrecision(Number)
- toPrecision(precision: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Converts a Number to a String using the specified number
      of significant digits. Uses exponential or fixed point
      notation depending on the size of the number and the number of
      significant digits specified.


    **Parameters:**
    - precision - the precision to use when converting the Number  to a String.

    **Returns:**
    - a String using the specified number
      of significant digits.



---

### toString()
- toString(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : A String representation of this Number.

    **Returns:**
    - a String representation of this Number.


---

### toString(Number)
- toString(radix: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Converts the number into a string using the specified radix (base).

    **Parameters:**
    - radix - the radix to use.

    **Returns:**
    - a String representation of this Number.


---


