---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cce5d02d2b3fd044069f65898f34647749b7761a3f7ef312915d413ceb0b8ae8
title: Class String
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/TopLevel.String.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9bf035d75555b2235aa65b036bccb8eb0b47f3c317aa9c3ab6831b6b978c5cfd
products:
  - B2C Commerce
---

# Class String

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [TopLevel.String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)

The String object represents any sequence of zero or more characters that are to be
treated strictly as text.



## Property Summary

| Property | Description |
| --- | --- |
| [length](#length): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) | The length of the String object. |

## Constructor Summary

| Constructor | Description |
| --- | --- |
| [String](#string)() | Constructs the String. |
| [String](#stringnumber)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Constructs the String from the specified  Number object. |
| [String](#stringstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Constructs a new String from the specified  String object. |

## Method Summary

| Method | Description |
| --- | --- |
| [charAt](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md#charatnumber)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Returns a string containing the character at position _index_. |
| [charCodeAt](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md#charcodeatnumber)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Returns the UTF-16 code unit at the given position index. |
| [codePointAt](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md#codepointatnumber)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Returns the Unicode code point at the given position index. |
| [concat](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md#concatstring)([String...](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Returns a new String created by concatenating the string arguments together. |
| [endsWith](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md#endswithstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Tests if this string ends with a given string. |
| [endsWith](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md#endswithstring-number)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Tests if this string ends with a given string. |
| [equals](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md#equalsobject)([Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)) | Returns true if this string is equal to the string representation of the  passed objects. |
| [equalsIgnoreCase](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md#equalsignorecaseobject)([Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)) | Returns true if this string is equal to the string representation of the  passed objects. |
| static [fromCharCode](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md#fromcharcodenumber)([Number...](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Returns a new String from one or more UTF-16 code units. |
| static [fromCodePoint](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md#fromcodepointnumber)([Number...](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Returns a new String from one or more characters with Unicode code points. |
| [includes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md#includesstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Returns if _substring_ is contained in this String object. |
| [includes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md#includesstring-number)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Returns if _substring_ is contained in this String object. |
| [indexOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md#indexofstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Returns the index of _substring_ in this String object. |
| [indexOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md#indexofstring-number)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Returns the index of _substring_ in this String object using  the specified _start_ value as the location to begin searching. |
| [lastIndexOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md#lastindexofstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Returns the last index of _substring_ in this String object. |
| [lastIndexOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md#lastindexofstring-number)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Returns the last index of _substring_ in this String object,  using the specified _start_ position as the location from which  to begin the search. |
| [localeCompare](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md#localecomparestring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Returns a number indicating whether the current String sorts before, the same as,  or after the parameter _other_, based on browser and system-dependent  string localization. |
| [match](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md#matchregexp)([RegExp](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.RegExp.md)) | Returns an array of strings that match the regular expression  _regexp_. |
| [normalize](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md#normalize)() | Returns the normalized form of this Unicode string. |
| [normalize](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md#normalizestring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Returns the normalized form of this Unicode string according to the standard as described in [https://unicode.org/reports/tr15/](https://unicode.org/reports/tr15/). |
| [padEnd](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md#padendnumber)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Appends space characters to the current string to ensure the resulting string reaches the given target length. |
| [padEnd](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md#padendnumber-string)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Appends a string (possibly multiple times) to the current string to ensure the resulting string reaches the given target length. |
| [padStart](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md#padstartnumber)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Prepends space characters to the current string to ensure the resulting string reaches the given target length. |
| [padStart](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md#padstartnumber-string)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Prepends a string (possibly multiple times) to the current string to ensure the resulting string reaches the given target length. |
| static [raw](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md#rawobject-string)([Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md), [String...](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | The static `String.raw()` method is a tag function of template literals. |
| [repeat](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md#repeatnumber)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Returns a new string repeating this string the given number of times. |
| [replace](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md#replaceregexp-function)([RegExp](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.RegExp.md), [Function](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Function.md)) | Returns a new String that results when matches of the _regexp_  parameter are replaced by using the specified _function_. |
| [replace](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md#replaceregexp-string)([RegExp](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.RegExp.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Returns a new String that results when matches of the _regexp_  parameter are replaced by the _replacement_ parameter. |
| [replace](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md#replacestring-function)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [Function](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Function.md)) | Returns a new String that results when matches of the _literal_  parameter are replaced by using the specified _function_. |
| ~~[replace](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md#replacestring-function-string)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [Function](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Function.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))~~ | Returns a new String that results when matches of the _literal_  parameter are replaced by using the specified _function_. |
| [replace](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md#replacestring-string)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Returns a new String that results when matches of the _literal_  parameter are replaced by the _replacement_ parameter. |
| ~~[replace](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md#replacestring-string-string)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))~~ | Returns a new String that results when matches of the _literal_  parameter are replaced by the _replacement_ parameter. |
| [search](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md#searchregexp)([RegExp](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.RegExp.md)) | Searches for a match between the passed regular expression and this  string and returns the zero-based index of the match, or -1 if no match  is found. |
| [slice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md#slicenumber-number)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Returns a substring of the current String where the  specified _start_ and _end_ locations are used  to delimit the String. |
| [split](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md#splitregexp)([RegExp](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.RegExp.md)) | Returns an array of String instances created by splitting the current  String based on the regular expression. |
| [split](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md#splitregexp-number)([RegExp](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.RegExp.md), [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Returns an array of String instances created by splitting the current  String based on the regular expression and limited in size by the _limit_  parameter. |
| [split](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md#splitstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Returns an array of String instances created by splitting the current  String based on the delimiter. |
| [split](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md#splitstring-number)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Returns an array of String instances created by splitting the current  String based on the delimiter and limited in size by the _limit_  parameter. |
| [startsWith](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md#startswithstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Tests if this string starts with a given string. |
| [startsWith](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md#startswithstring-number)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Tests if this string starts with a given string. |
| [substr](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md#substrnumber)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Creates and returns a new String by splitting the current string  at the specified _start_ location until the end of the String. |
| [substr](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md#substrnumber-number)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Creates and returns a new String by splitting the current string  at the specified _start_ location and limited by the _length_  value. |
| [substring](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md#substringnumber)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Creates and returns a new String by splitting the current string  at the specified _from_ location until the end of the String. |
| [substring](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md#substringnumber-number)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Creates and returns a new String by splitting the current string  at the specified _from_ location until the specified _to_ location. |
| [toLocaleLowerCase](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md#tolocalelowercase)() | Returns a copy of the current string in all lower-case letters. |
| [toLocaleUpperCase](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md#tolocaleuppercase)() | Returns a copy of the current string in all upper-case letters. |
| [toLowerCase](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md#tolowercase)() | Returns a copy of the current string in all lower-case letters. |
| [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md#tostring)() | Returns a String value of this object. |
| [toUpperCase](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md#touppercase)() | Returns a copy of the current string in all upper-case letters. |
| [trim](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md#trim)() | Removes white space characters at the start and the end of the string. |
| [trimEnd](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md#trimend)() | Removes white space characters at the end of the string. |
| [trimLeft](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md#trimleft)() | Removes white space characters at the start of the string. |
| [trimRight](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md#trimright)() | Removes white space characters at the end of the string. |
| [trimStart](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md#trimstart)() | Removes white space characters at the start of the string. |
| [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md#valueof)() | Returns a String value of this object. |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Property Details

### length
- length: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : The length of the String object.


---

## Constructor Details

### String()
- String()
  - : Constructs the String.


---

### String(Number)
- String(num: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md))
  - : Constructs the String from the specified
      Number object.


    **Parameters:**
    - num - the number that will  be converted to a String.


---

### String(String)
- String(str: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))
  - : Constructs a new String from the specified
      String object.


    **Parameters:**
    - str - the String that will  be converted to a new String.


---

## Method Details

### charAt(Number)
- charAt(index: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns a string containing the character at position _index_.
      You should use this method instead
      of substring when you need only a single character.


    **Parameters:**
    - index - the index at which the character string is located.

    **Returns:**
    - a string containing the character at position _index_.


---

### charCodeAt(Number)
- charCodeAt(index: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the UTF-16 code unit at the given position index. If the position is invalid `NaN` is returned.

    **Parameters:**
    - index - The index of the code unit within the string.

    **Returns:**
    - a non-negative integer representing a UTF-16 code unit or `NaN` if the index is not valid.


---

### codePointAt(Number)
- codePointAt(index: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the Unicode code point at the given position index. The index is a position within the string in UTF-16
      encoding. If the index points to the begin of a surrogate pair the only the code unit at the position is returned.
      If the index is invalid `undefined` is returned.


    **Parameters:**
    - index - The index of the starting code unit within the string.

    **Returns:**
    - The Unicode code point, an UTF-16 code unit or `undefined`.

    **API Version:**
**note:** Available from version 21.2.

---

### concat(String...)
- concat(strings: [String...](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns a new String created by concatenating the string arguments together.

    **Parameters:**
    - strings - zero, one, or more String arguments

    **Returns:**
    - a new String created by concatenating the string arguments together.


---

### endsWith(String)
- endsWith(searchString: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Tests if this string ends with a given string.

    **Parameters:**
    - searchString - The characters to be searched for this string.

    **Returns:**
    - `true` if the search string was found else `false`

    **API Version:**
**note:** Available from version 21.2.

---

### endsWith(String, Number)
- endsWith(searchString: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), length: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Tests if this string ends with a given string.

    **Parameters:**
    - searchString - The characters to be searched for this string.
    - length - Assumes this string has only this given length.

    **Returns:**
    - `true` if the search string was found else `false`

    **API Version:**
**note:** Available from version 21.2.

---

### equals(Object)
- equals(obj: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Returns true if this string is equal to the string representation of the
      passed objects.


    **Parameters:**
    - obj - another object, typically another string


---

### equalsIgnoreCase(Object)
- equalsIgnoreCase(obj: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Returns true if this string is equal to the string representation of the
      passed objects. The comparison is done case insensitive.


    **Parameters:**
    - obj - another object, typically another string


---

### fromCharCode(Number...)
- static fromCharCode(c: [Number...](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns a new String from one or more UTF-16 code units.

    **Parameters:**
    - c - zero, one, or more UTF-16 code units.


---

### fromCodePoint(Number...)
- static fromCodePoint(c: [Number...](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns a new String from one or more characters with Unicode code points.

    **Parameters:**
    - c - zero, one, or more code points.

    **API Version:**
**note:** Available from version 21.2.

---

### includes(String)
- includes(substring: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Returns if _substring_ is contained in this String object.

    **Parameters:**
    - substring - the String to search for in this String.

    **Returns:**
    - `true` if _substring_ occurs within the current string, else `false`.

    **API Version:**
**note:** Available from version 21.2.

---

### includes(String, Number)
- includes(substring: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), start: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Returns if _substring_ is contained in this String object.

    **Parameters:**
    - substring - the String to search for in this String.
    - start - the location in the String from which to begin the search.

    **Returns:**
    - `true` if _substring_ occurs within the current string, else `false`.

    **API Version:**
**note:** Available from version 21.2.

---

### indexOf(String)
- indexOf(substring: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the index of _substring_ in this String object.
      If there is no match, _-1_ is returned.


    **Parameters:**
    - substring - the String to search for in this String.

    **Returns:**
    - the index of _substring_ or _-1_.


---

### indexOf(String, Number)
- indexOf(substring: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), start: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the index of _substring_ in this String object using
      the specified _start_ value as the location to begin searching.
      If there is no match, _-1_ is returned.


    **Parameters:**
    - substring - the String to search for in this String.
    - start - the location in the String from which to  begin the search.

    **Returns:**
    - the index of _substring_ or _-1_.


---

### lastIndexOf(String)
- lastIndexOf(substring: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the last index of _substring_ in this String object.
      If there is no match, _-1_ is returned.


    **Parameters:**
    - substring - the String to search for in this String.

    **Returns:**
    - the last index of _substring_ or _-1_.


---

### lastIndexOf(String, Number)
- lastIndexOf(substring: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), start: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the last index of _substring_ in this String object,
      using the specified _start_ position as the location from which
      to begin the search.
      If there is no match, _-1_ is returned.


    **Parameters:**
    - substring - the String to search for in this String.
    - start - the location from which to begin the search.

    **Returns:**
    - the last index of _substring_ or _-1_.


---

### localeCompare(String)
- localeCompare(other: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns a number indicating whether the current String sorts before, the same as,
      or after the parameter _other_, based on browser and system-dependent
      string localization.


    **Parameters:**
    - other - the String to compare against this String.

    **Returns:**
    - a number indicating whether the current String sorts before, the same as,
      or after the parameter _other_.



---

### match(RegExp)
- match(regexp: [RegExp](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.RegExp.md)): [String\[\]](TopLevel.String.md)
  - : Returns an array of strings that match the regular expression
      _regexp_.


    **Parameters:**
    - regexp - the regular expression to use.

    **Returns:**
    - an array of strings that match the regular expression.


---

### normalize()
- normalize(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the normalized form of this Unicode string. Same as calling [normalize(String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md#normalizestring) with parameter **'NFC'**.

    **Returns:**
    - The normalized form of this Unicode string.

    **API Version:**
**note:** Available from version 21.2.

---

### normalize(String)
- normalize(form: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the normalized form of this Unicode string according to the standard as described in [https://unicode.org/reports/tr15/](https://unicode.org/reports/tr15/).
      In a normalized string, identical text is replaced by identical sequences of code points.


    **Parameters:**
    - form - The normalization variant to use. Must be one of **'NFC'**, **'NFD'**, **'NFKC'**, **'NFKD'**.

    **Returns:**
    - The normalized form of this Unicode string.

    **API Version:**
**note:** Available from version 21.2.

---

### padEnd(Number)
- padEnd(targetLength: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Appends space characters to the current string to ensure the resulting string reaches the given target length.

    **Parameters:**
    - targetLength - The length to be reached.

    **Returns:**
    - This string if the string length is already greater than or equal to the target length. Else a new string with the _targetLength_ ending with space characters.

    **API Version:**
**note:** Available from version 21.2.

---

### padEnd(Number, String)
- padEnd(targetLength: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), fillString: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Appends a string (possibly multiple times) to the current string to ensure the resulting string reaches the given target length.

    **Parameters:**
    - targetLength - The length to be reached.
    - fillString - The string providing the characters to be used for filling.

    **Returns:**
    - This string if the string length is already greater than or equal to the target length. Else a new string with the _targetLength_ with the (possibly multiple times) added and truncated _fillString_.

    **API Version:**
**note:** Available from version 21.2.

---

### padStart(Number)
- padStart(targetLength: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Prepends space characters to the current string to ensure the resulting string reaches the given target length.

    **Parameters:**
    - targetLength - The length to be reached.

    **Returns:**
    - This string if the string length is already greater than or equal to the target length. Else a new string with the _targetLength_ starting with space characters.

    **API Version:**
**note:** Available from version 21.2.

---

### padStart(Number, String)
- padStart(targetLength: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), fillString: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Prepends a string (possibly multiple times) to the current string to ensure the resulting string reaches the given target length.

    **Parameters:**
    - targetLength - The length to be reached.
    - fillString - The string providing the characters to be used for filling.

    **Returns:**
    - This string if the string length is already greater than or equal to the target length. Else a new string with the _targetLength_ with the (possibly multiple times) added and truncated _fillString_.

    **API Version:**
**note:** Available from version 21.2.

---

### raw(Object, String...)
- static raw(callSite: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md), substitutions: [String...](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : The static `String.raw()` method is a tag function of template literals.
      
      
      It can be used in different ways:
      
      ```
      String.raw`Hello\n${40+2}!`;
      // returns: Hello\n42!
      // \ is here not an escape character like in string literals
      
      String.raw({ raw: ['a', 'b', 'c'] }, '-', '.' );
      // returns: a-b.c
      ```


    **Parameters:**
    - callSite - A well-formed template call site object, like `{ raw: ['a', 'b', 'c'] }`.
    - substitutions - The substitution values.

    **Returns:**
    - A string constructed by the template with filled substitutions.

    **API Version:**
**note:** Available from version 22.7.

---

### repeat(Number)
- repeat(count: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns a new string repeating this string the given number of times.

    **Parameters:**
    - count - The number of times this string should be repeated. Must be non-negative.

    **Returns:**
    - A new string repeating this string the given number of times.

    **API Version:**
**note:** Available from version 21.2.

---

### replace(RegExp, Function)
- replace(regexp: [RegExp](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.RegExp.md), function: [Function](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Function.md)): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns a new String that results when matches of the _regexp_
      parameter are replaced by using the specified _function_. The
      original String is not modified so you must capture the new String
      in a variable to preserve changes. When you specify a function as the
      second parameter, the function is invoked after the match has been performed.


    **Parameters:**
    - regexp - the regular expression to use.
    - function - a Function that operates on matches of  _regexp_ in the current String.

    **Returns:**
    - a new String that results when matches of the _regexp_
      parameter are replaced by the _function_.



---

### replace(RegExp, String)
- replace(regexp: [RegExp](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.RegExp.md), replacement: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns a new String that results when matches of the _regexp_
      parameter are replaced by the _replacement_ parameter. The
      original String is not modified so you must capture the new String
      in a variable to preserve changes. If regexp has the global flag set,
      all occurrences are replaced, if the global flag is not set only the
      first occurrence is replaced.


    **Parameters:**
    - regexp - the regular expression to use.
    - replacement - a String that is to take the place of all matches of  _regexp_ in the current String.

    **Returns:**
    - a new String that results when matches of the _regexp_
      parameter are replaced by the _replacement_.



---

### replace(String, Function)
- replace(literal: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), function: [Function](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Function.md)): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns a new String that results when matches of the _literal_
      parameter are replaced by using the specified _function_. The
      original String is not modified so you must capture the new String
      in a variable to preserve changes. When you specify a function as the
      second parameter, the function is invoked after the match has been
      performed.


    **Parameters:**
    - literal - the literal string to locate.
    - function - a Function that operates on the match of  _literal_ in the current String.

    **Returns:**
    - a new String that results when the first match of the _literal_
      parameter is replaced by the specified _function_.



---

### replace(String, Function, String)
- ~~replace(literal: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), function: [Function](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Function.md), flags: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)~~
  - : Returns a new String that results when matches of the _literal_
      parameter are replaced by using the specified _function_. The
      original String is not modified so you must capture the new String
      in a variable to preserve changes. When you specify a function as the
      second parameter, the function is invoked after the match has been
      performed.


    **Parameters:**
    - literal - the literal string to locate.
    - function - a Function that operates on the match of  _literal_ in the current String.
    - flags - a String containing any combination of the Regular  Expression flags of g - global match, i - ignore case, m - match over  multiple lines.

    **Returns:**
    - a new String that results when the first match of the _literal_
      parameter is replaced by the specified _function_.


    **Deprecated:**
**warning:** Use [replace(RegExp, Function)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md#replaceregexp-function) instead.
    **API Version:**
**note:** No longer available as of version 21.2.

---

### replace(String, String)
- replace(literal: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), replacement: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns a new String that results when matches of the _literal_
      parameter are replaced by the _replacement_ parameter. The
      original String is not modified so you must capture the new String
      in a variable to preserve changes. This method only replaces the first
      occurrence of the literal. To replace all occurrences see the polymorphic
      method with a regular expression as argument.


    **Parameters:**
    - literal - the literal string to locate.
    - replacement - a String that is to take the place of all matches of  _regexp_ in the current String.

    **Returns:**
    - a new String that results when the first match of the _literal_
      parameter is replaced by the _replacement_ parameter.



---

### replace(String, String, String)
- ~~replace(literal: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), replacement: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), flags: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)~~
  - : Returns a new String that results when matches of the _literal_
      parameter are replaced by the _replacement_ parameter. The
      original String is not modified so you must capture the new String
      in a variable to preserve changes. This method only replaces the first
      occurrence of the literal. To replace all occurrences see the polymorphic
      method with a regular expression as argument. Note that if flags


    **Parameters:**
    - literal - the literal string to locate.
    - replacement - a String that is to take the place of all matches of  _regexp_ in the current String.
    - flags - a String containing any combination of the Regular  Expression flags of g - global match, i - ignore case, m - match over  multiple lines.

    **Returns:**
    - a new String that results when the first match of the _literal_
      parameter is replaced by the _replacement_ parameter.


    **Deprecated:**
**warning:** Use [replace(RegExp, String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md#replaceregexp-string) instead.
    **API Version:**
**note:** No longer available as of version 21.2.

---

### search(RegExp)
- search(regexp: [RegExp](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.RegExp.md)): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Searches for a match between the passed regular expression and this
      string and returns the zero-based index of the match, or -1 if no match
      is found.


    **Parameters:**
    - regexp - the regular expression to use.

    **Returns:**
    - the zero-based indexed value of the first character in the
              current string that matches the pattern of the regular expression
              _regexp_, or -1 if no match is found.



---

### slice(Number, Number)
- slice(start: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), end: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns a substring of the current String where the
      specified _start_ and _end_ locations are used
      to delimit the String.


    **Parameters:**
    - start - the start position in the current  String from which the slice will begin.
    - end - the end position in the current  String from which the slice will terminate.

    **Returns:**
    - the String between the _start_ and _end_ positions.


---

### split(RegExp)
- split(regexp: [RegExp](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.RegExp.md)): [String\[\]](TopLevel.String.md)
  - : Returns an array of String instances created by splitting the current
      String based on the regular expression.


    **Parameters:**
    - regexp - the regular expression to use to split the string.

    **Returns:**
    - an array of String instances created by splitting the current
      String based on the regular expression.



---

### split(RegExp, Number)
- split(regexp: [RegExp](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.RegExp.md), limit: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [String\[\]](TopLevel.String.md)
  - : Returns an array of String instances created by splitting the current
      String based on the regular expression and limited in size by the _limit_
      parameter.


    **Parameters:**
    - regexp - the regular expression to use to split the string.
    - limit - controls the maximum number of items that will  be returned.

    **Returns:**
    - an array of String instances created by splitting the current
      String based on the regular expression and limited in size by the _limit_
      parameter.



---

### split(String)
- split(delimiter: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [String\[\]](TopLevel.String.md)
  - : Returns an array of String instances created by splitting the current
      String based on the delimiter.


    **Parameters:**
    - delimiter - the delimiter to use to split the string.

    **Returns:**
    - an array of String instances created by splitting the current
      String based on the delimiter.



---

### split(String, Number)
- split(delimiter: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), limit: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [String\[\]](TopLevel.String.md)
  - : Returns an array of String instances created by splitting the current
      String based on the delimiter and limited in size by the _limit_
      parameter.


    **Parameters:**
    - delimiter - the delimiter to use to split the string.
    - limit - controls the maximum number of items that will  be returned.

    **Returns:**
    - an array of String instances created by splitting the current
      String based on the delimiter and limited in size by the _limit_
      parameter.



---

### startsWith(String)
- startsWith(searchString: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Tests if this string starts with a given string.

    **Parameters:**
    - searchString - The characters to be searched for this string.

    **Returns:**
    - `true` if the search string was found else `false`

    **API Version:**
**note:** Available from version 21.2.

---

### startsWith(String, Number)
- startsWith(searchString: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), position: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Tests if this string starts with a given string.

    **Parameters:**
    - searchString - The characters to be searched for this string.
    - position - The position in this string at which to begin searching for searchString.

    **Returns:**
    - `true` if the search string was found else `false`

    **API Version:**
**note:** Available from version 21.2.

---

### substr(Number)
- substr(start: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Creates and returns a new String by splitting the current string
      at the specified _start_ location until the end of the String.


    **Parameters:**
    - start - the start position in the current string from which  the new string will be created.

    **Returns:**
    - a new String created by splitting the current string
      starting at the specified _start_ location until the end of the String.



---

### substr(Number, Number)
- substr(start: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), length: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Creates and returns a new String by splitting the current string
      at the specified _start_ location and limited by the _length_
      value.


    **Parameters:**
    - start - the start position in the current string from which  the new string will be created.
    - length - controls the length of the new string.

    **Returns:**
    - a new String created by splitting the current string
      starting at the specified _start_ location and limited by the _length_
      value.



---

### substring(Number)
- substring(from: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Creates and returns a new String by splitting the current string
      at the specified _from_ location until the end of the String.


    **Parameters:**
    - from - the start position in the current string from which  the new string will be created.

    **Returns:**
    - a new String created by splitting the current string
      starting at the specified _from_ location until the end of the String.



---

### substring(Number, Number)
- substring(from: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), to: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Creates and returns a new String by splitting the current string
      at the specified _from_ location until the specified _to_ location.


    **Parameters:**
    - from - the start position in the current string from which  the new string will be created.
    - to - the end position in the current string from which the  new string will be created.

    **Returns:**
    - a new String created by splitting the current string
      starting at the specified _from_ location until the specified
      _to_ location.
      value.



---

### toLocaleLowerCase()
- toLocaleLowerCase(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns a copy of the current string in all lower-case letters.

    **Returns:**
    - a copy of the current string in all lower-case letters.


---

### toLocaleUpperCase()
- toLocaleUpperCase(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns a copy of the current string in all upper-case letters.

    **Returns:**
    - a copy of the current string in all upper-case letters.


---

### toLowerCase()
- toLowerCase(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns a copy of the current string in all lower-case letters.

    **Returns:**
    - a copy of the current string in all lower-case letters.


---

### toString()
- toString(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns a String value of this object.

    **Returns:**
    - a String value of this object.


---

### toUpperCase()
- toUpperCase(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns a copy of the current string in all upper-case letters.

    **Returns:**
    - a copy of the current string in all upper-case letters.


---

### trim()
- trim(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Removes white space characters at the start and the end of the string.

    **Returns:**
    - A new string without leading and ending white space characters.


---

### trimEnd()
- trimEnd(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Removes white space characters at the end of the string.

    **Returns:**
    - A new string without ending white space characters.

    **API Version:**
**note:** Available from version 21.2.

---

### trimLeft()
- trimLeft(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Removes white space characters at the start of the string.
      [trimStart()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md#trimstart) should be used instead of this.


    **Returns:**
    - A new string without leading white space characters.

    **API Version:**
**note:** Available from version 21.2.

---

### trimRight()
- trimRight(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Removes white space characters at the end of the string.
      [trimEnd()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md#trimend) should be used instead of this.


    **Returns:**
    - A new string without ending white space characters.

    **API Version:**
**note:** Available from version 21.2.

---

### trimStart()
- trimStart(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Removes white space characters at the start of the string.

    **Returns:**
    - A new string without leading white space characters.

    **API Version:**
**note:** Available from version 21.2.

---

### valueOf()
- valueOf(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns a String value of this object.

    **Returns:**
    - a String value of this object.


---


