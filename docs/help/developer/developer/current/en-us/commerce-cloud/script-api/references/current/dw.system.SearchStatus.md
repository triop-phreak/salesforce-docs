---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5cc78ad885fcf89cf45c5a749455eb4d6ed55becc94efe205bb58c3f4e090a46
title: Class SearchStatus
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.system.SearchStatus.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.SearchStatus.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b1819bd21db0e3262aba290d3661a25ada262d1b245701bc13745d0198e8af0f
products:
  - B2C Commerce
---

# Class SearchStatus

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.system.SearchStatus](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.SearchStatus.md)

A SearchStatus is used for communicating a Search API status back to a client. A status consists of status code and
description. More information about search API call can be fetched by using SearchStatus class method getStatusCode
and getDescription, which can be used by clients to perform different operations.



## Constant Summary

| Constant | Description |
| --- | --- |
| [EMPTY_QUERY](#empty_query): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 6 | EMPTY\_QUERY search result status code 6, this indicates that search has been made with empty query. |
| [ERROR](#error): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 9 | ERROR search result status code 9, this indicates that internal server error has been occurred. |
| [LIMITED](#limited): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 2 | LIMITED search result status code 2, this indicates that limitations on search result have been applied and  full search result is not returned. |
| [NOT_EXECUTED](#not_executed): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 0 | NOT\_EXECUTED search result status code 0, this indicates that search API call has not been made on SearchModel. |
| [NO_CATALOG](#no_catalog): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 4 | NO\_CATALOG search result status code 4, this indicates that there is no catalog associated for search query. |
| [NO_CATEGORY](#no_category): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 5 | NO\_CATEGORY search result status code 5, this indicates that there is no category associated for search query. |
| [NO_INDEX](#no_index): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 8 | NO\_INDEX search result status code 8, this indicates that there is no active search index available. |
| [OFFLINE_CATEGORY](#offline_category): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 7 | OFFLINE\_CATEGORY search result status code 7, this indicates that the category associated with search query  is offline. |
| [ROOT_SEARCH](#root_search): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 3 | ROOT\_SEARCH search result status code 3, this indicates that search result is returned for ROOT search. |
| [SUCCESSFUL](#successful): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 1 | SUCCESSFUL search result status code 1, this indicates that search API call is executed without any issue. |

## Property Summary

| Property | Description |
| --- | --- |
| [description](#description): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns status code description of search result, it provides more details about search API call status. |
| [statusCode](#statuscode): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)` | Returns status code of search result, by default it will return 0 which means that search has not been executed  on SearchModel. |

## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

| Method | Description |
| --- | --- |
| [getDescription](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.SearchStatus.md#getdescription)() | Returns status code description of search result, it provides more details about search API call status. |
| [getStatusCode](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.SearchStatus.md#getstatuscode)() | Returns status code of search result, by default it will return 0 which means that search has not been executed  on SearchModel. |
| [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.SearchStatus.md#tostring)() | Returns string values of status code and description. |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Constant Details

### EMPTY_QUERY

- EMPTY_QUERY: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 6
  - : EMPTY\_QUERY search result status code 6, this indicates that search has been made with empty query.


---

### ERROR

- ERROR: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 9
  - : ERROR search result status code 9, this indicates that internal server error has been occurred.


---

### LIMITED

- LIMITED: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 2
  - : LIMITED search result status code 2, this indicates that limitations on search result have been applied and
      full search result is not returned.



---

### NOT_EXECUTED

- NOT_EXECUTED: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 0
  - : NOT\_EXECUTED search result status code 0, this indicates that search API call has not been made on SearchModel.


---

### NO_CATALOG

- NO_CATALOG: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 4
  - : NO\_CATALOG search result status code 4, this indicates that there is no catalog associated for search query.


---

### NO_CATEGORY

- NO_CATEGORY: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 5
  - : NO\_CATEGORY search result status code 5, this indicates that there is no category associated for search query.


---

### NO_INDEX

- NO_INDEX: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 8
  - : NO\_INDEX search result status code 8, this indicates that there is no active search index available.


---

### OFFLINE_CATEGORY

- OFFLINE_CATEGORY: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 7
  - : OFFLINE\_CATEGORY search result status code 7, this indicates that the category associated with search query
      is offline.



---

### ROOT_SEARCH

- ROOT_SEARCH: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 3
  - : ROOT\_SEARCH search result status code 3, this indicates that search result is returned for ROOT search.


---

### SUCCESSFUL

- SUCCESSFUL: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 1
  - : SUCCESSFUL search result status code 1, this indicates that search API call is executed without any issue.


---

## Property Details

### description
- description: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns status code description of search result, it provides more details about search API call status.


---

### statusCode
- statusCode: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)`
  - : Returns status code of search result, by default it will return 0 which means that search has not been executed
      on SearchModel.



---

## Method Details

### getDescription()
- getDescription(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns status code description of search result, it provides more details about search API call status.

    **Returns:**
    - search status description


---

### getStatusCode()
- getStatusCode(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns status code of search result, by default it will return 0 which means that search has not been executed
      on SearchModel.


    **Returns:**
    - search status code


---

### toString()
- toString(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns string values of status code and description.

    **Returns:**
    - search status string


---


