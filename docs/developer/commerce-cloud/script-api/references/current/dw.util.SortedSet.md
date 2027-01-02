---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1c394065f30178474df0fab91e55bb4388e263a726cd85bc6839fcad23ecb6f2
title: Class SortedSet
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.util.SortedSet.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.SortedSet.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7296c99b78bf576dfedd9b5b647ebf8a94da115719d659ccb5d82a4d0990bf67
products:
  - B2C Commerce
---

# Class SortedSet

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.util.Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)
    - [dw.util.Set](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Set.md)
      - [dw.util.SortedSet](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.SortedSet.md)

A set that further guarantees that its iterator
will traverse the set in ascending element order,
sorted according to the natural ordering of its
elements (only supported for Number, String,
Date, Money and Quantity), or by a comparator
provided at sorted set creation time.



## Constructor Summary

| Constructor | Description |
| --- | --- |
| [SortedSet](#sortedset)() | Constructor to create a new SortedSet. |
| [SortedSet](#sortedsetobject)([Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)) | Constructor to create a new SortedSet. |
| [SortedSet](#sortedsetcollection)([Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)) | Constructor for a new SortedSet. |

## Method Summary

| Method | Description |
| --- | --- |
| [clone](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.SortedSet.md#clone)() | Returns a shallow copy of this set. |
| [first](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.SortedSet.md#first)() | Returns the first (lowest) element currently in this sorted set. |
| [headSet](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.SortedSet.md#headsetobject)([Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)) | Returns a view of the portion of this sorted set whose elements  are strictly less than toElement. |
| [last](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.SortedSet.md#last)() | Returns the last (highest) element currently in this sorted set. |
| [subSet](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.SortedSet.md#subsetobject-object)([Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md), [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)) | Returns a view of the portion of this sorted set whose elements  range from fromElement, inclusive, to toElement, exclusive. |
| [tailSet](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.SortedSet.md#tailsetobject)([Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)) | Returns a view of the portion of this sorted set whose elements  are greater than or equal to fromElement. |

### Methods inherited from class Collection

[add](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md#addobject), [add1](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md#add1object), [addAll](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md#addallcollection), [clear](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md#clear), [contains](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md#containsobject), [containsAll](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md#containsallcollection), [getLength](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md#getlength), [isEmpty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md#isempty), [iterator](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md#iterator), [remove](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md#removeobject), [removeAll](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md#removeallcollection), [retainAll](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md#retainallcollection), [size](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md#size), [toArray](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md#toarray), [toArray](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md#toarraynumber-number)
### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Constructor Details

### SortedSet()
- SortedSet()
  - : Constructor to create a new SortedSet.


---

### SortedSet(Object)
- SortedSet(comparator: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md))
  - : Constructor to create a new SortedSet.
      
      The constructor takes a compare function as additional parameter. This comparator
      determines identity and the order of the elements for this set.
      The order of the elements is determined with a comparator (see [PropertyComparator](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.PropertyComparator.md))
      or with the help of the given function. The function must take two parameters
      and return a value <=-1 if the first parameter is smaller than the second,
      a value if >=1 if the first one is greater than the second parameter
      and a value in between like 0 if both are equal.


    **Parameters:**
    - comparator - an instance of a PropertyComparator or a comparison function


---

### SortedSet(Collection)
- SortedSet(collection: [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md))
  - : Constructor for a new SortedSet. The constructor
      initializes the SortedSet with the elements of the
      given collection.


    **Parameters:**
    - collection - the collection of objects that are  inserted into the set.


---

## Method Details

### clone()
- clone(): [SortedSet](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.SortedSet.md)
  - : Returns a shallow copy of this set.

    **Returns:**
    - a shallow copy of this set.


---

### first()
- first(): [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - : Returns the first (lowest) element currently in this sorted set.

    **Returns:**
    - the first (lowest) element currently in this sorted set.


---

### headSet(Object)
- headSet(key: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): [SortedSet](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.SortedSet.md)
  - : Returns a view of the portion of this sorted set whose elements
      are strictly less than toElement. The returned sorted set is
      backed by this sorted set, so changes in the returned sorted
      set are reflected in this sorted set, and vice-versa. The returned
      sorted set supports all optional set operations.


    **Parameters:**
    - key - high endpoint (exclusive) of the headSet.

    **Returns:**
    - a view of the specified initial range of this sorted set.


---

### last()
- last(): [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - : Returns the last (highest) element currently in this sorted set.

    **Returns:**
    - the last (highest) element currently in this sorted set.


---

### subSet(Object, Object)
- subSet(from: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md), to: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): [SortedSet](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.SortedSet.md)
  - : Returns a view of the portion of this sorted set whose elements
      range from fromElement, inclusive, to toElement, exclusive. (If
      fromElement and toElement are equal, the returned sorted set is empty.)
      The returned sorted set is backed by this sorted set, so changes in
      the returned sorted set are reflected in this sorted set, and vice-versa.
      The returned sorted set supports all optional set operations that this
      sorted set supports.


    **Parameters:**
    - from - low endpoint (inclusive) of the subSet.
    - to - high endpoint (exclusive) of the subSet.

    **Returns:**
    - a view of the specified range within this sorted set.


---

### tailSet(Object)
- tailSet(key: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): [SortedSet](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.SortedSet.md)
  - : Returns a view of the portion of this sorted set whose elements
      are greater than or equal to fromElement. The returned sorted set
      is backed by this sorted set, so changes in the returned sorted
      set are reflected in this sorted set, and vice-versa. The returned
      sorted set supports all optional set operations.


    **Parameters:**
    - key - low endpoint (inclusive) of the tailSet.

    **Returns:**
    - a view of the specified final range of this sorted set.


---


