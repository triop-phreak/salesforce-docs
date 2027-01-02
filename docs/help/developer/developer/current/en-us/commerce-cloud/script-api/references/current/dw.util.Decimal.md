---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: df391db548bebb87e158e3055d2d7cf79eb6dac6b2dc3ee6cb08851dc831363c
title: Class Decimal
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.util.Decimal.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Decimal.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d371b3de928c8b9b84ed15dbc414f226d709aaa8683a92a3b73148665c20fece
products:
  - B2C Commerce
---

# Class Decimal

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.util.Decimal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Decimal.md)

The Decimal class is a helper class to perform decimal arithmetic in
scripts and to represent a decimal number with arbitrary length. The decimal
class avoids arithmetic errors, which are typical for calculating with
floating numbers, that are based on a binary mantissa.


The class is designed in a way that it can be used very similar to a
desktop calculator.


```
var d = new Decimal( 10.0 );
var result = d.add( 2.0 ).sub( 3.0 ).get();
```



The above code will return 9 as result.



## Constructor Summary

| Constructor | Description |
| --- | --- |
| [Decimal](#decimal)() | Constructs a new Decimal with the value 0. |
| [Decimal](#decimalnumber)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Constructs a new decimal using the specified Number value. |
| [Decimal](#decimalbigint)([BigInt](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.BigInt.md)) | Constructs a new decimal using the specified BigInt value. |
| [Decimal](#decimalstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Constructs a new Decimal using the specified string representation of  a number. |

## Method Summary

| Method | Description |
| --- | --- |
| [abs](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Decimal.md#abs)() | Returns a new Decimal with the absolute value of this Decimal. |
| [add](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Decimal.md#addnumber)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Adds a Number value to this Decimal and returns the new Decimal. |
| [add](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Decimal.md#adddecimal)([Decimal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Decimal.md)) | Adds a Decimal value to this Decimal and returns the new Decimal. |
| [addPercent](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Decimal.md#addpercentnumber)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Adds a percentage value to the current value of the  decimal. |
| [addPercent](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Decimal.md#addpercentdecimal)([Decimal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Decimal.md)) | Adds a percentage value to the current value of the  decimal. |
| [divide](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Decimal.md#dividenumber)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Divides the specified Number value with this decimal and returns the new  decimal. |
| [divide](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Decimal.md#dividedecimal)([Decimal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Decimal.md)) | Divides the specified Decimal value with this decimal and returns the new  decimal. |
| [equals](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Decimal.md#equalsobject)([Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)) | Compares two decimal values whether they are equivalent. |
| [get](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Decimal.md#get)() | Returns the value of the Decimal as a Number. |
| [hashCode](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Decimal.md#hashcode)() | Calculates the hash code for this decimal; |
| [multiply](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Decimal.md#multiplynumber)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Multiples the specified Number value with this Decimal and returns the new Decimal. |
| [multiply](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Decimal.md#multiplydecimal)([Decimal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Decimal.md)) | Multiples the specified Decimal value with this Decimal and returns the new Decimal. |
| [negate](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Decimal.md#negate)() | Returns a new Decimal with the negated value of this Decimal. |
| [round](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Decimal.md#roundnumber)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Rounds the current value of the decimal using the specified  number of decimals. |
| [subtract](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Decimal.md#subtractnumber)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Subtracts the specified Number value from this Decimal and returns the new Decimal. |
| [subtract](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Decimal.md#subtractdecimal)([Decimal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Decimal.md)) | Subtracts the specified Decimal value from this Decimal and returns the new Decimal. |
| [subtractPercent](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Decimal.md#subtractpercentnumber)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Subtracts a percentage value from the current value of the  decimal. |
| [subtractPercent](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Decimal.md#subtractpercentdecimal)([Decimal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Decimal.md)) | Subtracts a percentage value from the current value of the  decimal. |
| [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Decimal.md#tostring)() | Returns a string representation of this object. |
| [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Decimal.md#valueof)() | The valueOf() method is called by the ECMAScript interpret to return  the "natural" value of an object. |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Constructor Details

### Decimal()
- Decimal()
  - : Constructs a new Decimal with the value 0.


---

### Decimal(Number)
- Decimal(value: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md))
  - : Constructs a new decimal using the specified Number value.

    **Parameters:**
    - value - the value to use.


---

### Decimal(BigInt)
- Decimal(value: [BigInt](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.BigInt.md))
  - : Constructs a new decimal using the specified BigInt value.

    **Parameters:**
    - value - the value to use.

    **API Version:**
**note:** Available from version 22.7.

---

### Decimal(String)
- Decimal(value: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))
  - : Constructs a new Decimal using the specified string representation of
      a number.


    **Parameters:**
    - value - the value to use.


---

## Method Details

### abs()
- abs(): [Decimal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Decimal.md)
  - : Returns a new Decimal with the absolute value of this Decimal.

    **Returns:**
    - the new Decimal


---

### add(Number)
- add(value: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [Decimal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Decimal.md)
  - : Adds a Number value to this Decimal and returns the new Decimal.

    **Parameters:**
    - value - the value to add to this decimal.

    **Returns:**
    - the new decimal with the value added.


---

### add(Decimal)
- add(value: [Decimal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Decimal.md)): [Decimal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Decimal.md)
  - : Adds a Decimal value to this Decimal and returns the new Decimal.

    **Parameters:**
    - value - the value to add to this decimal.

    **Returns:**
    - the new decimal with the value added.


---

### addPercent(Number)
- addPercent(value: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [Decimal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Decimal.md)
  - : Adds a percentage value to the current value of the
      decimal. For example a value of 10 represent 10% or a value of
      85 represents 85%.


    **Parameters:**
    - value - the value to add.

    **Returns:**
    - a new decimal with the added percentage value.


---

### addPercent(Decimal)
- addPercent(value: [Decimal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Decimal.md)): [Decimal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Decimal.md)
  - : Adds a percentage value to the current value of the
      decimal. For example a value of 10 represent 10% or a value of
      85 represents 85%.


    **Parameters:**
    - value - the value to add.

    **Returns:**
    - a new decimal with the added percentage value.


---

### divide(Number)
- divide(value: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [Decimal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Decimal.md)
  - : Divides the specified Number value with this decimal and returns the new
      decimal.
      
      When performing the division, 34 digits precision and a rounding mode of
      HALF\_EVEN is used to prevent quotients with nonterminating decimal
      expansions.


    **Parameters:**
    - value - the value to use to divide this decimal.

    **Returns:**
    - the new decimal.


---

### divide(Decimal)
- divide(value: [Decimal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Decimal.md)): [Decimal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Decimal.md)
  - : Divides the specified Decimal value with this decimal and returns the new
      decimal.
      
      When performing the division, 34 digits precision and a rounding mode of
      HALF\_EVEN is used to prevent quotients with nonterminating decimal
      expansions.


    **Parameters:**
    - value - the value to use to divide this decimal.

    **Returns:**
    - the new decimal.


---

### equals(Object)
- equals(other: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Compares two decimal values whether they are equivalent.

    **Parameters:**
    - other - the object to comapre against this decimal.


---

### get()
- get(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the value of the Decimal as a Number.

    **Returns:**
    - the value of the Decimal.


---

### hashCode()
- hashCode(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Calculates the hash code for this decimal;


---

### multiply(Number)
- multiply(value: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [Decimal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Decimal.md)
  - : Multiples the specified Number value with this Decimal and returns the new Decimal.

    **Parameters:**
    - value - the value to multiply with this decimal.

    **Returns:**
    - the new decimal.


---

### multiply(Decimal)
- multiply(value: [Decimal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Decimal.md)): [Decimal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Decimal.md)
  - : Multiples the specified Decimal value with this Decimal and returns the new Decimal.

    **Parameters:**
    - value - the value to multiply with this decimal.

    **Returns:**
    - the new decimal.


---

### negate()
- negate(): [Decimal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Decimal.md)
  - : Returns a new Decimal with the negated value of this Decimal.

    **Returns:**
    - the new Decimal


---

### round(Number)
- round(decimals: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [Decimal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Decimal.md)
  - : Rounds the current value of the decimal using the specified
      number of decimals. The parameter
      specifies the number of digest after the decimal point.


    **Parameters:**
    - decimals - the number of decimals to use.

    **Returns:**
    - the decimal that has been rounded.


---

### subtract(Number)
- subtract(value: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [Decimal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Decimal.md)
  - : Subtracts the specified Number value from this Decimal and returns the new Decimal.

    **Parameters:**
    - value - the value to add to this decimal.

    **Returns:**
    - the new decimal with the value subtraced.


---

### subtract(Decimal)
- subtract(value: [Decimal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Decimal.md)): [Decimal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Decimal.md)
  - : Subtracts the specified Decimal value from this Decimal and returns the new Decimal.

    **Parameters:**
    - value - the value to add to this decimal.

    **Returns:**
    - the new decimal with the value subtraced.


---

### subtractPercent(Number)
- subtractPercent(value: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [Decimal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Decimal.md)
  - : Subtracts a percentage value from the current value of the
      decimal. For example a value of 10 represent 10% or a value of
      85 represents 85%.


    **Parameters:**
    - value - the value to subtract.

    **Returns:**
    - a new decimal with the subtracted percentage value.


---

### subtractPercent(Decimal)
- subtractPercent(value: [Decimal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Decimal.md)): [Decimal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Decimal.md)
  - : Subtracts a percentage value from the current value of the
      decimal. For example a value of 10 represent 10% or a value of
      85 represents 85%.


    **Parameters:**
    - value - the value to subtract.

    **Returns:**
    - a new decimal with the subtracted percentage value.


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
      the "natural" value of an object. The Decimal object returns its
      current value as number. With this behavior script snippets can
      be written like:
      
      `
       var d = new Decimal( 10.0 );
       var x = 1.0 + d.add( 2.0 );
       `
      
      where x will be at the end 13.0.


    **Returns:**
    - the value of this object.


---


