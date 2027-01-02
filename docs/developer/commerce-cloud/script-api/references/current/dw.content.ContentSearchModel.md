---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eca8d9be32257ec5ddb7957cc5af42279906a14fe2bbb1dc8f015459d8ed2951
title: Class ContentSearchModel
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.content.ContentSearchModel.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.ContentSearchModel.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6c7ab7149a530684de5b2864a6156effbe366b9a27e350bf3dd695c895b062fb
products:
  - B2C Commerce
---

# Class ContentSearchModel

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.catalog.SearchModel](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchModel.md)
    - [dw.content.ContentSearchModel](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.ContentSearchModel.md)

The class is the central interface to a content search result and a content
search refinement. It also provides utility methods to generate a search URL.



## Constant Summary

| Constant | Description |
| --- | --- |
| [CONTENTID_PARAMETER](#contentid_parameter): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "cid" | URL Parameter for the content ID |
| [FOLDERID_PARAMETER](#folderid_parameter): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "fdid" | URL Parameter for the folder ID |

## Property Summary

| Property | Description |
| --- | --- |
| [content](#content): [Iterator](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Iterator.md) `(read-only)` | Returns an Iterator containing all Content Assets that are the result of the  search. |
| [contentID](#contentid): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) | Returns the content ID against which the search results apply. |
| [deepestCommonFolder](#deepestcommonfolder): [Folder](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.Folder.md) `(read-only)` | Returns the deepest common folder of all content assets in the search result. |
| [filteredByFolder](#filteredbyfolder): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) | The method returns true, if the content search result is filtered by the folder and it is not subsequently  possible to search for content assets that belong to no folder (e.g. |
| [folder](#folder): [Folder](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.Folder.md) `(read-only)` | Returns the folder against which the search results apply. |
| [folderID](#folderid): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) | Returns the folder ID against which the search results apply. |
| [folderSearch](#foldersearch): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)` | The method returns true, if this is a pure search for a folder. |
| [pageMetaTags](#pagemetatags): [Array](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Array.md) `(read-only)` | Returns all page meta tags, defined for this instance for which content can be generated. |
| [recursiveFolderSearch](#recursivefoldersearch): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) | Get the flag that determines if the folder search will  be recursive. |
| [refinedByFolder](#refinedbyfolder): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)` | The method returns true, if the search is refined by a folder. |
| [refinedFolderSearch](#refinedfoldersearch): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)` | Identifies if this is a folder search and is refined with further  criteria, like a name refinement or an attribute refinement. |
| [refinements](#refinements): [ContentSearchRefinements](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.ContentSearchRefinements.md) `(read-only)` | Returns the set of search refinements used in this search. |

## Constructor Summary

| Constructor | Description |
| --- | --- |
| [ContentSearchModel](#contentsearchmodel)() | Constructs a new ContentSearchModel. |

## Method Summary

| Method | Description |
| --- | --- |
| [getContent](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.ContentSearchModel.md#getcontent)() | Returns an Iterator containing all Content Assets that are the result of the  search. |
| [getContentID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.ContentSearchModel.md#getcontentid)() | Returns the content ID against which the search results apply. |
| [getDeepestCommonFolder](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.ContentSearchModel.md#getdeepestcommonfolder)() | Returns the deepest common folder of all content assets in the search result. |
| [getFolder](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.ContentSearchModel.md#getfolder)() | Returns the folder against which the search results apply. |
| [getFolderID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.ContentSearchModel.md#getfolderid)() | Returns the folder ID against which the search results apply. |
| [getPageMetaTag](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.ContentSearchModel.md#getpagemetatagstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Returns the page meta tag for the specified id. |
| [getPageMetaTags](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.ContentSearchModel.md#getpagemetatags)() | Returns all page meta tags, defined for this instance for which content can be generated. |
| [getRefinements](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.ContentSearchModel.md#getrefinements)() | Returns the set of search refinements used in this search. |
| [isFilteredByFolder](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.ContentSearchModel.md#isfilteredbyfolder)() | The method returns true, if the content search result is filtered by the folder and it is not subsequently  possible to search for content assets that belong to no folder (e.g. |
| [isFolderSearch](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.ContentSearchModel.md#isfoldersearch)() | The method returns true, if this is a pure search for a folder. |
| [isRecursiveFolderSearch](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.ContentSearchModel.md#isrecursivefoldersearch)() | Get the flag that determines if the folder search will  be recursive. |
| [isRefinedByFolder](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.ContentSearchModel.md#isrefinedbyfolder)() | The method returns true, if the search is refined by a folder. |
| [isRefinedFolderSearch](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.ContentSearchModel.md#isrefinedfoldersearch)() | Identifies if this is a folder search and is refined with further  criteria, like a name refinement or an attribute refinement. |
| [search](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.ContentSearchModel.md#search)() | Execute the search. |
| [setContentID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.ContentSearchModel.md#setcontentidstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Sets the contentID used in this search. |
| [setFilteredByFolder](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.ContentSearchModel.md#setfilteredbyfolderboolean)([Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)) | Set a flag to indicate if the search is filtered by the folder. |
| [setFolderID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.ContentSearchModel.md#setfolderidstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Sets the folderID used in this search. |
| [setRecursiveFolderSearch](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.ContentSearchModel.md#setrecursivefoldersearchboolean)([Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)) | Set a flag to indicate if the search in folder should be recursive. |
| static [urlForContent](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.ContentSearchModel.md#urlforcontenturl-string)([URL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URL.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Returns an URL that you can use to execute a query for a specific  Content. |
| static [urlForContent](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.ContentSearchModel.md#urlforcontentstring-string)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Returns an URL that you can use to execute a query for a specific  Content. |
| static [urlForFolder](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.ContentSearchModel.md#urlforfolderurl-string)([URL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URL.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Returns an URL that you can use to execute a query for a specific  Folder. |
| static [urlForFolder](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.ContentSearchModel.md#urlforfolderstring-string)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Returns an URL that you can use to execute a query for a specific  Folder. |
| static [urlForRefine](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.ContentSearchModel.md#urlforrefineurl-string-string)([URL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URL.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Returns an URL that you can use to execute a query for a specific  attribute name-value pair. |
| static [urlForRefine](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.ContentSearchModel.md#urlforrefinestring-string-string)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Returns an URL that you can use to execute a query for a specific  attribute name-value pair. |
| [urlRefineFolder](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.ContentSearchModel.md#urlrefinefolderurl-string)([URL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URL.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Returns an URL that you can use to re-execute the query using the  specified URL and folder refinement. |
| [urlRefineFolder](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.ContentSearchModel.md#urlrefinefolderstring-string)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Returns an URL that you can use to re-execute the query using the  specified pipeline action and folder refinement. |
| [urlRelaxFolder](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.ContentSearchModel.md#urlrelaxfolderurl)([URL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URL.md)) | Returns an URL that you can use to re-execute the query with no folder  refinement. |
| [urlRelaxFolder](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.ContentSearchModel.md#urlrelaxfolderstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Returns an URL that you can use to re-execute the query with no folder  refinement. |

### Methods inherited from class SearchModel

[addRefinementValues](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchModel.md#addrefinementvaluesstring-string), [canRelax](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchModel.md#canrelax), [getCount](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchModel.md#getcount), [getRefinementMaxValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchModel.md#getrefinementmaxvaluestring), [getRefinementMinValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchModel.md#getrefinementminvaluestring), [getRefinementValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchModel.md#getrefinementvaluestring), [getRefinementValues](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchModel.md#getrefinementvaluesstring), [getSearchPhrase](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchModel.md#getsearchphrase), [getSearchRedirect](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchModel.md#getsearchredirectstring), [getSortingCondition](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchModel.md#getsortingconditionstring), [isEmptyQuery](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchModel.md#isemptyquery), [isRefinedByAttribute](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchModel.md#isrefinedbyattribute), [isRefinedByAttribute](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchModel.md#isrefinedbyattributestring), [isRefinedByAttributeValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchModel.md#isrefinedbyattributevaluestring-string), [isRefinedSearch](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchModel.md#isrefinedsearch), [isRefinementByValueRange](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchModel.md#isrefinementbyvaluerangestring), [isRefinementByValueRange](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchModel.md#isrefinementbyvaluerangestring-string-string), [removeRefinementValues](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchModel.md#removerefinementvaluesstring-string), [search](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchModel.md#search), [setRefinementValueRange](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchModel.md#setrefinementvaluerangestring-string-string), [setRefinementValues](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchModel.md#setrefinementvaluesstring-string), [setSearchPhrase](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchModel.md#setsearchphrasestring), [setSortingCondition](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchModel.md#setsortingconditionstring-number), [url](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchModel.md#urlurl), [url](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchModel.md#urlstring), [urlDefaultSort](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchModel.md#urldefaultsorturl), [urlDefaultSort](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchModel.md#urldefaultsortstring), [urlRefineAttribute](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchModel.md#urlrefineattributeurl-string-string), [urlRefineAttribute](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchModel.md#urlrefineattributestring-string-string), [urlRefineAttributeValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchModel.md#urlrefineattributevalueurl-string-string), [urlRefineAttributeValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchModel.md#urlrefineattributevaluestring-string-string), [urlRefineAttributeValueRange](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchModel.md#urlrefineattributevaluerangestring-string-string-string), [urlRelaxAttribute](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchModel.md#urlrelaxattributeurl-string), [urlRelaxAttribute](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchModel.md#urlrelaxattributestring-string), [urlRelaxAttributeValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchModel.md#urlrelaxattributevalueurl-string-string), [urlRelaxAttributeValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchModel.md#urlrelaxattributevaluestring-string-string), [urlSort](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchModel.md#urlsorturl-string-number), [urlSort](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchModel.md#urlsortstring-string-number)
### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Constant Details

### CONTENTID_PARAMETER

- CONTENTID_PARAMETER: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "cid"
  - : URL Parameter for the content ID


---

### FOLDERID_PARAMETER

- FOLDERID_PARAMETER: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "fdid"
  - : URL Parameter for the folder ID


---

## Property Details

### content
- content: [Iterator](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Iterator.md) `(read-only)`
  - : Returns an Iterator containing all Content Assets that are the result of the
      search.



---

### contentID
- contentID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the content ID against which the search results apply.


---

### deepestCommonFolder
- deepestCommonFolder: [Folder](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.Folder.md) `(read-only)`
  - : Returns the deepest common folder of all content assets in the search result.


---

### filteredByFolder
- filteredByFolder: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : The method returns true, if the content search result is filtered by the folder and it is not subsequently
      possible to search for content assets that belong to no folder (e.g. those for Page Designer).



---

### folder
- folder: [Folder](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.Folder.md) `(read-only)`
  - : Returns the folder against which the search results apply.


---

### folderID
- folderID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the folder ID against which the search results apply.


---

### folderSearch
- folderSearch: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : The method returns true, if this is a pure search for a folder. The
      method checks, that a folder ID is specified and no search phrase is
      specified.



---

### pageMetaTags
- pageMetaTags: [Array](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Array.md) `(read-only)`
  - : Returns all page meta tags, defined for this instance for which content can be generated.
      
      
      The meta tag content is generated based on the content listing page meta tag context and rules.
      The rules are obtained from the current folder context or inherited from the parent folder,
      up to the root folder.



---

### recursiveFolderSearch
- recursiveFolderSearch: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Get the flag that determines if the folder search will
      be recursive.



---

### refinedByFolder
- refinedByFolder: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : The method returns true, if the search is refined by a folder.
      The method checks, that a folder ID is specified.



---

### refinedFolderSearch
- refinedFolderSearch: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : Identifies if this is a folder search and is refined with further
      criteria, like a name refinement or an attribute refinement.



---

### refinements
- refinements: [ContentSearchRefinements](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.ContentSearchRefinements.md) `(read-only)`
  - : Returns the set of search refinements used in this search.


---

## Constructor Details

### ContentSearchModel()
- ContentSearchModel()
  - : Constructs a new ContentSearchModel.


---

## Method Details

### getContent()
- getContent(): [Iterator](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Iterator.md)
  - : Returns an Iterator containing all Content Assets that are the result of the
      search.


    **Returns:**
    - an Iterator containing all Content Assets that are the result of the
              search.



---

### getContentID()
- getContentID(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the content ID against which the search results apply.

    **Returns:**
    - the content ID against which the search results apply.


---

### getDeepestCommonFolder()
- getDeepestCommonFolder(): [Folder](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.Folder.md)
  - : Returns the deepest common folder of all content assets in the search result.

    **Returns:**
    - the deepest common folder of all content assets in the search result of this search model.


---

### getFolder()
- getFolder(): [Folder](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.Folder.md)
  - : Returns the folder against which the search results apply.

    **Returns:**
    - the folder against which the search results apply.


---

### getFolderID()
- getFolderID(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the folder ID against which the search results apply.

    **Returns:**
    - the folder ID against which the search results apply.


---

### getPageMetaTag(String)
- getPageMetaTag(id: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [PageMetaTag](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.PageMetaTag.md)
  - : Returns the page meta tag for the specified id.
      
      
      The meta tag content is generated based on the content listing page meta tag context and rule.
      The rule is obtained from the current folder context or inherited from the parent folder,
      up to the root folder.
      
      
      Null will be returned if the meta tag is undefined on the current instance, or if no rule can be found for the
      current context, or if the rule resolves to an empty string.


    **Parameters:**
    - id - the ID to get the page meta tag for

    **Returns:**
    - page meta tag containing content generated based on rules


---

### getPageMetaTags()
- getPageMetaTags(): [Array](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Array.md)
  - : Returns all page meta tags, defined for this instance for which content can be generated.
      
      
      The meta tag content is generated based on the content listing page meta tag context and rules.
      The rules are obtained from the current folder context or inherited from the parent folder,
      up to the root folder.


    **Returns:**
    - page meta tags defined for this instance, containing content generated based on rules


---

### getRefinements()
- getRefinements(): [ContentSearchRefinements](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.ContentSearchRefinements.md)
  - : Returns the set of search refinements used in this search.

    **Returns:**
    - the set of search refinements used in this search.


---

### isFilteredByFolder()
- isFilteredByFolder(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : The method returns true, if the content search result is filtered by the folder and it is not subsequently
      possible to search for content assets that belong to no folder (e.g. those for Page Designer).


    **Returns:**
    - True if this is filtered by the folder of the content asset.


---

### isFolderSearch()
- isFolderSearch(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : The method returns true, if this is a pure search for a folder. The
      method checks, that a folder ID is specified and no search phrase is
      specified.


    **Returns:**
    - True if this is a folder search.


---

### isRecursiveFolderSearch()
- isRecursiveFolderSearch(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Get the flag that determines if the folder search will
      be recursive.


    **Returns:**
    - true if the folder search will be recursive, false otherwise


---

### isRefinedByFolder()
- isRefinedByFolder(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : The method returns true, if the search is refined by a folder.
      The method checks, that a folder ID is specified.


    **Returns:**
    - true, if the search is refined by a folder, false otherwise.


---

### isRefinedFolderSearch()
- isRefinedFolderSearch(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Identifies if this is a folder search and is refined with further
      criteria, like a name refinement or an attribute refinement.


    **Returns:**
    - true if this is a folder search and is refined with further
              criteria, false otherwise.



---

### search()
- search(): [SearchStatus](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.SearchStatus.md)
  - : Execute the search.

    **Returns:**
    - the searchStatus object with search status code and description of search result.


---

### setContentID(String)
- setContentID(contentID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the contentID used in this search.

    **Parameters:**
    - contentID - the contentID used in this search.


---

### setFilteredByFolder(Boolean)
- setFilteredByFolder(filteredByFolder: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)): void
  - : Set a flag to indicate if the search is filtered by the folder. Must be set to false to return content assets that
      do not belong to any folder.


    **Parameters:**
    - filteredByFolder - filter the search result by folder


---

### setFolderID(String)
- setFolderID(folderID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the folderID used in this search.

    **Parameters:**
    - folderID - the folderID used in this search.


---

### setRecursiveFolderSearch(Boolean)
- setRecursiveFolderSearch(recurse: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)): void
  - : Set a flag to indicate if the search in folder should be recursive.

    **Parameters:**
    - recurse - recurse the folder in the search


---

### urlForContent(URL, String)
- static urlForContent(url: [URL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URL.md), cid: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [URL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URL.md)
  - : Returns an URL that you can use to execute a query for a specific
      Content. The passed url can be either a full url or just the name for a
      pipeline. In the later case a relative URL is created.


    **Parameters:**
    - url - the URL to use when constructing the new URL.
    - cid - the content id.

    **Returns:**
    - an URL that you can use to execute a query for a specific
              Content. The passed url can be either a full url or just the name
              for a pipeline. In the later case a relative URL is created.



---

### urlForContent(String, String)
- static urlForContent(action: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), cid: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [URL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URL.md)
  - : Returns an URL that you can use to execute a query for a specific
      Content. The passed action is used to build an initial url. All search
      specific attributes are appended.


    **Parameters:**
    - action - the pipeline action to use.
    - cid - the content id.

    **Returns:**
    - an URL that you can use to execute a query for a specific
              Content. The passed action is used to build an initial url. All
              search specific attributes are appended.



---

### urlForFolder(URL, String)
- static urlForFolder(url: [URL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URL.md), fid: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [URL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URL.md)
  - : Returns an URL that you can use to execute a query for a specific
      Folder.


    **Parameters:**
    - url - the URL to use in constructing the new URL.
    - fid - the id of the Folder to use.

    **Returns:**
    - an URL that you can use to execute a query for a specific
              Folder.



---

### urlForFolder(String, String)
- static urlForFolder(action: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), fid: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [URL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URL.md)
  - : Returns an URL that you can use to execute a query for a specific
      Folder.


    **Parameters:**
    - action - the pipeline action to use.
    - fid - the id of the Folder to use.

    **Returns:**
    - an URL that you can use to execute a query for a specific
              Folder.



---

### urlForRefine(URL, String, String)
- static urlForRefine(url: [URL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URL.md), name: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), value: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [URL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URL.md)
  - : Returns an URL that you can use to execute a query for a specific
      attribute name-value pair.


    **Parameters:**
    - url - the URL to use when constructing the new URL.
    - name - the name of the attribute.
    - value - the value for the attribute.

    **Returns:**
    - an URL that you can use to execute a query for a specific
              attribute name-value pair.



---

### urlForRefine(String, String, String)
- static urlForRefine(action: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), name: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), value: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [URL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URL.md)
  - : Returns an URL that you can use to execute a query for a specific
      attribute name-value pair.


    **Parameters:**
    - action - the pipeline action to use.
    - name - the name of the attribute.
    - value - the value for the attribute.

    **Returns:**
    - an URL that you can use to execute a query for a specific
              attribute name-value pair.



---

### urlRefineFolder(URL, String)
- urlRefineFolder(url: [URL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URL.md), refineFolderID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [URL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URL.md)
  - : Returns an URL that you can use to re-execute the query using the
      specified URL and folder refinement.


    **Parameters:**
    - url - the existing URL to use when constructing the new URL.
    - refineFolderID - the ID of the folder refinement to use.

    **Returns:**
    - an URL that you can use to re-execute the query using the
              specified URL and folder refinement.



---

### urlRefineFolder(String, String)
- urlRefineFolder(action: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), refineFolderID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [URL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URL.md)
  - : Returns an URL that you can use to re-execute the query using the
      specified pipeline action and folder refinement.


    **Parameters:**
    - action - the action to use.
    - refineFolderID - the folder ID to use as a refinement.

    **Returns:**
    - an URL that you can use to re-execute the exact same query using
              the specified pipeline action and folder refinement.



---

### urlRelaxFolder(URL)
- urlRelaxFolder(url: [URL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URL.md)): [URL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URL.md)
  - : Returns an URL that you can use to re-execute the query with no folder
      refinement.


    **Parameters:**
    - url - the existing URL to use when constructing the new URL.

    **Returns:**
    - an URL that you can use to re-execute the query with no folder
              refinement.



---

### urlRelaxFolder(String)
- urlRelaxFolder(action: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [URL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URL.md)
  - : Returns an URL that you can use to re-execute the query with no folder
      refinement.


    **Parameters:**
    - action - the pipeline action to use in the URL.

    **Returns:**
    - an URL that you can use to re-execute the query with no folder
              refinement.



---


