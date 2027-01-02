---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 11953ecc5bcf55cc1b9adafdb38137947afeff11a38c42be1e0f0fa3d7dfaa01
title: Class Symbol
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/TopLevel.Symbol.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Symbol.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d6571b52a9bf30f153683634ef70c2bf78d515718a4f57035c30fa299529dfe5
products:
  - B2C Commerce
---

# Class Symbol

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [TopLevel.Symbol](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Symbol.md)

Symbol is a primitive data type that can serve as object properties.
Symbol instance can be created explicitly or via a global registry, see [for(String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Symbol.md#forstring---variant-1).


**API Version:**
**note:** Available from version 21.2.

## Constant Summary

| Constant | Description |
| --- | --- |
| [hasInstance](#hasinstance): [Symbol](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Symbol.md) | The symbol used by `instanceof`. |
| [isConcatSpreadable](#isconcatspreadable): [Symbol](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Symbol.md) | The symbol used by [Array.concat(Object...)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Array.md#concatobject). |
| [iterator](#iterator): [Symbol](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Symbol.md) | The symbol used by `for...of`. |
| [match](#match): [Symbol](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Symbol.md) | The symbol used by [String.match(RegExp)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md#matchregexp). |
| [replace](#replace): [Symbol](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Symbol.md) | The symbol used by `String.replace()`. |
| [search](#search): [Symbol](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Symbol.md) | The symbol used by [String.search(RegExp)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md#searchregexp). |
| [species](#species): [Symbol](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Symbol.md) | The symbol used to create derived objects. |
| [split](#split): [Symbol](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Symbol.md) | The symbol used by `String.split()`. |
| [toPrimitive](#toprimitive): [Symbol](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Symbol.md) | The symbol used to convert an object to a primitive value. |
| [toStringTag](#tostringtag): [Symbol](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Symbol.md) | The symbol used by [Object.toString()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring). |
| [unscopables](#unscopables): [Symbol](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Symbol.md) | The symbol used by `with`. |

## Constructor Summary

| Constructor | Description |
| --- | --- |
| [Symbol](#symbol)() | Creates a new symbol. |
| [Symbol](#symbolstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Creates a new symbol. |

## Method Summary

| Method | Description |
| --- | --- |
| static [for](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Symbol.md#forstring---variant-1)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Obtains a symbol from the global registry. |
| static [keyFor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Symbol.md#keyforsymbol)([Symbol](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Symbol.md)) | Returns the key within the global symbol registry under which the given symbol is stored. |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Constant Details

### hasInstance

- hasInstance: [Symbol](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Symbol.md)
  - : The symbol used by `instanceof`.


---

### isConcatSpreadable

- isConcatSpreadable: [Symbol](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Symbol.md)
  - : The symbol used by [Array.concat(Object...)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Array.md#concatobject).


---

### iterator

- iterator: [Symbol](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Symbol.md)
  - : The symbol used by `for...of`.


---

### match

- match: [Symbol](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Symbol.md)
  - : The symbol used by [String.match(RegExp)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md#matchregexp).


---

### replace

- replace: [Symbol](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Symbol.md)
  - : The symbol used by `String.replace()`.


---

### search

- search: [Symbol](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Symbol.md)
  - : The symbol used by [String.search(RegExp)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md#searchregexp).


---

### species

- species: [Symbol](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Symbol.md)
  - : The symbol used to create derived objects.


---

### split

- split: [Symbol](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Symbol.md)
  - : The symbol used by `String.split()`.


---

### toPrimitive

- toPrimitive: [Symbol](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Symbol.md)
  - : The symbol used to convert an object to a primitive value.


---

### toStringTag

- toStringTag: [Symbol](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Symbol.md)
  - : The symbol used by [Object.toString()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring).


---

### unscopables

- unscopables: [Symbol](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Symbol.md)
  - : The symbol used by `with`.


---

## Constructor Details

### Symbol()
- Symbol()
  - : Creates a new symbol. Note that it must be called without `new`.
      Symbols created via this method are always distinct.



---

### Symbol(String)
- Symbol(description: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))
  - : Creates a new symbol. Note that it must be called without `new`.
      Symbols created via this method are always distinct.


    **Parameters:**
    - description - A description for this symbol.


---

## Method Details

### for(String) - Variant 1
- static for(key: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [Symbol](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Symbol.md)
  - : Obtains a symbol from the global registry. If no symbol exists for the key within the registry a new symbol is
      created and stored in the global registry.


    **Parameters:**
    - key - The key for a symbol within the global registry.

    **Returns:**
    - The found or newly created symbol.

    **API Version:**
**note:** Available from version 21.2.

---

### keyFor(Symbol)
- static keyFor(symbol: [Symbol](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Symbol.md)): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the key within the global symbol registry under which the given symbol is stored.

    **Parameters:**
    - symbol - The symbol to look for.

    **Returns:**
    - The key for the given symbol if the symbol is known to the global registry, else return `undefined`.


---


