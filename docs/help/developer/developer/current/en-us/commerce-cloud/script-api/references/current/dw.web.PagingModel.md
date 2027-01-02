---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 13dfe9441cdf4fb1f415dc8310129dc7018fa17103cb9de20dae73341540e31e
title: Class PagingModel
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.web.PagingModel.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.PagingModel.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 75b03f88d1c9faf381210445064b552c7b8df2b2ba7824826365faa563277022
products:
  - B2C Commerce
---

# Class PagingModel

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.web.PagingModel](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.PagingModel.md)

A page model is a helper class to apply a pages to a collection of
elements or an iterator of elements and supports creating URLs for
continued paging through the elements.

The page model is intended to be initialized with the collection or
iterator, than the paging position is applyed and than the elements are
extracted with getPageElements().

In case the page model is initialized with a collection the page model
can be reused multiple times.



## Constant Summary

| Constant | Description |
| --- | --- |
| [DEFAULT_PAGE_SIZE](#default_page_size): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 10 | The default page size. |
| [MAX_PAGE_SIZE](#max_page_size): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 2000 | The maximum supported page size. |
| [PAGING_SIZE_PARAMETER](#paging_size_parameter): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "sz" | The URL Parameter used for the page size. |
| [PAGING_START_PARAMETER](#paging_start_parameter): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "start" | The URL parameter used for the start position. |

## Property Summary

| Property | Description |
| --- | --- |
| [count](#count): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)` | Returns the count of the number of items in the model. |
| [currentPage](#currentpage): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)` | Returns the index number of the current page. |
| [empty](#empty): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)` | Identifies if the model is empty. |
| [end](#end): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)` | Returns the index of the last element on the current page. |
| [maxPage](#maxpage): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)` | Returns the maximum possible page number. |
| [pageCount](#pagecount): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)` | Returns the total page count. |
| [pageElements](#pageelements): [Iterator](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Iterator.md) `(read-only)` | Returns an iterator that can be used to iterate through the elements of  the current page. |
| [pageSize](#pagesize): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) | Returns the size of the page. |
| [start](#start): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) | Returns the current start position from which iteration will start. |

## Constructor Summary

| Constructor | Description |
| --- | --- |
| [PagingModel](#pagingmodeliterator-number)([Iterator](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Iterator.md), [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Constructs the PagingModel using the specified iterator and count value. |
| [PagingModel](#pagingmodelcollection)([Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)) | Constructs the PagingModel using the specified collection. |

## Method Summary

| Method | Description |
| --- | --- |
| static [appendPageSize](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.PagingModel.md#appendpagesizeurl-number)([URL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URL.md), [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Returns an URL containing the page size parameter appended to the  specified url. |
| [appendPaging](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.PagingModel.md#appendpagingurl)([URL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URL.md)) | Returns an URL by appending the current page start position and the  current page size to the URL. |
| [appendPaging](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.PagingModel.md#appendpagingurl-number)([URL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URL.md), [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Returns an URL by appending the paging parameters for a desired  page start position and the current page size to the specified url. |
| [getCount](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.PagingModel.md#getcount)() | Returns the count of the number of items in the model. |
| [getCurrentPage](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.PagingModel.md#getcurrentpage)() | Returns the index number of the current page. |
| [getEnd](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.PagingModel.md#getend)() | Returns the index of the last element on the current page. |
| [getMaxPage](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.PagingModel.md#getmaxpage)() | Returns the maximum possible page number. |
| [getPageCount](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.PagingModel.md#getpagecount)() | Returns the total page count. |
| [getPageElements](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.PagingModel.md#getpageelements)() | Returns an iterator that can be used to iterate through the elements of  the current page. |
| [getPageSize](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.PagingModel.md#getpagesize)() | Returns the size of the page. |
| [getStart](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.PagingModel.md#getstart)() | Returns the current start position from which iteration will start. |
| [isEmpty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.PagingModel.md#isempty)() | Identifies if the model is empty. |
| [setPageSize](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.PagingModel.md#setpagesizenumber)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Sets the size of the page. |
| [setStart](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.PagingModel.md#setstartnumber)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Sets the current start position from which iteration will start. |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Constant Details

### DEFAULT_PAGE_SIZE

- DEFAULT_PAGE_SIZE: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 10
  - : The default page size.


---

### MAX_PAGE_SIZE

- MAX_PAGE_SIZE: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 2000
  - : The maximum supported page size.


---

### PAGING_SIZE_PARAMETER

- PAGING_SIZE_PARAMETER: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "sz"
  - : The URL Parameter used for the page size.


---

### PAGING_START_PARAMETER

- PAGING_START_PARAMETER: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "start"
  - : The URL parameter used for the start position.


---

## Property Details

### count
- count: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)`
  - : Returns the count of the number of items in the model.


---

### currentPage
- currentPage: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)`
  - : Returns the index number of the current page. The page
      counting starts with 0. The method also works with a miss-aligned
      start. In that case the start is always treated as the start of
      a page.



---

### empty
- empty: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : Identifies if the model is empty.


---

### end
- end: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)`
  - : Returns the index of the last element on the current page.


---

### maxPage
- maxPage: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)`
  - : Returns the maximum possible page number. Counting for pages starts
      with 0.  The method also works with a miss-aligned start. In that case
      the returned number might be higher than ((count-1) / pageSize).



---

### pageCount
- pageCount: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)`
  - : Returns the total page count. The method also works
      with a miss-aligned start. In that case the returned number might
      be higher than (count / pageSize).



---

### pageElements
- pageElements: [Iterator](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Iterator.md) `(read-only)`
  - : Returns an iterator that can be used to iterate through the elements of
      the current page.
      
      In case of a collection as the page models source, the method can be
      called multiple times. Each time a fresh iterator is returned.
      
      In case of an iterator as the page models source, the method must be
      called only once. The method will always return the same iterator,
      which means the method amy return an exhausted iterator.



---

### pageSize
- pageSize: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the size of the page.


---

### start
- start: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the current start position from which iteration will start.


---

## Constructor Details

### PagingModel(Iterator, Number)
- PagingModel(elements: [Iterator](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Iterator.md), count: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md))
  - : Constructs the PagingModel using the specified iterator and count value.
      Count must not be negative.
      
      Note: A valid count must be provided. The PageModel class can not be used
      if the number of elements is unknown. Without knowning the number of
      elements it still would be possible to return the elements of a particular
      page, but it would be not possible to calculate data like the total number
      of pages or to construct an URL to jump to a particular page.


    **Parameters:**
    - elements - the iterator containing the model elements.
    - count - the count of elements.


---

### PagingModel(Collection)
- PagingModel(elements: [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md))
  - : Constructs the PagingModel using the specified collection.

    **Parameters:**
    - elements - the collection containing the model elements.


---

## Method Details

### appendPageSize(URL, Number)
- static appendPageSize(url: [URL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URL.md), pageSize: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [URL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URL.md)
  - : Returns an URL containing the page size parameter appended to the
      specified url. The name of the page size parameter is 'sz' (see
      PAGE\_SIZE\_PARAMETER). The start position parameter is not appended to the
      returned URL.


    **Parameters:**
    - url - the URL to append the page size parameter to.
    - pageSize - the page size

    **Returns:**
    - an URL that contains the page size parameter.


---

### appendPaging(URL)
- appendPaging(url: [URL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URL.md)): [URL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URL.md)
  - : Returns an URL by appending the current page start position and the
      current page size to the URL.


    **Parameters:**
    - url - the URL to append the current paging position to.

    **Returns:**
    - an URL containing the current paging position.


---

### appendPaging(URL, Number)
- appendPaging(url: [URL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URL.md), position: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [URL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URL.md)
  - : Returns an URL by appending the paging parameters for a desired
      page start position and the current page size to the specified url. The name of
      the page start position parameter is 'start' (see PAGING\_START\_PARAMETER)
      and the page size parameter is 'sz' (see PAGE\_SIZE\_PARAMETER).


    **Parameters:**
    - url - the URL to append the paging parameter to.
    - position - the start position.

    **Returns:**
    - an URL that contains the paging parameters.


---

### getCount()
- getCount(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the count of the number of items in the model.

    **Returns:**
    - the count of the number of items in the model.


---

### getCurrentPage()
- getCurrentPage(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the index number of the current page. The page
      counting starts with 0. The method also works with a miss-aligned
      start. In that case the start is always treated as the start of
      a page.


    **Returns:**
    - the index number of the current page.


---

### getEnd()
- getEnd(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the index of the last element on the current page.

    **Returns:**
    - the index of the last element on the current page.


---

### getMaxPage()
- getMaxPage(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the maximum possible page number. Counting for pages starts
      with 0.  The method also works with a miss-aligned start. In that case
      the returned number might be higher than ((count-1) / pageSize).


    **Returns:**
    - the maximum possible page number.


---

### getPageCount()
- getPageCount(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the total page count. The method also works
      with a miss-aligned start. In that case the returned number might
      be higher than (count / pageSize).


    **Returns:**
    - the total page count.


---

### getPageElements()
- getPageElements(): [Iterator](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Iterator.md)
  - : Returns an iterator that can be used to iterate through the elements of
      the current page.
      
      In case of a collection as the page models source, the method can be
      called multiple times. Each time a fresh iterator is returned.
      
      In case of an iterator as the page models source, the method must be
      called only once. The method will always return the same iterator,
      which means the method amy return an exhausted iterator.


    **Returns:**
    - an iterator that you use to iterate through
      the elements of the current page.



---

### getPageSize()
- getPageSize(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the size of the page.

    **Returns:**
    - the size of the page.


---

### getStart()
- getStart(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the current start position from which iteration will start.

    **Returns:**
    - the current start position from which iteration will start.


---

### isEmpty()
- isEmpty(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Identifies if the model is empty.

    **Returns:**
    - true if the model is empty, false otherwise.


---

### setPageSize(Number)
- setPageSize(pageSize: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): void
  - : Sets the size of the page. The page size must be greater or
      equal to 1.


    **Parameters:**
    - pageSize - the size of the page.


---

### setStart(Number)
- setStart(start: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): void
  - : Sets the current start position from which iteration will start.

    **Parameters:**
    - start - the current start position from which iteration will start.


---


