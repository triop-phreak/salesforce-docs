---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2a78d94332f7358a44e729d6894670b2d186d1654e7f149cddb30c36b3c67370
title: Class JSON
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/TopLevel.JSON.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.JSON.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f03f7b30dba263a11357e2e136f2fb84740e74f166930d2dea25005e44759ea3
products:
  - B2C Commerce
---

# Class JSON

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [TopLevel.JSON](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.JSON.md)

The JSON object is a single object that contains two functions, parse and stringify,
that are used to parse and construct JSON texts. The JSON Data Interchange Format is
described in RFC 4627.



## Constructor Summary

| Constructor | Description |
| --- | --- |
| [JSON](#json)() |  |

## Method Summary

| Method | Description |
| --- | --- |
| static [parse](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.JSON.md#parsestring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | The parse function parses a JSON text (a JSON formatted string) and produces an ECMAScript  value. |
| static [parse](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.JSON.md#parsestring-function)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [Function](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Function.md)) | The parse function parses a JSON text (a JSON formatted string) and produces an ECMAScript  value. |
| static [stringify](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.JSON.md#stringifyobject)([Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)) | The stringify function produces a JSON formatted string that captures information  from a JavaScript value. |
| static [stringify](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.JSON.md#stringifyobject-object)([Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md), [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)) | The stringify function produces a JSON formatted string that captures information  from a JavaScript value. |
| static [stringify](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.JSON.md#stringifyobject-object-string)([Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md), [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | The stringify function produces a JSON formatted string that captures information  from a JavaScript value. |
| static [stringify](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.JSON.md#stringifyobject-object-number)([Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md), [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md), [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | The stringify function produces a JSON formatted string that captures information  from a JavaScript value. |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Constructor Details

### JSON()
- JSON()
  - : 


---

## Method Details

### parse(String)
- static parse(json: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - : The parse function parses a JSON text (a JSON formatted string) and produces an ECMAScript
      value. The JSON format is a restricted form of ECMAScript literal. JSON objects are realized
      as ECMAScript objects. JSON Arrays are realized as ECMAScript arrays. JSON strings, numbers,
      booleans, and null are realized as ECMAScript strings, numbers, booleans, and null.


    **Parameters:**
    - json - a JSON formatted string

    **Returns:**
    - the object produced from the JSON string


---

### parse(String, Function)
- static parse(json: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), reviver: [Function](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Function.md)): [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - : The parse function parses a JSON text (a JSON formatted string) and produces an ECMAScript
      value. The JSON format is a restricted form of ECMAScript literal. JSON objects are realized
      as ECMAScript objects. JSON Arrays are realized as ECMAScript arrays. JSON strings, numbers,
      booleans, and null are realized as ECMAScript strings, numbers, booleans, and null.
      
      The optional reviver parameter is a function that takes two parameters, (key, value). It can
      filter and transform the results. It is called with each of the key/value pairs produced by the
      parse, and its return value is used instead of the original value. If it returns what it
      received, the structure is not modified. If it returns undefined then the member is deleted
      from the result.


    **Parameters:**
    - json - a JSON formatted string
    - reviver - a function, which is called with each key, value pair during parsing

    **Returns:**
    - the object produced from the JSON string


---

### stringify(Object)
- static stringify(value: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : The stringify function produces a JSON formatted string that captures information
      from a JavaScript value. The value parameter is a JavaScript value is usually an
      object or array, although it can also be a string, boolean, number or null.
      
      Note: Stringifying API objects is not supported.


    **Parameters:**
    - value - the value which is stringified

    **Returns:**
    - the JSON string


---

### stringify(Object, Object)
- static stringify(value: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md), replacer: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : The stringify function produces a JSON formatted string that captures information
      from a JavaScript value. The value parameter is a JavaScript value is usually an
      object or array, although it can also be a string, boolean, number or null. The
      optional replacer parameter is either a function that alters the way objects and
      arrays are stringified, or an array of strings that acts as an allowlist for selecting
      the keys that will be stringified.
      
      Note: Stringifying API objects is not supported.


    **Parameters:**
    - value - the value which is stringified
    - replacer - either a function, which is called with a key and value as parameter, or an array with an allowlist

    **Returns:**
    - the JSON string


---

### stringify(Object, Object, String)
- static stringify(value: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md), replacer: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md), space: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : The stringify function produces a JSON formatted string that captures information
      from a JavaScript value. The value parameter is a JavaScript value is usually an
      object or array, although it can also be a string, boolean, number or null. The
      optional replacer parameter is either a function that alters the way objects and
      arrays are stringified, or an array of strings that acts as an allowlist for selecting
      the keys that will be stringified. The optional space parameter is a string or number
      that allows the result to have white space injected into it to improve human readability.
      
      Note: Stringifying API objects is not supported.


    **Parameters:**
    - value - the value which is stringified
    - replacer - either a function, which is called with a key and value as parameter, or an array with an allowlist
    - space - a string for indentation

    **Returns:**
    - the JSON string


---

### stringify(Object, Object, Number)
- static stringify(value: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md), replacer: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md), space: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : The stringify function produces a JSON formatted string that captures information
      from a JavaScript value. The value parameter is a JavaScript value is usually an
      object or array, although it can also be a string, boolean, number or null. The
      optional replacer parameter is either a function that alters the way objects and
      arrays are stringified, or an array of strings that acts as an allowlist for selecting
      the keys that will be stringified. The optional space parameter is a string or number
      that allows the result to have white space injected into it to improve human readability.
      
      Note: Stringifying API objects is not supported.


    **Parameters:**
    - value - the value which is stringified
    - replacer - either a function, which is called with a key and value as parameter, or an array with an allowlist
    - space - the number of space for indenting

    **Returns:**
    - the JSON string


---


