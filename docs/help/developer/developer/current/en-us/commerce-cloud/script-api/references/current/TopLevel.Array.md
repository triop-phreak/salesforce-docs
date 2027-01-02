---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f5904f07bac7757426a1137c9bdee018a77866de6313c7f8b4525d8698d105ff
title: Class Array
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/TopLevel.Array.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Array.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fb23308f0eec931d0b2cc71de0abf33ded7ff1b70d4d238659997c2089a7e520
products:
  - B2C Commerce
---

# Class Array

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [TopLevel.Array](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Array.md)

An Array of items.


## Property Summary

| Property | Description |
| --- | --- |
| [length](#length): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) | The length of the Array. |

## Constructor Summary

| Constructor | Description |
| --- | --- |
| [Array](#array)() | Constructs an Array. |
| [Array](#arraynumber)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Constructs an Array of the specified  length. |
| [Array](#arrayobject)([Object...](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)) | Constructs an Array using the specified values. |

## Method Summary

| Method | Description |
| --- | --- |
| [concat](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Array.md#concatobject)([Object...](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)) | Constructs an Array by concatenating multiple values. |
| [copyWithin](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Array.md#copywithinnumber-number-number)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Copies elements within this array. |
| [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Array.md#entries)() | Returns an iterator containing all index/value pairs of this array. |
| [every](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Array.md#everyfunction)([Function](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Function.md)) | Returns true if every element in this array satisfies the test  performed in the callback function. |
| [every](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Array.md#everyfunction-object)([Function](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Function.md), [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)) | Returns true if every element in the thisObject argument satisfies the  test performed in the callback function, false otherwise. |
| [fill](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Array.md#fillobject-number-number)([Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md), [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Sets multiple entries of this array to specific value. |
| [filter](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Array.md#filterfunction)([Function](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Function.md)) | Returns a new Array with all of the elements that pass the test  implemented by the callback function. |
| [filter](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Array.md#filterfunction-object)([Function](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Function.md), [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)) | Returns a new Array with all of the elements that pass the test  implemented by the callback function that is run against the  specified Array, thisObject. |
| [find](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Array.md#findfunction-object)([Function](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Function.md), [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)) | Returns the first value within the array that satisfies the test  defined in the callback function. |
| [findIndex](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Array.md#findindexfunction-object)([Function](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Function.md), [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)) | Returns the index of the first value within the array that satisfies the test  defined in the callback function. |
| [forEach](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Array.md#foreachfunction)([Function](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Function.md)) | Runs the provided callback function once for each element present in  the Array. |
| [forEach](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Array.md#foreachfunction-object)([Function](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Function.md), [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)) | Runs the provided callback function once for each element present in  the specified Array, thisObject. |
| static [from](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Array.md#fromobject-function-object)([Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md), [Function](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Function.md), [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)) | Creates a new array from an array-like object or an [Iterable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Iterable.md). |
| [includes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Array.md#includesobject-number)([Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md), [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Returns if the array contains a specific value. |
| [indexOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Array.md#indexofobject)([Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)) | Returns the first index at which a given element can be found in the  array, or -1 if it is not present. |
| [indexOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Array.md#indexofobject-number)([Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md), [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Returns the first index at which a given element can be found in the  array starting at fromIndex, or -1 if it is not present. |
| static [isArray](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Array.md#isarrayobject)([Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)) | Checks if the passed object is an array. |
| [join](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Array.md#join)() | Converts all Array elements to Strings and concatenates them. |
| [join](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Array.md#joinstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Converts all array elements to Strings and concatenates them. |
| [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Array.md#keys)() | Returns an iterator containing all indexes of this array. |
| [lastIndexOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Array.md#lastindexofobject)([Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)) | Returns the last index at which a given element can be found in the  array, or -1 if it is not present. |
| [lastIndexOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Array.md#lastindexofobject-number)([Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md), [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Returns the last index at which a given element can be found in the  array starting at fromIndex, or -1 if it is not present. |
| [map](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Array.md#mapfunction)([Function](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Function.md)) | Creates a new Array with the results of calling the specified function  on every element in this Array. |
| [map](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Array.md#mapfunction-object)([Function](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Function.md), [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)) | Creates a new Array with the results of calling the specified function  on every element in the specified Array. |
| static [of](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Array.md#ofobject)([Object...](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)) | Creates a new array from a variable list of elements. |
| [pop](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Array.md#pop)() | Removes and returns the last element of the Array. |
| [push](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Array.md#pushobject)([Object...](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)) | Appends elements to the Array. |
| [reverse](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Array.md#reverse)() | Reverses the order of the elements in the Array. |
| [shift](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Array.md#shift)() | Shifts elements down in the Array and returns the  former first element. |
| [slice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Array.md#slicenumber-number)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Returns a new Array containing a portion of the  Array using the specified start and end positions. |
| [some](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Array.md#somefunction)([Function](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Function.md)) | Returns true if any of the elements in the Array pass the test  defined in the callback function, false otherwise. |
| [some](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Array.md#somefunction-object)([Function](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Function.md), [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)) | Returns true if any of the elements in the specified Array pass the test  defined in the callback function, false otherwise. |
| [sort](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Array.md#sort)() | Sorts the elements of the Array in alphabetical order based on character encoding. |
| [sort](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Array.md#sortfunction)([Function](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Function.md)) | Sorts the elements of the Array in alphabetical  order based on character encoding. |
| [splice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Array.md#splicenumber-number-object)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), [Object...](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)) | Deletes the specified number of elements from the Array at the specified position,  and then inserts values into the Array at that location. |
| [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Array.md#tolocalestring)() | Converts the Array to a localized String. |
| [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Array.md#tostring)() | Converts the Array to a String. |
| [unshift](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Array.md#unshiftobject)([Object...](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)) | Inserts elements at the beginning of the Array. |
| [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Array.md#values)() | Returns an iterator containing all values of this array. |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Property Details

### length
- length: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : The length of the Array.


---

## Constructor Details

### Array()
- Array()
  - : Constructs an Array.


---

### Array(Number)
- Array(length: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md))
  - : Constructs an Array of the specified
      length.


    **Parameters:**
    - length - the length of the Array.


---

### Array(Object...)
- Array(values: [Object...](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md))
  - : Constructs an Array using the specified values.

    **Parameters:**
    - values - zero or more values that are stored in the Array.


---

## Method Details

### concat(Object...)
- concat(values: [Object...](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): [Array](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Array.md)
  - : Constructs an Array by concatenating multiple values.

    **Parameters:**
    - values - one or more Array values.

    **Returns:**
    - a new Array containing the concatenated values.


---

### copyWithin(Number, Number, Number)
- copyWithin(target: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), start: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), end: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [Array](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Array.md)
  - : Copies elements within this array. The array length is not changed.

    **Parameters:**
    - target - The target of the first element to copy.
    - start - Optional. The first index to copy. Default is 0.
    - end - Optional. The index of the end. This element is not included. Default is copy all to the array end.

    **Returns:**
    - This array.

    **API Version:**
**note:** Available from version 21.2.

---

### entries()
- entries(): [ES6Iterator](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.ES6Iterator.md)
  - : Returns an iterator containing all index/value pairs of this array.
      The iterator produces a series of two-element arrays with the first element as the index and the second element as the value.


    **API Version:**
**note:** Available from version 21.2.

---

### every(Function)
- every(callback: [Function](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Function.md)): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Returns true if every element in this array satisfies the test
      performed in the callback function.  The callback function is
      invoked with three arguments: the value of the element,
      the index of the element, and the Array object being traversed.


    **Parameters:**
    - callback - the function to call to determine if every element  in this array satisfies the test defined by the function.  The callback function is  invoked with three arguments: the value of the element,  the index of the element, and the Array object being traversed.

    **Returns:**
    - true if every element in this array satisfies the test
      performed in the callback function.


    **See Also:**
    - [Function](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Function.md)


---

### every(Function, Object)
- every(callback: [Function](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Function.md), thisObject: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Returns true if every element in the thisObject argument satisfies the
      test performed in the callback function, false otherwise.
      The callback function is invoked with three arguments: the value of the
      element, the index of the element, and the Array object being traversed.


    **Parameters:**
    - callback - the function to call to determine if every element  in this array satisfies the test defined by the function. The callback  function is invoked with three arguments: the value of the element,  the index of the element, and the Array object being traversed.
    - thisObject - the Object to use as 'this' when executing callback.

    **Returns:**
    - true if every element in thisObject satisfies the test
      performed in the callback function, false otherwise.


    **See Also:**
    - [Function](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Function.md)


---

### fill(Object, Number, Number)
- fill(value: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md), start: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), end: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [Array](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Array.md)
  - : Sets multiple entries of this array to specific value.

    **Parameters:**
    - value - The value to set.
    - start - Optional. The first index to copy. Default is 0.
    - end - Optional. The index of the end. This element is not included. Default is copy all to the array end.

    **Returns:**
    - This array.

    **API Version:**
**note:** Available from version 21.2.

---

### filter(Function)
- filter(callback: [Function](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Function.md)): [Array](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Array.md)
  - : Returns a new Array with all of the elements that pass the test
      implemented by the callback function. The callback function is
      invoked with three arguments: the value of the element,
      the index of the element, and the Array object being traversed.


    **Parameters:**
    - callback - the function that is called on this Array and  which returns a new Array containing the elements that satisfy the  function's test. The callback function is  invoked with three arguments: the value of the element,  the index of the element, and the Array object being traversed.

    **Returns:**
    - a new Array containing the elements that satisfy the
      function's test.



---

### filter(Function, Object)
- filter(callback: [Function](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Function.md), thisObject: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): [Array](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Array.md)
  - : Returns a new Array with all of the elements that pass the test
      implemented by the callback function that is run against the
      specified Array, thisObject. The callback function is
      invoked with three arguments: the value of the element,
      the index of the element, and the Array object being traversed.


    **Parameters:**
    - callback - the function that is called on the thisObject Array and  which returns a new Array containing the elements that satisfy the  function's test. The callback function is  invoked with three arguments: the value of the element,  the index of the element, and the Array object being traversed.
    - thisObject - the Object to use as 'this' when executing callback.

    **Returns:**
    - a new Array containing the elements that satisfy the
      function's test.



---

### find(Function, Object)
- find(callback: [Function](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Function.md), thisObject: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - : Returns the first value within the array that satisfies the test
      defined in the callback function.


    **Parameters:**
    - callback - The function to call, which is invoked with three  arguments: the value of the element, the index of the element, and the  Array object being traversed.
    - thisObject - The object to use as 'this' when executing callback.

    **Returns:**
    - The first value within the array that satisfies the test
      defined in the callback function, `undefined` if no matching value was found.


    **API Version:**
**note:** Available from version 21.2.

---

### findIndex(Function, Object)
- findIndex(callback: [Function](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Function.md), thisObject: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the index of the first value within the array that satisfies the test
      defined in the callback function.


    **Parameters:**
    - callback - The function to call, which is invoked with three  arguments: the value of the element, the index of the element, and the  Array object being traversed.
    - thisObject - The object to use as 'this' when executing callback.

    **Returns:**
    - The index of the first value within the array that satisfies the test
      defined in the callback function, `-1` if no matching value was found.


    **API Version:**
**note:** Available from version 21.2.

---

### forEach(Function)
- forEach(callback: [Function](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Function.md)): void
  - : Runs the provided callback function once for each element present in
      the Array. The callback function is invoked only for indexes of the
      Array which have assigned values; it is not invoked for indexes which
      have been deleted or which have never been assigned a value.


    **Parameters:**
    - callback - the function to call, which is invoked with three  arguments: the value of the element, the index of the element, and the  Array object being traversed.


---

### forEach(Function, Object)
- forEach(callback: [Function](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Function.md), thisObject: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): void
  - : Runs the provided callback function once for each element present in
      the specified Array, thisObject. The callback function is invoked only
      for indexes of the Array which have assigned values; it is not invoked
      for indexes which have been deleted or which have never been assigned
      a value.


    **Parameters:**
    - callback - the function to call, which is invoked with three  arguments: the value of the element, the index of the element, and the  Array object being traversed.
    - thisObject - the Object to use as 'this' when executing callback.


---

### from(Object, Function, Object)
- static from(arrayLike: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md), mapFn: [Function](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Function.md), thisObject: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): [Array](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Array.md)
  - : Creates a new array from an array-like object or an [Iterable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Iterable.md).

    **Parameters:**
    - arrayLike - An array-like object or an iterable that provides the elements for the new array.
    - mapFn - Optional. A function that maps the input elements into the value for the new array.
    - thisObject - Optional. The Object to use as 'this' when executing mapFn.

    **Returns:**
    - The newly created array.

    **API Version:**
**note:** Available from version 21.2.

---

### includes(Object, Number)
- includes(valueToFind: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md), fromIndex: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Returns if the array contains a specific value.

    **Parameters:**
    - valueToFind - The value to look for.
    - fromIndex - Optional. The index to start from.

    **Returns:**
    - `true` if the value is found in the array else `false`.

    **API Version:**
**note:** Available from version 21.2.

---

### indexOf(Object)
- indexOf(elementToLocate: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the first index at which a given element can be found in the
      array, or -1 if it is not present.


    **Parameters:**
    - elementToLocate - the element to locate in the Array.

    **Returns:**
    - the index of the element or -1 if it is no preset.


---

### indexOf(Object, Number)
- indexOf(elementToLocate: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md), fromIndex: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the first index at which a given element can be found in the
      array starting at fromIndex, or -1 if it is not present.


    **Parameters:**
    - elementToLocate - the element to locate in the Array.
    - fromIndex - the index from which to start looking for the element.

    **Returns:**
    - the index of the element or -1 if it is no preset.


---

### isArray(Object)
- static isArray(object: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Checks if the passed object is an array.

    **Parameters:**
    - object - The object to ckeck.

    **Returns:**
    - `true` if the passed object is an array else `false`.


---

### join()
- join(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Converts all Array elements to Strings and concatenates them.

    **Returns:**
    - a concatenated list of all Array elements as a String.


---

### join(String)
- join(separator: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Converts all array elements to Strings and concatenates them.

    **Parameters:**
    - separator - an optional character or string used to separate one element  of the Array from the next element in the return String.

    **Returns:**
    - a concatenated list of all Array elements as a String where the
      specified delimiter is used to separate elements.



---

### keys()
- keys(): [ES6Iterator](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.ES6Iterator.md)
  - : Returns an iterator containing all indexes of this array.

    **API Version:**
**note:** Available from version 21.2.

---

### lastIndexOf(Object)
- lastIndexOf(elementToLocate: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the last index at which a given element can be found in the
      array, or -1 if it is not present. The array is searched backwards.


    **Parameters:**
    - elementToLocate - the element to locate in the Array.

    **Returns:**
    - the index of the element or -1 if it is no preset.


---

### lastIndexOf(Object, Number)
- lastIndexOf(elementToLocate: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md), fromIndex: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the last index at which a given element can be found in the
      array starting at fromIndex, or -1 if it is not present.
      The array is searched backwards.


    **Parameters:**
    - elementToLocate - the element to locate in the Array.
    - fromIndex - the index from which to start looking for the element.  The array is searched backwards.

    **Returns:**
    - the index of the element or -1 if it is no present.


---

### map(Function)
- map(callback: [Function](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Function.md)): [Array](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Array.md)
  - : Creates a new Array with the results of calling the specified function
      on every element in this Array. The callback function is invoked only
      for indexes of the Array which have assigned values; it is not invoked
      for indexes which have been deleted or which have never been assigned
      values.


    **Parameters:**
    - callback - the function to call, which is invoked with three  arguments: the value of the element, the index of the element, and the  Array object being traversed.

    **Returns:**
    - a new Array with the results of calling the specified function
      on every element in this Array.



---

### map(Function, Object)
- map(callback: [Function](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Function.md), thisObject: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): [Array](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Array.md)
  - : Creates a new Array with the results of calling the specified function
      on every element in the specified Array. The callback function is invoked only
      for indexes of the Array which have assigned values; it is not invoked
      for indexes which have been deleted or which have never been assigned
      values.


    **Parameters:**
    - callback - the function to call, which is invoked with three  arguments: the value of the element, the index of the element, and the  Array object being traversed.
    - thisObject - the Object to use as 'this' when executing callback.

    **Returns:**
    - a new Array with the results of calling the specified function
      on every element in this Array.



---

### of(Object...)
- static of(values: [Object...](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): [Array](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Array.md)
  - : Creates a new array from a variable list of elements.

    **Parameters:**
    - values - The array values.

    **Returns:**
    - The newly created array.

    **API Version:**
**note:** Available from version 21.2.

---

### pop()
- pop(): [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - : Removes and returns the last element of the Array.

    **Returns:**
    - the last element of the Array.


---

### push(Object...)
- push(values: [Object...](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Appends elements to the Array.

    **Parameters:**
    - values - one or more values that will be appended to the Array.

    **Returns:**
    - the new length of the Array.


---

### reverse()
- reverse(): void
  - : Reverses the order of the elements in the Array.


---

### shift()
- shift(): [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - : Shifts elements down in the Array and returns the
      former first element.


    **Returns:**
    - the former first element.


---

### slice(Number, Number)
- slice(start: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), end: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [Array](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Array.md)
  - : Returns a new Array containing a portion of the
      Array using the specified start and end positions.


    **Parameters:**
    - start - the location in the Array to start the slice  operation.
    - end - the location in the Array to stop the slice  operation.

    **Returns:**
    - a new Array containing the members bound by
      start and end.



---

### some(Function)
- some(callback: [Function](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Function.md)): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Returns true if any of the elements in the Array pass the test
      defined in the callback function, false otherwise.


    **Parameters:**
    - callback - the function to call, which is invoked with three  arguments: the value of the element, the index of the element, and the  Array object being traversed.

    **Returns:**
    - true if any of the elements in the Array pass the test
      defined in the callback function, false otherwise.



---

### some(Function, Object)
- some(callback: [Function](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Function.md), thisObject: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Returns true if any of the elements in the specified Array pass the test
      defined in the callback function, false otherwise.


    **Parameters:**
    - callback - the function to call, which is invoked with three  arguments: the value of the element, the index of the element, and the  Array object being traversed.
    - thisObject - the Object to use as 'this' when executing callback.

    **Returns:**
    - true if any of the elements in the Array pass the test
      defined in the callback function, false otherwise.



---

### sort()
- sort(): [Array](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Array.md)
  - : Sorts the elements of the Array in alphabetical order based on character encoding.
      
      
      This sort is guaranteed to be _stable_: equal elements will not be reordered as a result of the sort.


    **Returns:**
    - a reference to the Array.


---

### sort(Function)
- sort(function: [Function](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Function.md)): [Array](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Array.md)
  - : Sorts the elements of the Array in alphabetical
      order based on character encoding.
      
      
      
      This sort is guaranteed to be _stable_: equal elements will not be reordered as a result of the sort.


    **Parameters:**
    - function - a Function used to specify the sorting  order.

    **Returns:**
    - a reference to the Array.

    **See Also:**
    - [Function](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Function.md)


---

### splice(Number, Number, Object...)
- splice(start: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), deleteCount: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), values: [Object...](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): [Array](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Array.md)
  - : Deletes the specified number of elements from the Array at the specified position,
      and then inserts values into the Array at that location.


    **Parameters:**
    - start - the start location.
    - deleteCount - the number of items to delete.
    - values - zero or more values to be inserted into the Array.


---

### toLocaleString()
- toLocaleString(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Converts the Array to a localized String.

    **Returns:**
    - a localized String representing the Array.


---

### toString()
- toString(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Converts the Array to a String.

    **Returns:**
    - a String representation of the Array.


---

### unshift(Object...)
- unshift(values: [Object...](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Inserts elements at the beginning of the Array.

    **Parameters:**
    - values - one or more vales that will be inserted  into the beginning of the Array.

    **Returns:**
    - the new length of the Array.


---

### values()
- values(): [ES6Iterator](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.ES6Iterator.md)
  - : Returns an iterator containing all values of this array.

    **API Version:**
**note:** Available from version 21.2.

---


