---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 393efc769556cad54c3f9110bfa780b02c65ca314fc1ae7923b819d4fce17c38
title: Class RegExp
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/TopLevel.RegExp.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.RegExp.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9295ec0a607b3ab34443c8aceacbc4b78e04c871c315fefdaaa5af7f61f42147
products:
  - B2C Commerce
---

# Class RegExp

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [TopLevel.RegExp](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.RegExp.md)

The RegExp object is a static object that generates instances of a regular
expression for pattern matching and monitors all regular expressions in the
current window or frame. Consult ECMA standards for the format of the pattern
strings supported by these regular expressions.



## Property Summary

| Property | Description |
| --- | --- |
| [global](#global): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) | If the regular expression instance has the _g_ modifier, then  this property is set to true. |
| [ignoreCase](#ignorecase): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) | If the regular expression instance has the _i_ modifier, then  this property is set to true. |
| [lastIndex](#lastindex): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) | This is the zero-based index value of the character within the  String where the next search for the pattern begins. |
| [multiline](#multiline): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) | If a search extends across multiple lines of test, the _multiline_  property is set to true. |
| [source](#source): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) | A String version of the characters used to create the regular  expression. |

## Constructor Summary

| Constructor | Description |
| --- | --- |
| [RegExp](#regexpstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Constructs the regular expression using the specified  pattern. |
| [RegExp](#regexpstring-string)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Constructs the regular expression using the specified  pattern and attributes. |

## Method Summary

| Method | Description |
| --- | --- |
| [exec](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.RegExp.md#execstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Performs a search through the specified parameter for the  current regular expression and returns an array of match  information if successful. |
| [test](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.RegExp.md#teststring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Returns true if there is a match of the regular expression anywhere in the  specified parameter. |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Property Details

### global
- global: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : If the regular expression instance has the _g_ modifier, then
      this property is set to true.



---

### ignoreCase
- ignoreCase: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : If the regular expression instance has the _i_ modifier, then
      this property is set to true.



---

### lastIndex
- lastIndex: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : This is the zero-based index value of the character within the
      String where the next search for the pattern begins. In a new
      search, the value is zero.



---

### multiline
- multiline: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : If a search extends across multiple lines of test, the _multiline_
      property is set to true.



---

### source
- source: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : A String version of the characters used to create the regular
      expression. The value does not include the forward slash delimiters that
      surround the expression.



---

## Constructor Details

### RegExp(String)
- RegExp(pattern: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))
  - : Constructs the regular expression using the specified
      pattern.


    **Parameters:**
    - pattern - the regular expression pattern to use.


---

### RegExp(String, String)
- RegExp(pattern: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), attributes: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))
  - : Constructs the regular expression using the specified
      pattern and attributes. See the class documentation for more information
      on the pattern and attributes.


    **Parameters:**
    - pattern - the regular expression pattern to use.
    - attributes - one or more attributes that control  how the regular expression is executed.


---

## Method Details

### exec(String)
- exec(string: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [Array](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Array.md)
  - : Performs a search through the specified parameter for the
      current regular expression and returns an array of match
      information if successful. Returns null if the search produces
      no results.


    **Parameters:**
    - string - the String to apply the regular expression.

    **Returns:**
    - an array of match information if successful, null otherwise.


---

### test(String)
- test(string: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Returns true if there is a match of the regular expression anywhere in the
      specified parameter. No additional information is
      available about the results of the search.


    **Parameters:**
    - string - the String to apply the regular expression.

    **Returns:**
    - true if there is a match of the regular expression anywhere in the
      specified parameter, false otherwise.



---


