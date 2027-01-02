---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 816d44cbce99c9266f913745755a564b485a5a5a4842cdbd290ed64755437441
title: Class ContentMgr
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.content.ContentMgr.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.ContentMgr.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 685293f828634df8576552b6427ea426146638014f69ce147e402ed87aabef38
products:
  - B2C Commerce
---

# Class ContentMgr

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.content.ContentMgr](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.ContentMgr.md)

Provides helper methods for getting content assets, library folders and the
content library of the current site.



## Constant Summary

| Constant | Description |
| --- | --- |
| [PRIVATE_LIBRARY](#private_library): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "PrivateLibrary" | The input string to identify that the library is a private site library when invoking [getLibrary(String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.ContentMgr.md#getlibrarystring). |

## Property Summary

| Property | Description |
| --- | --- |
| [siteLibrary](#sitelibrary): [Library](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.Library.md) `(read-only)` | Returns the content library of the current site. |

## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

| Method | Description |
| --- | --- |
| static [getContent](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.ContentMgr.md#getcontentlibrary-string)([Library](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.Library.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Returns the content with the corresponding identifier within the specified library. |
| static [getContent](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.ContentMgr.md#getcontentstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Returns the content with the corresponding identifier within the current  site's site library. |
| static [getFolder](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.ContentMgr.md#getfolderlibrary-string)([Library](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.Library.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Returns the folder identified by the specified id within the specified library. |
| static [getFolder](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.ContentMgr.md#getfolderstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Returns the folder identified by the specified id within the current  site's site library. |
| static [getLibrary](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.ContentMgr.md#getlibrarystring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Returns the content library specified by the given id. |
| static [getSiteLibrary](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.ContentMgr.md#getsitelibrary)() | Returns the content library of the current site. |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Constant Details

### PRIVATE_LIBRARY

- PRIVATE_LIBRARY: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "PrivateLibrary"
  - : The input string to identify that the library is a private site library when invoking [getLibrary(String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.ContentMgr.md#getlibrarystring).


---

## Property Details

### siteLibrary
- siteLibrary: [Library](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.Library.md) `(read-only)`
  - : Returns the content library of the current site.


---

## Method Details

### getContent(Library, String)
- static getContent(library: [Library](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.Library.md), id: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [Content](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.Content.md)
  - : Returns the content with the corresponding identifier within the specified library.

    **Parameters:**
    - library - the content library to look for the content in
    - id - the ID of the content asset to find.

    **Returns:**
    - the content if found, or null if not found.


---

### getContent(String)
- static getContent(id: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [Content](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.Content.md)
  - : Returns the content with the corresponding identifier within the current
      site's site library.


    **Parameters:**
    - id - the ID of the content asset to find.

    **Returns:**
    - the content if found, or null if not found.


---

### getFolder(Library, String)
- static getFolder(library: [Library](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.Library.md), id: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [Folder](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.Folder.md)
  - : Returns the folder identified by the specified id within the specified library.

    **Parameters:**
    - library - the content library to look for the folder in
    - id - the ID of the folder to find.

    **Returns:**
    - the folder, or null if not found.


---

### getFolder(String)
- static getFolder(id: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [Folder](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.Folder.md)
  - : Returns the folder identified by the specified id within the current
      site's site library.


    **Parameters:**
    - id - the ID of the folder to find.

    **Returns:**
    - the folder, or null if not found.


---

### getLibrary(String)
- static getLibrary(libraryId: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [Library](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.Library.md)
  - : Returns the content library specified by the given id. If [PRIVATE_LIBRARY](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.ContentMgr.md#private_library) is used, then the current
      site's private library will be returned.


    **Parameters:**
    - libraryId - the id of the library to return.

    **Returns:**
    - the library for the passed id. Returns null if there is no content library with that id.


---

### getSiteLibrary()
- static getSiteLibrary(): [Library](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.Library.md)
  - : Returns the content library of the current site.

    **Returns:**
    - the content library of the current site, or null if there is not
              content library assigned to the current site.



---


