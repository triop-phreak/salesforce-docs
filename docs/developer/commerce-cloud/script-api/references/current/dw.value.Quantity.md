---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 66df92004f479201a3e385741796d43376c89d20a0780b90589584a0873a2fdd
title: Class Quantity
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.value.Quantity.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Quantity.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3edaae3939b5dd85289ac980d29e659e2a17dac0bd15b71b75111f8d5668f838
products:
  - B2C Commerce
---

# Class Quantity

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.value.Quantity](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Quantity.md)

Represents the quantity of an item.


## Property Summary

| Property | Description |
| --- | --- |
| [available](#available): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)` | Identifies if the instance contains settings for value and unit. |
| [decimalValue](#decimalvalue): [Decimal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Decimal.md) `(read-only)` | Returns the quantity as [Decimal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Decimal.md), `null` is returned when the quantity is not available. |
| [unit](#unit): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the value for unit which identifies the  unit of measure for the quantity. |
| [value](#value): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)` | Returns the quantity value. |

## Constructor Summary

| Constructor | Description |
| --- | --- |
| [Quantity](#quantitynumber-string)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Creates a new quantity instance with the specified value and unit. |

## Method Summary

| Method | Description |
| --- | --- |
| [add](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Quantity.md#addquantity)([Quantity](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Quantity.md)) | Add Quantity object to the current object. |
| [compareTo](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Quantity.md#comparetoquantity)([Quantity](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Quantity.md)) | Compares two Quantity values. |
| [divide](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Quantity.md#dividenumber)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Divide Quantity object by specified divisor. |
| [equals](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Quantity.md#equalsobject)([Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)) | Compares two decimal values whether they are equivalent. |
| [getDecimalValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Quantity.md#getdecimalvalue)() | Returns the quantity as [Decimal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Decimal.md), `null` is returned when the quantity is not available. |
| [getUnit](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Quantity.md#getunit)() | Returns the value for unit which identifies the  unit of measure for the quantity. |
| [getValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Quantity.md#getvalue)() | Returns the quantity value. |
| [hashCode](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Quantity.md#hashcode)() | Calculates the hash code for a decimal. |
| [isAvailable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Quantity.md#isavailable)() | Identifies if the instance contains settings for value and unit. |
| [isOfSameUnit](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Quantity.md#isofsameunitquantity)([Quantity](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Quantity.md)) | Identifies if two Quantities have the same unit. |
| [multiply](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Quantity.md#multiplynumber)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Multiply Quantity object by specified factor. |
| [newQuantity](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Quantity.md#newquantitydecimal)([Decimal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Decimal.md)) | Method returns a new instance of Quantity with the same unit but  different value. |
| [round](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Quantity.md#roundnumber)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Rounds the Quantity value to the number of specified decimal digits. |
| [subtract](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Quantity.md#subtractquantity)([Quantity](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Quantity.md)) | Subtract Quantity object from the current object. |
| [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Quantity.md#tostring)() | Returns a string representation of this quantity object. |
| [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Quantity.md#valueof)() | According to the ECMA spec returns the "natural" primitive value. |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Property Details

### available
- available: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : Identifies if the instance contains settings for value and unit.


---

### decimalValue
- decimalValue: [Decimal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Decimal.md) `(read-only)`
  - : Returns the quantity as [Decimal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Decimal.md), `null` is returned when the quantity is not available.


---

### unit
- unit: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the value for unit which identifies the
      unit of measure for the quantity. Examples of unit
      are 'inches' or 'pounds'.



---

### value
- value: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)`
  - : Returns the quantity value.

    **See Also:**
    - [getDecimalValue()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Quantity.md#getdecimalvalue)


---

## Constructor Details

### Quantity(Number, String)
- Quantity(value: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), unit: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))
  - : Creates a new quantity instance with the specified value and unit.

    **Parameters:**
    - value - the actual quantity, must not be `null`
    - unit - the unit identifier for the quantity, must not be `null`


---

## Method Details

### add(Quantity)
- add(value: [Quantity](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Quantity.md)): [Quantity](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Quantity.md)
  - : Add Quantity object to the current object. Only objects representing the same unit can be added.

    **Parameters:**
    - value - Quantity object

    **Returns:**
    - Quantity object representing the sum of the operands


---

### compareTo(Quantity)
- compareTo(other: [Quantity](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Quantity.md)): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Compares two Quantity values. An exception is thrown if the two Quantities values
      are of different unit. If one of the Quantity values represents the N/A value
      it is treated as 0.0.


    **Parameters:**
    - other - the other quantity to compare.

    **Returns:**
    - the comparison.


---

### divide(Number)
- divide(divisor: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [Quantity](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Quantity.md)
  - : Divide Quantity object by specified divisor.

    **Parameters:**
    - divisor - divisor

    **Returns:**
    - Quantity object representing division result


---

### equals(Object)
- equals(other: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Compares two decimal values whether they are equivalent.

    **Parameters:**
    - other - the object to compare against this quantity instance.

    **Returns:**
    - true if equal, false otherwise.


---

### getDecimalValue()
- getDecimalValue(): [Decimal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Decimal.md)
  - : Returns the quantity as [Decimal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Decimal.md), `null` is returned when the quantity is not available.

    **Returns:**
    - the quantity as [Decimal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Decimal.md)


---

### getUnit()
- getUnit(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the value for unit which identifies the
      unit of measure for the quantity. Examples of unit
      are 'inches' or 'pounds'.


    **Returns:**
    - the unit value.


---

### getValue()
- getValue(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the quantity value.

    **Returns:**
    - the quantity value.

    **See Also:**
    - [getDecimalValue()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Quantity.md#getdecimalvalue)


---

### hashCode()
- hashCode(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Calculates the hash code for a decimal.

    **Returns:**
    - the hash code.


---

### isAvailable()
- isAvailable(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Identifies if the instance contains settings for value and unit.

    **Returns:**
    - true if the instance is initialized with value and
              unit, false if the state is 'not available'.



---

### isOfSameUnit(Quantity)
- isOfSameUnit(value: [Quantity](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Quantity.md)): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Identifies if two Quantities have the same unit.

    **Parameters:**
    - value - the second quantity for the comparison.

    **Returns:**
    - true if both quantities have the same unit, false otherwise.


---

### multiply(Number)
- multiply(factor: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [Quantity](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Quantity.md)
  - : Multiply Quantity object by specified factor.

    **Parameters:**
    - factor - multiplication factor

    **Returns:**
    - Quantity object representing multiplication result


---

### newQuantity(Decimal)
- newQuantity(value: [Decimal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Decimal.md)): [Quantity](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Quantity.md)
  - : Method returns a new instance of Quantity with the same unit but
      different value. An N/A instance is returned if value is null.


    **Parameters:**
    - value - as a decimal

    **Returns:**
    - new Quantity instance with same unit


---

### round(Number)
- round(precision: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [Quantity](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Quantity.md)
  - : Rounds the Quantity value to the number of specified decimal digits.

    **Parameters:**
    - precision - number of decimal digits after the decimal point

    **Returns:**
    - the new rounded Quantity value


---

### subtract(Quantity)
- subtract(value: [Quantity](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Quantity.md)): [Quantity](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Quantity.md)
  - : Subtract Quantity object from the current object. Only objects representing the same unit can be subtracted.

    **Parameters:**
    - value - Quantity object to subtract

    **Returns:**
    - Quantity object representing the result of subtraction


---

### toString()
- toString(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns a string representation of this quantity object.

    **Returns:**
    - a string representation of this quantity object.


---

### valueOf()
- valueOf(): [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - : According to the ECMA spec returns the "natural" primitive value. Here
      the value portion of the Quantity is returned.



---


