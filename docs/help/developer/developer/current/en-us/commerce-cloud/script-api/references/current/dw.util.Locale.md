---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c06d67ecbf0dba66c4d2af4088da965df14978afa31d32d43850bc2f28ab4965
title: Class Locale
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.util.Locale.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Locale.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f56a548280a7018dbc4571d300b1314d334b2cc18f78b4e22b1a82f74325ecdf
products:
  - B2C Commerce
---

# Class Locale

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.util.Locale](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Locale.md)

Represents a Locale supported by the system.


## Property Summary

| Property | Description |
| --- | --- |
| [ID](#id): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the String representation of the localeID. |
| [ISO3Country](#iso3country): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the uppercase ISO 3166 3-letter country/region code for this Locale. |
| [ISO3Language](#iso3language): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the 3-letter ISO 639 language code for this Locale. |
| [country](#country): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the uppercase ISO 3166 2-letter country/region code for this Locale. |
| [displayCountry](#displaycountry): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the display name of this Locale's country, in this Locale's language,  not in the session locale's language. |
| [displayLanguage](#displaylanguage): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the display name of this Locale's language, in this Locale's language,  not in the session locale's language. |
| [displayName](#displayname): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the display name of this Locale, in this Locale's language,  not in the session locale's language. |
| [language](#language): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the lowercase ISO 639 language code for this Locale. |

## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

| Method | Description |
| --- | --- |
| [getCountry](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Locale.md#getcountry)() | Returns the uppercase ISO 3166 2-letter country/region code for this Locale. |
| [getDisplayCountry](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Locale.md#getdisplaycountry)() | Returns the display name of this Locale's country, in this Locale's language,  not in the session locale's language. |
| [getDisplayLanguage](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Locale.md#getdisplaylanguage)() | Returns the display name of this Locale's language, in this Locale's language,  not in the session locale's language. |
| [getDisplayName](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Locale.md#getdisplayname)() | Returns the display name of this Locale, in this Locale's language,  not in the session locale's language. |
| [getID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Locale.md#getid)() | Returns the String representation of the localeID. |
| [getISO3Country](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Locale.md#getiso3country)() | Returns the uppercase ISO 3166 3-letter country/region code for this Locale. |
| [getISO3Language](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Locale.md#getiso3language)() | Returns the 3-letter ISO 639 language code for this Locale. |
| [getLanguage](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Locale.md#getlanguage)() | Returns the lowercase ISO 639 language code for this Locale. |
| static [getLocale](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Locale.md#getlocalestring---variant-1)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Returns a Locale instance for the given localeId, or  `null` if no such Locale could be found. |
| [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Locale.md#tostring)() | Returns the String representation of the localeID. |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Property Details

### ID
- ID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the String representation of the localeID.
      
      
      Combines the language and the country key, concatenated with "\_". 
      For example: "en\_US". This attribute is the primary key of the class.



---

### ISO3Country
- ISO3Country: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the uppercase ISO 3166 3-letter country/region code for this Locale.
      If no country has been specified for this Locale, this value is an empty string.



---

### ISO3Language
- ISO3Language: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the 3-letter ISO 639 language code for this Locale.
      If no language has been specified for this Locale, this value is an empty string.



---

### country
- country: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the uppercase ISO 3166 2-letter country/region code for this Locale.
      If no country has been specified for this Locale, this value is an empty string.



---

### displayCountry
- displayCountry: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the display name of this Locale's country, in this Locale's language,
      not in the session locale's language.
      If no country has been specified for this Locale, this value is an empty string.



---

### displayLanguage
- displayLanguage: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the display name of this Locale's language, in this Locale's language,
      not in the session locale's language.
      If no country has been specified for this Locale, this value is an empty string.



---

### displayName
- displayName: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the display name of this Locale, in this Locale's language,
      not in the session locale's language.
      If no display name has been specified for this Locale, this value is an empty string.



---

### language
- language: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the lowercase ISO 639 language code for this Locale.
      If no language has been specified for this Locale, this value is an empty string.



---

## Method Details

### getCountry()
- getCountry(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the uppercase ISO 3166 2-letter country/region code for this Locale.
      If no country has been specified for this Locale, this value is an empty string.


    **Returns:**
    - the uppercase ISO 3166 2-letter country/region code for this Locale.
              If no country has been specified for this Locale, this value is an empty string.



---

### getDisplayCountry()
- getDisplayCountry(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the display name of this Locale's country, in this Locale's language,
      not in the session locale's language.
      If no country has been specified for this Locale, this value is an empty string.


    **Returns:**
    - the display name of this Locale's country, in this Locale's language.
              If no country has been specified for this Locale, this value is an empty string.



---

### getDisplayLanguage()
- getDisplayLanguage(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the display name of this Locale's language, in this Locale's language,
      not in the session locale's language.
      If no country has been specified for this Locale, this value is an empty string.


    **Returns:**
    - the display name of this Locale's language, in this Locale's language.
              If no language has been specified for this Locale, this value is an empty string.



---

### getDisplayName()
- getDisplayName(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the display name of this Locale, in this Locale's language,
      not in the session locale's language.
      If no display name has been specified for this Locale, this value is an empty string.


    **Returns:**
    - the display name of this Locale, in this Locale's language.
              If no display name has been specified for this Locale, this value is an empty string.



---

### getID()
- getID(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the String representation of the localeID.
      
      
      Combines the language and the country key, concatenated with "\_". 
      For example: "en\_US". This attribute is the primary key of the class.


    **Returns:**
    - the String representation of the localeID.


---

### getISO3Country()
- getISO3Country(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the uppercase ISO 3166 3-letter country/region code for this Locale.
      If no country has been specified for this Locale, this value is an empty string.


    **Returns:**
    - the uppercase ISO 3166 3-letter country/region code for this Locale.
              If no country has been specified for this Locale, this value is an empty string.



---

### getISO3Language()
- getISO3Language(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the 3-letter ISO 639 language code for this Locale.
      If no language has been specified for this Locale, this value is an empty string.


    **Returns:**
    - the 3-letter ISO 639 language code for this Locale.
              If no language has been specified for this Locale, this value is an empty string.



---

### getLanguage()
- getLanguage(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the lowercase ISO 639 language code for this Locale.
      If no language has been specified for this Locale, this value is an empty string.


    **Returns:**
    - the lowercase ISO 639 language code for this Locale.
              If no language has been specified for this Locale, this value is an empty string.



---

### getLocale(String) - Variant 1
- static getLocale(localeId: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [Locale](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Locale.md)
  - : Returns a Locale instance for the given localeId, or
      `null` if no such Locale could be found.


    **Parameters:**
    - localeId - the localeID of the desired Locale

    **Returns:**
    - the Locale instance for the given localeId, or
              `null` if no such Locale could be found.


    **API Version:**
:::note
:::

---

### toString()
- toString(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the String representation of the localeID.
      
      
      Combines the language and the country key, concatenated with "\_". 
      For example: "en\_US". This attribute is the primary key of the class.


    **Returns:**
    - the String representation of the localeID.


---


