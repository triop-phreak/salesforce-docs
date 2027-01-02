---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 890501e2bb29d6153e86a42a795e47f539fad0ce7ab70d5fb67d0901318c5cb6
title: Class Currency
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.util.Currency.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Currency.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ea43d5f4f6c9f9c55684d779332379a455adb307646910997c5cc9375f68879f
products:
  - B2C Commerce
---

# Class Currency

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.util.Currency](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Currency.md)

Represents a currency supported by the system.


## Property Summary

| Property | Description |
| --- | --- |
| [currencyCode](#currencycode): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Gets the ISO 4217 mnemonic currency code of this currency. |
| [defaultFractionDigits](#defaultfractiondigits): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)` | Gets the default number of fraction digits used with this currency. |
| [name](#name): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Gets a long name for this currency. |
| [symbol](#symbol): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Gets the symbol of this currency. |

## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

| Method | Description |
| --- | --- |
| static [getCurrency](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Currency.md#getcurrencystring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Returns a `Currency` instance for the given currency code,  or `null` if there is no such currency. |
| [getCurrencyCode](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Currency.md#getcurrencycode)() | Gets the ISO 4217 mnemonic currency code of this currency. |
| [getDefaultFractionDigits](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Currency.md#getdefaultfractiondigits)() | Gets the default number of fraction digits used with this currency. |
| [getName](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Currency.md#getname)() | Gets a long name for this currency. |
| [getSymbol](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Currency.md#getsymbol)() | Gets the symbol of this currency. |
| [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Currency.md#tostring)() | Returns the ISO 4217 mnemonic currency code of this currency. |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Property Details

### currencyCode
- currencyCode: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Gets the ISO 4217 mnemonic currency code of this currency.


---

### defaultFractionDigits
- defaultFractionDigits: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)`
  - : Gets the default number of fraction digits used with this currency.
      For example, the default number of fraction digits for the Euro is 2,
      while for the Japanese Yen it's 0.



---

### name
- name: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Gets a long name for this currency. e.g. "United States Dollar".
      The returned name is the one stored in the system for this currency.
      Currently only English names are available, but in the future
      this method may return a locale-specific name.



---

### symbol
- symbol: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Gets the symbol of this currency. e.g. "$" for the US Dollar.


---

## Method Details

### getCurrency(String)
- static getCurrency(currencyCode: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [Currency](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Currency.md)
  - : Returns a `Currency` instance for the given currency code,
      or `null` if there is no such currency.


    **Parameters:**
    - currencyCode - the ISO 4217 mnemonic code of the currency.

    **Returns:**
    - the `Currency` instance for the given currency code.


---

### getCurrencyCode()
- getCurrencyCode(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Gets the ISO 4217 mnemonic currency code of this currency.

    **Returns:**
    - the ISO 4217 mnemonic currency code of this currency.


---

### getDefaultFractionDigits()
- getDefaultFractionDigits(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Gets the default number of fraction digits used with this currency.
      For example, the default number of fraction digits for the Euro is 2,
      while for the Japanese Yen it's 0.


    **Returns:**
    - the default number of fraction digits used with this currency.


---

### getName()
- getName(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Gets a long name for this currency. e.g. "United States Dollar".
      The returned name is the one stored in the system for this currency.
      Currently only English names are available, but in the future
      this method may return a locale-specific name.


    **Returns:**
    - a long name for this currency. e.g. "United States Dollar".


---

### getSymbol()
- getSymbol(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Gets the symbol of this currency. e.g. "$" for the US Dollar.

    **Returns:**
    - the symbol of this currency.


---

### toString()
- toString(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the ISO 4217 mnemonic currency code of this currency.

    **Returns:**
    - the ISO 4217 mnemonic currency code of this currency.


---


