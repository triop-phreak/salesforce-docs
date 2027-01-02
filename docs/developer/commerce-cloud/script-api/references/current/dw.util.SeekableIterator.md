---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2d71986b356caec1d00b00b28ef241d364695e8d636fd523be355f7fec93ce21
title: Class SeekableIterator
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.util.SeekableIterator.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.SeekableIterator.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eaebb962dbf131dc91698272d5e06e9d0b088bc6f835a7c2ef88812ba50f7fc4
products:
  - B2C Commerce
---

# Class SeekableIterator

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.util.Iterator](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Iterator.md)
    - [dw.util.SeekableIterator](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.SeekableIterator.md)

A special Iterator, which is returned by the system to iterate through large
sets of data. The iterator supports seeking forward to a random position.
This is a typical action when paging forward in a result set. The Iterator is
primarily returned from search operations.


Starting with API version 10.6, these iterators can only
be iterated once to avoid possible memory problems for really large
result sets. Putting them into the pipeline dictionary and trying to loop them
multiple times is no longer possible because this would require buffering the
iterated elements internally.


Prior to 10.6, and for all customers still running API version 10.4
(compatibility mode), SeekableIterator instances stored in the pipeline
dictionary could be iterated multiple times (for example, by several loop
nodes).



## Property Summary

| Property | Description |
| --- | --- |
| [count](#count): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)` | Returns the total element count for this iterator. |

## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

| Method | Description |
| --- | --- |
| [asList](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.SeekableIterator.md#aslistnumber-number)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Returns a list representing a subsequence within the iterator. |
| [close](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.SeekableIterator.md#close)() | Closes all system resources associated with this iterator. |
| [first](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.SeekableIterator.md#first)() | Returns the first element of this iterator and closes it. |
| [forward](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.SeekableIterator.md#forwardnumber)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Seeks forward by the given number of elements. |
| [forward](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.SeekableIterator.md#forwardnumber-number)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Seeks forward by the given number of elements and limits the  iteration to the given number of elements. |
| [getCount](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.SeekableIterator.md#getcount)() | Returns the total element count for this iterator. |
| [hasNext](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.SeekableIterator.md#hasnext)() | Indicates if there are more elements. |
| [next](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.SeekableIterator.md#next)() | Returns the next element from the Iterator. |

### Methods inherited from class Iterator

[asList](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Iterator.md#aslist), [asList](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Iterator.md#aslistnumber-number), [hasNext](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Iterator.md#hasnext), [next](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Iterator.md#next)
### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Property Details

### count
- count: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)`
  - : Returns the total element count for this iterator. The
      method returns -1, if the total count is not known.



---

## Method Details

### asList(Number, Number)
- asList(start: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), size: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [List](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.List.md)
  - : Returns a list representing a subsequence within the iterator. The underlying
      system resources of the iterator will be closed at the end. The start
      position must be 0 or a positive number.


    **Parameters:**
    - start - the position from which to start the subsequence.
    - size - the number of items to collect.

    **Returns:**
    - the list containing the subsequence.


---

### close()
- close(): void
  - : Closes all system resources associated with this iterator.
      
      
      Calling this method is strongly recommended if not all elements of this iterator are
      retrieved. This will allow the system to release system resources immediately.
      The `SeekableIterator` is closed automatically if all elements are retrieved.
      Then calling method `close()` is optional.



---

### first()
- first(): [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - : Returns the first element of this iterator and closes it.
      
      
      If the iterator does not contain another element `null` is returned.
      If any of the methods next(), forward(int) or forward(int,int) have been called before
      `null` is returned.
      This method is useful if only the first element of an iterator is needed.
      
      
      A possible example for the use of first() is:
      
      `OrderMgr.queryOrders("queryString", "sortString", args).first()`


    **Returns:**
    - the first element of an iterator and closes the iterator
      or returns `null` if the iterator doesn't have another element
      or the methods next(), forward(int) or forward(int,int) have already been called.



---

### forward(Number)
- forward(n: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): void
  - : Seeks forward by the given number of elements. The number of
      seek steps must be 0 or a positive number.


    **Parameters:**
    - n - the number of elements to seek forward.


---

### forward(Number, Number)
- forward(n: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), size: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): void
  - : Seeks forward by the given number of elements and limits the
      iteration to the given number of elements. The method is typically
      used to position and trim an iterator for paging. The getCount()
      method will still return the total count of the underlying data
      collection.


    **Parameters:**
    - n - the number of elements to seek forward.
    - size - the maximum number of elements return from the iterator


---

### getCount()
- getCount(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the total element count for this iterator. The
      method returns -1, if the total count is not known.


    **Returns:**
    - the total element count for this iterator or -1.


---

### hasNext()
- hasNext(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Indicates if there are more elements.

    **Returns:**
    - true if there are more elements,
      false otherwise.



---

### next()
- next(): [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - : Returns the next element from the Iterator.

    **Returns:**
    - the next element from the Iterator.


---


