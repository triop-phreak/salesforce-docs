---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7bfa066f12da0c326db0a4273689a944de279c248b16332d2b31069738894432
title: Class ContentSearchRefinements
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.content.ContentSearchRefinements.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.ContentSearchRefinements.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ad3d217daaee86b8b03119d513f31ca5723f57ea2e24daec15433194817de32b
products:
  - B2C Commerce
---

# Class ContentSearchRefinements

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.catalog.SearchRefinements](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchRefinements.md)
    - [dw.content.ContentSearchRefinements](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.ContentSearchRefinements.md)

This class provides an interface to refinement options for the content asset
search. In a typical usage, the client application UI displays the search
refinements along with the search results and allows customers to "refine"
the results (i.e. limit the results that are shown) by specifying additional
criteria, or "relax" (i.e. broaden) the results after previously refining.
The two types of content search refinements are:


- **Refine By Folder:**Limit the content assets to those assigned to  specific child/ancestor folder of the search folder.
- **Refine By Attribute:**Limit the content assets to those with  specific values for a given attribute. Values may be grouped into "buckets"  so that a given set of values are represented as a single refinement option.


Rendering a content search refinement UI typically begins with iterating the
refinement definitions for the search result. Call
[SearchRefinements.getRefinementDefinitions()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchRefinements.md#getrefinementdefinitions) or
[SearchRefinements.getAllRefinementDefinitions()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchRefinements.md#getallrefinementdefinitions) to
retrieve the appropriate collection of refinement definitions. For each
definition, display the available refinement values by calling
[getAllRefinementValues(ContentSearchRefinementDefinition)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.ContentSearchRefinements.md#getallrefinementvaluescontentsearchrefinementdefinition). Depending
on the type of the refinement definition, the application must use slightly
different logic to display the refinement widgets. For all 2 types, methods
in [ContentSearchModel](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.ContentSearchModel.md) are used to generate URLs to render
hyperlinks in the UI. When clicked, these links trigger a call to the Search
pipelet which in turn applies the appropriate filters to the native search
result.



## Property Summary

| Property                                                                                                                                                      | Description                                                                       |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| [folderRefinementDefinition](#folderrefinementdefinition): [ContentSearchRefinementDefinition](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.ContentSearchRefinementDefinition.md) `(read-only)` | Returns the appropriate folder refinement definition based on the search  result. |
| [matchingFolders](#matchingfolders): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)`                                                                        | Returns a collection of matching folders.                                         |

## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

| Method                                                                                                                                                                                                                                      | Description                                                                                                                                                             |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [getAllRefinementValues](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.ContentSearchRefinements.md#getallrefinementvaluescontentsearchrefinementdefinition)([ContentSearchRefinementDefinition](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.ContentSearchRefinementDefinition.md))                              | Returns a sorted collection of refinement values for the given refinement  definition.                                                                                  |
| [getFolderHits](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.ContentSearchRefinements.md#getfolderhitsfolder)([Folder](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.Folder.md))                                                                                                                                 | Returns the number of search hits for the passed folder object.                                                                                                         |
| [getFolderRefinementDefinition](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.ContentSearchRefinements.md#getfolderrefinementdefinition)()                                                                                                                                     | Returns the appropriate folder refinement definition based on the search  result.                                                                                       |
| [getMatchingFolders](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.ContentSearchRefinements.md#getmatchingfolders)()                                                                                                                                                           | Returns a collection of matching folders.                                                                                                                               |
| [getNextLevelFolderRefinementValues](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.ContentSearchRefinements.md#getnextlevelfolderrefinementvaluesfolder)([Folder](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.Folder.md))                                                                                       | Returns folder refinement values based on the current search result  filtered such that only folder refinements representing children of the  given folder are present. |
| [getRefinementValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.ContentSearchRefinements.md#getrefinementvaluecontentsearchrefinementdefinition-string)([ContentSearchRefinementDefinition](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.ContentSearchRefinementDefinition.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Returns the refinement value (incl.                                                                                                                                     |
| [getRefinementValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.ContentSearchRefinements.md#getrefinementvaluestring-string)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))                                                                                    | Returns the refinement value (incl.                                                                                                                                     |
| [getRefinementValues](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.ContentSearchRefinements.md#getrefinementvaluescontentsearchrefinementdefinition)([ContentSearchRefinementDefinition](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.ContentSearchRefinementDefinition.md))                                    | Returns a collection of refinement values for the given refinement  definition.                                                                                         |

### Methods inherited from class SearchRefinements

[getAllRefinementDefinitions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchRefinements.md#getallrefinementdefinitions), [getAllRefinementValues](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchRefinements.md#getallrefinementvaluesstring), [getAllRefinementValues](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchRefinements.md#getallrefinementvaluesstring-number-number), [getRefinementDefinitions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchRefinements.md#getrefinementdefinitions), [getRefinementValues](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchRefinements.md#getrefinementvaluesstring-number-number)
### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Property Details

### folderRefinementDefinition
- folderRefinementDefinition: [ContentSearchRefinementDefinition](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.ContentSearchRefinementDefinition.md) `(read-only)`
  - : Returns the appropriate folder refinement definition based on the search
      result. The folder refinement definition returned will be the first that
      can be found traversing the folder tree upward starting at the deepest
      common folder of the search result.



---

### matchingFolders
- matchingFolders: [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)`
  - : Returns a collection of matching folders.


---

## Method Details

### getAllRefinementValues(ContentSearchRefinementDefinition)
- getAllRefinementValues(definition: [ContentSearchRefinementDefinition](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.ContentSearchRefinementDefinition.md)): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)
  - : Returns a sorted collection of refinement values for the given refinement
      definition. The returned collection includes all refinement values for
      which the hit count is greater than 0 within the search result when the
      passed refinement definitions is excluded from filtering the search hits
      but all other refinement filters are still applied. This is useful for
      rendering broadening options for the refinement definitions that the
      search is already refined by. It is important to note that this method
      does NOT return refinement values independent of the search result.


    **Parameters:**
    - definition - The refinement definition to return refinement values             for.

    **Returns:**
    - The collection of ContentSearchRefinementValue instances sorted
              according to the settings of the definition.



---

### getFolderHits(Folder)
- getFolderHits(folder: [Folder](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.Folder.md)): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the number of search hits for the passed folder object.

    **Parameters:**
    - folder - Folder object.

    **Returns:**
    - Number of search hits.


---

### getFolderRefinementDefinition()
- getFolderRefinementDefinition(): [ContentSearchRefinementDefinition](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.ContentSearchRefinementDefinition.md)
  - : Returns the appropriate folder refinement definition based on the search
      result. The folder refinement definition returned will be the first that
      can be found traversing the folder tree upward starting at the deepest
      common folder of the search result.


    **Returns:**
    - The folder refinement definition or `null` if none can
              be found.



---

### getMatchingFolders()
- getMatchingFolders(): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)
  - : Returns a collection of matching folders.

    **Returns:**
    - Collection of matching folders.


---

### getNextLevelFolderRefinementValues(Folder)
- getNextLevelFolderRefinementValues(folder: [Folder](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.Folder.md)): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)
  - : Returns folder refinement values based on the current search result
      filtered such that only folder refinements representing children of the
      given folder are present. If no folder is given, the method uses the
      library's root folder. The refinement value content counts represent all
      hits contained in the library tree starting at the corresponding child
      folder.


    **Parameters:**
    - folder - The folder to return child folder refinement values for.

    **Returns:**
    - The refinement values for all child folders of the given folder.


---

### getRefinementValue(ContentSearchRefinementDefinition, String)
- getRefinementValue(definition: [ContentSearchRefinementDefinition](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.ContentSearchRefinementDefinition.md), value: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [ContentSearchRefinementValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.ContentSearchRefinementValue.md)
  - : Returns the refinement value (incl. content hit count) for the given
      refinement definition and the given (selected) value.


    **Parameters:**
    - definition - The definition to return the refinement for.
    - value - The value to return the refinement value for.

    **Returns:**
    - The refinement value.


---

### getRefinementValue(String, String)
- getRefinementValue(name: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), value: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [ContentSearchRefinementValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.ContentSearchRefinementValue.md)
  - : Returns the refinement value (incl. content hit count) for the given
      attribute refinement and the given (selected) value.


    **Parameters:**
    - name - The name of the refinement attribute.
    - value - The value to return the refinement value for.

    **Returns:**
    - The refinement value.


---

### getRefinementValues(ContentSearchRefinementDefinition)
- getRefinementValues(definition: [ContentSearchRefinementDefinition](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.ContentSearchRefinementDefinition.md)): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)
  - : Returns a collection of refinement values for the given refinement
      definition. The returned refinement values only include those that are
      part of the actual search result (i.e. hit count will always be &gt; 0).


    **Parameters:**
    - definition - The refinement definition to return refinement values for.

    **Returns:**
    - The collection of refinement values sorted according to the
              settings of the definition.



---


