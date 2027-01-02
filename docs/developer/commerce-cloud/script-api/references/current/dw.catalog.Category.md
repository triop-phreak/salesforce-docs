---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cf0f4eaa318eed14c4e566fa513f932eb628908b77d489c843507218b9ece3ee
title: Class Category
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.catalog.Category.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Category.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6cc107812f875ca32689c18679ae731463735a30e17b6ad9435d3e7061887152
products:
  - B2C Commerce
---

# Class Category

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.object.PersistentObject](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.PersistentObject.md)
    - [dw.object.ExtensibleObject](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.ExtensibleObject.md)
      - [dw.catalog.Category](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Category.md)

Represents a category in a product catalog.


## Constant Summary

| Constant | Description |
| --- | --- |
| [DISPLAY_MODE_INDIVIDUAL](#display_mode_individual): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 0 | Constant representing the Variation Group Display Mode individual setting. |
| [DISPLAY_MODE_MERGED](#display_mode_merged): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 1 | Constant representing the Variation Group Display Mode merged setting. |

## Property Summary

| Property | Description |
| --- | --- |
| [ID](#id): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the id of the category. |
| [allRecommendations](#allrecommendations): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)` | Returns all outgoing recommendations for this category. |
| [categoryAssignments](#categoryassignments): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)` | Returns a collection of category assignments of the category. |
| [defaultSortingRule](#defaultsortingrule): [SortingRule](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SortingRule.md) `(read-only)` | Returns the default sorting rule configured for this category,  or `null` if there is no default rule to be applied for it. |
| [description](#description): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the description of the catalog category for the current locale. |
| [displayMode](#displaymode): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) | Returns the Variation Groups Display Mode of the category or null if no display mode is defined. |
| [displayName](#displayname): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the display name of the of the catalog category for the current locale. |
| [image](#image): [MediaFile](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.MediaFile.md) `(read-only)` | Returns the image reference of this catalog category. |
| [incomingCategoryLinks](#incomingcategorylinks): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)` | Returns the collection of [CategoryLink](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.CategoryLink.md) objects for which this category  is the target. |
| [online](#online): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)` | Returns the value indicating whether the catalog category is "currently  online". |
| [onlineCategoryAssignments](#onlinecategoryassignments): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)` | Returns a collection of category assignments of the category where the  referenced product is currently online. |
| [onlineFlag](#onlineflag): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)` | Returns the online status flag of the category. |
| [onlineFrom](#onlinefrom): [Date](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Date.md) `(read-only)` | Returns the date from which the category is online or valid. |
| [onlineIncomingCategoryLinks](#onlineincomingcategorylinks): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)` | Returns the collection of [CategoryLink](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.CategoryLink.md) objects for  which this category is the target. |
| [onlineOutgoingCategoryLinks](#onlineoutgoingcategorylinks): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)` | Returns the collection of [CategoryLink](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.CategoryLink.md) objects for  which this category is the source. |
| [onlineProducts](#onlineproducts): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)` | Returns online products assigned to this category. |
| [onlineSubCategories](#onlinesubcategories): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)` | Returns a sorted collection of currently online subcategories of this  catalog category. |
| [onlineTo](#onlineto): [Date](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Date.md) `(read-only)` | Returns the date until which the category is online or valid. |
| [orderableRecommendations](#orderablerecommendations): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)` | Returns a list of outgoing recommendations for this category. |
| [outgoingCategoryLinks](#outgoingcategorylinks): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)` | Returns the collection of [CategoryLink](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.CategoryLink.md) objects for which this category  is the source. |
| [pageDescription](#pagedescription): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the page description of this category for the default locale or null if not defined. |
| [pageKeywords](#pagekeywords): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the page keywords of this category for the default locale or null if not defined. |
| [pageTitle](#pagetitle): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the page title of this category for the default locale or null if not defined. |
| [pageURL](#pageurl): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the page URL property of this category or null if not defined. |
| [parent](#parent): [Category](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Category.md) `(read-only)` | Returns the parent of this category. |
| [productAttributeModel](#productattributemodel): [ProductAttributeModel](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductAttributeModel.md) `(read-only)` | Returns this category's ProductAttributeModel, which makes access to the  category's attribute information convenient. |
| [products](#products): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)` | Returns all products assigned to this category. |
| [recommendations](#recommendations): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)` | Returns the outgoing recommendations for this category. |
| [root](#root): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)` | Identifies if the category is the root category of its catalog. |
| [searchPlacement](#searchplacement): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) | Returns the search placement of the category or null of no search placement is defined. |
| [searchRank](#searchrank): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) | Returns the search rank of the category or null of no search rank is defined. |
| [siteMapChangeFrequency](#sitemapchangefrequency): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the category's sitemap change frequency. |
| [siteMapIncluded](#sitemapincluded): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)` | Returns the category's sitemap inclusion. |
| [siteMapPriority](#sitemappriority): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)` | Returns the category's sitemap priority. |
| [subCategories](#subcategories): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)` | Returns a sorted collection of the subcategories of this catalog category,  including both online and offline subcategories. |
| [template](#template): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the template property value , which is the file name of the template  used to display the catalog category. |
| [thumbnail](#thumbnail): [MediaFile](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.MediaFile.md) `(read-only)` | Returns the thumbnail image reference of this catalog category. |
| [topLevel](#toplevel): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)` | Returns true if the category is a top level category, but not the root  category. |

## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

| Method | Description |
| --- | --- |
| [getAllRecommendations](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Category.md#getallrecommendations)() | Returns all outgoing recommendations for this category. |
| [getAllRecommendations](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Category.md#getallrecommendationsnumber)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Returns all outgoing recommendations for this category which are of the  specified type. |
| [getCategoryAssignments](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Category.md#getcategoryassignments)() | Returns a collection of category assignments of the category. |
| [getDefaultSortingRule](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Category.md#getdefaultsortingrule)() | Returns the default sorting rule configured for this category,  or `null` if there is no default rule to be applied for it. |
| [getDescription](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Category.md#getdescription)() | Returns the description of the catalog category for the current locale. |
| [getDisplayMode](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Category.md#getdisplaymode)() | Returns the Variation Groups Display Mode of the category or null if no display mode is defined. |
| [getDisplayName](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Category.md#getdisplayname)() | Returns the display name of the of the catalog category for the current locale. |
| [getID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Category.md#getid)() | Returns the id of the category. |
| [getImage](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Category.md#getimage)() | Returns the image reference of this catalog category. |
| [getIncomingCategoryLinks](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Category.md#getincomingcategorylinks)() | Returns the collection of [CategoryLink](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.CategoryLink.md) objects for which this category  is the target. |
| [getIncomingCategoryLinks](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Category.md#getincomingcategorylinksnumber)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Returns the collection of [CategoryLink](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.CategoryLink.md) objects for which this category  is the target and which are of the specified type. |
| [getOnlineCategoryAssignments](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Category.md#getonlinecategoryassignments)() | Returns a collection of category assignments of the category where the  referenced product is currently online. |
| [getOnlineFlag](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Category.md#getonlineflag)() | Returns the online status flag of the category. |
| [getOnlineFrom](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Category.md#getonlinefrom)() | Returns the date from which the category is online or valid. |
| [getOnlineIncomingCategoryLinks](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Category.md#getonlineincomingcategorylinks)() | Returns the collection of [CategoryLink](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.CategoryLink.md) objects for  which this category is the target. |
| [getOnlineOutgoingCategoryLinks](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Category.md#getonlineoutgoingcategorylinks)() | Returns the collection of [CategoryLink](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.CategoryLink.md) objects for  which this category is the source. |
| [getOnlineProducts](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Category.md#getonlineproducts)() | Returns online products assigned to this category. |
| [getOnlineSubCategories](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Category.md#getonlinesubcategories)() | Returns a sorted collection of currently online subcategories of this  catalog category. |
| [getOnlineTo](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Category.md#getonlineto)() | Returns the date until which the category is online or valid. |
| [getOrderableRecommendations](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Category.md#getorderablerecommendations)() | Returns a list of outgoing recommendations for this category. |
| [getOrderableRecommendations](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Category.md#getorderablerecommendationsnumber)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Returns a list of outgoing recommendations for this category. |
| [getOutgoingCategoryLinks](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Category.md#getoutgoingcategorylinks)() | Returns the collection of [CategoryLink](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.CategoryLink.md) objects for which this category  is the source. |
| [getOutgoingCategoryLinks](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Category.md#getoutgoingcategorylinksnumber)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Returns the collection of [CategoryLink](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.CategoryLink.md) objects for which this category  is the source and which are of the specified type. |
| [getPageDescription](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Category.md#getpagedescription)() | Returns the page description of this category for the default locale or null if not defined. |
| [getPageKeywords](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Category.md#getpagekeywords)() | Returns the page keywords of this category for the default locale or null if not defined. |
| [getPageTitle](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Category.md#getpagetitle)() | Returns the page title of this category for the default locale or null if not defined. |
| [getPageURL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Category.md#getpageurl)() | Returns the page URL property of this category or null if not defined. |
| [getParent](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Category.md#getparent)() | Returns the parent of this category. |
| [getProductAttributeModel](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Category.md#getproductattributemodel)() | Returns this category's ProductAttributeModel, which makes access to the  category's attribute information convenient. |
| [getProducts](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Category.md#getproducts)() | Returns all products assigned to this category. |
| [getRecommendations](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Category.md#getrecommendations)() | Returns the outgoing recommendations for this category. |
| [getRecommendations](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Category.md#getrecommendationsnumber)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Returns the outgoing recommendations for this category which are of the  specified type. |
| [getSearchPlacement](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Category.md#getsearchplacement)() | Returns the search placement of the category or null of no search placement is defined. |
| [getSearchRank](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Category.md#getsearchrank)() | Returns the search rank of the category or null of no search rank is defined. |
| [getSiteMapChangeFrequency](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Category.md#getsitemapchangefrequency)() | Returns the category's sitemap change frequency. |
| [getSiteMapIncluded](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Category.md#getsitemapincluded)() | Returns the category's sitemap inclusion. |
| [getSiteMapPriority](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Category.md#getsitemappriority)() | Returns the category's sitemap priority. |
| [getSubCategories](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Category.md#getsubcategories)() | Returns a sorted collection of the subcategories of this catalog category,  including both online and offline subcategories. |
| [getTemplate](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Category.md#gettemplate)() | Returns the template property value , which is the file name of the template  used to display the catalog category. |
| [getThumbnail](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Category.md#getthumbnail)() | Returns the thumbnail image reference of this catalog category. |
| [hasOnlineProducts](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Category.md#hasonlineproducts)() | Returns true if this catalog category has any online products assigned. |
| [hasOnlineSubCategories](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Category.md#hasonlinesubcategories)() | Returns true if this catalog category has any online subcategories. |
| [isDirectSubCategoryOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Category.md#isdirectsubcategoryofcategory)([Category](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Category.md)) | Returns true if this category is a direct sub-category of the provided  category. |
| [isOnline](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Category.md#isonline)() | Returns the value indicating whether the catalog category is "currently  online". |
| [isRoot](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Category.md#isroot)() | Identifies if the category is the root category of its catalog. |
| [isSubCategoryOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Category.md#issubcategoryofcategory)([Category](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Category.md)) | Returns true if this category is a sub-category of the provided category. |
| [isTopLevel](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Category.md#istoplevel)() | Returns true if the category is a top level category, but not the root  category. |
| [setDisplayMode](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Category.md#setdisplaymodenumber)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Set the category's Variation Groups Display Mode. |
| [setSearchPlacement](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Category.md#setsearchplacementnumber)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Set the category's search placement. |
| [setSearchRank](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Category.md#setsearchranknumber)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Set the category's search rank. |

### Methods inherited from class ExtensibleObject

[describe](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.ExtensibleObject.md#describe), [getCustom](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.ExtensibleObject.md#getcustom)
### Methods inherited from class PersistentObject

[getCreationDate](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.PersistentObject.md#getcreationdate), [getLastModified](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.PersistentObject.md#getlastmodified), [getUUID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.PersistentObject.md#getuuid)
### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Constant Details

### DISPLAY_MODE_INDIVIDUAL

- DISPLAY_MODE_INDIVIDUAL: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 0
  - : Constant representing the Variation Group Display Mode individual setting.


---

### DISPLAY_MODE_MERGED

- DISPLAY_MODE_MERGED: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 1
  - : Constant representing the Variation Group Display Mode merged setting.


---

## Property Details

### ID
- ID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the id of the category.


---

### allRecommendations
- allRecommendations: [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)`
  - : Returns all outgoing recommendations for this category.  The
      recommendations are sorted by their explicitly set order.



---

### categoryAssignments
- categoryAssignments: [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)`
  - : Returns a collection of category assignments of the category.


---

### defaultSortingRule
- defaultSortingRule: [SortingRule](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SortingRule.md) `(read-only)`
  - : Returns the default sorting rule configured for this category,
      or `null` if there is no default rule to be applied for it.
      
      This method returns the default rule for the parent category if this
      category inherits one.  The parent category may inherit its default
      rule from its parent, and so on, up to the root category.
      
      This method returns `null` if no ancestor category for this
      category has a default rule.



---

### description
- description: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the description of the catalog category for the current locale.


---

### displayMode
- displayMode: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the Variation Groups Display Mode of the category or null if no display mode is defined.


---

### displayName
- displayName: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the display name of the of the catalog category for the current locale.
      
      This value is intended to be used as the
      external visible name of the catalog category.



---

### image
- image: [MediaFile](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.MediaFile.md) `(read-only)`
  - : Returns the image reference of this catalog category.


---

### incomingCategoryLinks
- incomingCategoryLinks: [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)`
  - : Returns the collection of [CategoryLink](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.CategoryLink.md) objects for which this category
      is the target.  If the source category of a link belongs to a different
      catalog than the catalog owning this category, it is not returned.



---

### online
- online: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : Returns the value indicating whether the catalog category is "currently
      online".  A category is currently online if its online flag equals true
      and the current site date is within the date range defined by the
      onlineFrom and onlineTo attributes.



---

### onlineCategoryAssignments
- onlineCategoryAssignments: [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)`
  - : Returns a collection of category assignments of the category where the
      referenced product is currently online. When checking the online status
      of the product, the online flag and the online from & to dates are taken
      into account. Online flag, online from & to dates set for the current site
      takes precedence over the default values.



---

### onlineFlag
- onlineFlag: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : Returns the online status flag of the category.


---

### onlineFrom
- onlineFrom: [Date](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Date.md) `(read-only)`
  - : Returns the date from which the category is online or valid.


---

### onlineIncomingCategoryLinks
- onlineIncomingCategoryLinks: [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)`
  - : Returns the collection of [CategoryLink](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.CategoryLink.md) objects for
      which this category is the target. If the source category of a link
      belongs to a different catalog than the catalog owning this category, it
      is not returned. Additionally, this method will only return a link if the
      source category is currently online. A category is currently online if
      its online flag equals true and the current site date is within the date
      range defined by the onlineFrom and onlineTo attributes.



---

### onlineOutgoingCategoryLinks
- onlineOutgoingCategoryLinks: [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)`
  - : Returns the collection of [CategoryLink](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.CategoryLink.md) objects for
      which this category is the source. If the target category of a link
      belongs to a different catalog than the catalog owning this category, it
      is not returned. Additionally, this method will only return a link if the
      target category is currently online. A category is currently online if
      its online flag equals true and the current site date is within the date
      range defined by the onlineFrom and onlineTo attributes.



---

### onlineProducts
- onlineProducts: [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)`
  - : Returns online products assigned to this category.
      Offline products are not included in the returned collection.
      When checking the online status of the product,
      the online flag and the online from & to dates are taken into account.
      Online flag, online from & to dates set for the current site takes precedence
      over the default values. 
      
      
      The order of products in the returned collection corresponds to the
      defined explicit sorting of products in this category.


    **See Also:**
    - [hasOnlineProducts()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Category.md#hasonlineproducts)


---

### onlineSubCategories
- onlineSubCategories: [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)`
  - : Returns a sorted collection of currently online subcategories of this
      catalog category.
      
      - A category is currently online if its online flag    equals true and the current site date is within the date range defined by    the onlineFrom and onlineTo attributes.   
      - The returned collection is sorted by position. Subcategories marked as    "unsorted" always appear after those marked as "sorted" but are otherwise    not in any guaranteed order.   
      - The returned collection contains direct subcategories only.    


    **See Also:**
    - [hasOnlineSubCategories()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Category.md#hasonlinesubcategories)


---

### onlineTo
- onlineTo: [Date](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Date.md) `(read-only)`
  - : Returns the date until which the category is online or valid.


---

### orderableRecommendations
- orderableRecommendations: [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)`
  - : Returns a list of outgoing recommendations for this category. This method
      behaves similarly to [getRecommendations()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Category.md#getrecommendations) but additionally filters out
      recommendations for which the target product is unorderable according to
      its product availability model.


    **See Also:**
    - [ProductAvailabilityModel.isOrderable()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductAvailabilityModel.md#isorderable)


---

### outgoingCategoryLinks
- outgoingCategoryLinks: [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)`
  - : Returns the collection of [CategoryLink](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.CategoryLink.md) objects for which this category
      is the source.  If the target category of a link belongs to a different
      catalog than the catalog owning this category, it is not returned.
      The collection of links is sorted by the explicitly defined order
      for this category with unsorted links appearing at the end.



---

### pageDescription
- pageDescription: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the page description of this category for the default locale or null if not defined.


---

### pageKeywords
- pageKeywords: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the page keywords of this category for the default locale or null if not defined.


---

### pageTitle
- pageTitle: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the page title of this category for the default locale or null if not defined.


---

### pageURL
- pageURL: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the page URL property of this category or null if not defined.


---

### parent
- parent: [Category](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Category.md) `(read-only)`
  - : Returns the parent of this category.


---

### productAttributeModel
- productAttributeModel: [ProductAttributeModel](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductAttributeModel.md) `(read-only)`
  - : Returns this category's ProductAttributeModel, which makes access to the
      category's attribute information convenient. The model is calculated
      based on the attribute definitions assigned to this category and the
      global attribute definitions for the object type 'Product'.



---

### products
- products: [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)`
  - : Returns all products assigned to this category.
      The order of products in the returned collection corresponds to the
      defined explicit sorting of products in this category.


    **See Also:**
    - [getOnlineProducts()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Category.md#getonlineproducts)


---

### recommendations
- recommendations: [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)`
  - : Returns the outgoing recommendations for this category.  If this category
      is not in the site catalog, or there is no site catalog, an empty
      collection is returned.  Only recommendations for which the target
      product exists and is assigned to the site catalog are returned.  The
      recommendations are sorted by their explicitly set order.



---

### root
- root: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : Identifies if the category is the root category of its catalog.


---

### searchPlacement
- searchPlacement: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the search placement of the category or null of no search placement is defined.


---

### searchRank
- searchRank: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the search rank of the category or null of no search rank is defined.


---

### siteMapChangeFrequency
- siteMapChangeFrequency: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the category's sitemap change frequency.


---

### siteMapIncluded
- siteMapIncluded: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)`
  - : Returns the category's sitemap inclusion.


---

### siteMapPriority
- siteMapPriority: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)`
  - : Returns the category's sitemap priority.


---

### subCategories
- subCategories: [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)`
  - : Returns a sorted collection of the subcategories of this catalog category,
      including both online and offline subcategories.
      
      - The returned collection is sorted by position. Subcategories marked as    "unsorted" always appear after those marked as "sorted" but are otherwise    not in any guaranteed order.   
      - The returned collection contains direct subcategories only.   


    **See Also:**
    - [getOnlineSubCategories()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Category.md#getonlinesubcategories)


---

### template
- template: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the template property value , which is the file name of the template
      used to display the catalog category.



---

### thumbnail
- thumbnail: [MediaFile](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.MediaFile.md) `(read-only)`
  - : Returns the thumbnail image reference of this catalog category.


---

### topLevel
- topLevel: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : Returns true if the category is a top level category, but not the root
      category.



---

## Method Details

### getAllRecommendations()
- getAllRecommendations(): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)
  - : Returns all outgoing recommendations for this category.  The
      recommendations are sorted by their explicitly set order.


    **Returns:**
    - the sorted collection of recommendations, never null but possibly empty.


---

### getAllRecommendations(Number)
- getAllRecommendations(type: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)
  - : Returns all outgoing recommendations for this category which are of the
      specified type. The recommendations are sorted by their explicitly set
      order.


    **Parameters:**
    - type - the recommendation type.

    **Returns:**
    - the sorted collection of recommendations, never null but possibly empty.


---

### getCategoryAssignments()
- getCategoryAssignments(): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)
  - : Returns a collection of category assignments of the category.

    **Returns:**
    - Collection of category assignments of the category.


---

### getDefaultSortingRule()
- getDefaultSortingRule(): [SortingRule](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SortingRule.md)
  - : Returns the default sorting rule configured for this category,
      or `null` if there is no default rule to be applied for it.
      
      This method returns the default rule for the parent category if this
      category inherits one.  The parent category may inherit its default
      rule from its parent, and so on, up to the root category.
      
      This method returns `null` if no ancestor category for this
      category has a default rule.


    **Returns:**
    - the default SortingRule or null.


---

### getDescription()
- getDescription(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the description of the catalog category for the current locale.

    **Returns:**
    - The value of the property for the current locale, or null if it
              wasn't found.



---

### getDisplayMode()
- getDisplayMode(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the Variation Groups Display Mode of the category or null if no display mode is defined.

    **Returns:**
    - the value of the attribute 'displayMode' which is either [DISPLAY_MODE_MERGED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Category.md#display_mode_merged) or
              [DISPLAY_MODE_INDIVIDUAL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Category.md#display_mode_individual) or null if category is set to inherit the display mode.



---

### getDisplayName()
- getDisplayName(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the display name of the of the catalog category for the current locale.
      
      This value is intended to be used as the
      external visible name of the catalog category.


    **Returns:**
    - The value of the property for the current locale, or null if it
              wasn't found.



---

### getID()
- getID(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the id of the category.

    **Returns:**
    - the id of the category.


---

### getImage()
- getImage(): [MediaFile](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.MediaFile.md)
  - : Returns the image reference of this catalog category.

    **Returns:**
    - the image reference for this category.


---

### getIncomingCategoryLinks()
- getIncomingCategoryLinks(): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)
  - : Returns the collection of [CategoryLink](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.CategoryLink.md) objects for which this category
      is the target.  If the source category of a link belongs to a different
      catalog than the catalog owning this category, it is not returned.


    **Returns:**
    - a collection of [CategoryLink](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.CategoryLink.md) objects, possibly empty but not null.


---

### getIncomingCategoryLinks(Number)
- getIncomingCategoryLinks(type: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)
  - : Returns the collection of [CategoryLink](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.CategoryLink.md) objects for which this category
      is the target and which are of the specified type.  If the source
      category of a link belongs to a different catalog than the catalog owning
      this category, it is not returned.


    **Parameters:**
    - type - the link type type.

    **Returns:**
    - a collection of [CategoryLink](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.CategoryLink.md) objects, possibly empty but not null.


---

### getOnlineCategoryAssignments()
- getOnlineCategoryAssignments(): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)
  - : Returns a collection of category assignments of the category where the
      referenced product is currently online. When checking the online status
      of the product, the online flag and the online from & to dates are taken
      into account. Online flag, online from & to dates set for the current site
      takes precedence over the default values.


    **Returns:**
    - Collection of online category assignments of the category.


---

### getOnlineFlag()
- getOnlineFlag(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Returns the online status flag of the category.

    **Returns:**
    - the online status flag of the category.


---

### getOnlineFrom()
- getOnlineFrom(): [Date](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Date.md)
  - : Returns the date from which the category is online or valid.

    **Returns:**
    - the date from which the category is online or valid.


---

### getOnlineIncomingCategoryLinks()
- getOnlineIncomingCategoryLinks(): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)
  - : Returns the collection of [CategoryLink](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.CategoryLink.md) objects for
      which this category is the target. If the source category of a link
      belongs to a different catalog than the catalog owning this category, it
      is not returned. Additionally, this method will only return a link if the
      source category is currently online. A category is currently online if
      its online flag equals true and the current site date is within the date
      range defined by the onlineFrom and onlineTo attributes.


    **Returns:**
    - a collection of [CategoryLink](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.CategoryLink.md) objects, possibly
              empty but not null.



---

### getOnlineOutgoingCategoryLinks()
- getOnlineOutgoingCategoryLinks(): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)
  - : Returns the collection of [CategoryLink](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.CategoryLink.md) objects for
      which this category is the source. If the target category of a link
      belongs to a different catalog than the catalog owning this category, it
      is not returned. Additionally, this method will only return a link if the
      target category is currently online. A category is currently online if
      its online flag equals true and the current site date is within the date
      range defined by the onlineFrom and onlineTo attributes.


    **Returns:**
    - a collection of [CategoryLink](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.CategoryLink.md) objects, possibly
              empty but not null.



---

### getOnlineProducts()
- getOnlineProducts(): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)
  - : Returns online products assigned to this category.
      Offline products are not included in the returned collection.
      When checking the online status of the product,
      the online flag and the online from & to dates are taken into account.
      Online flag, online from & to dates set for the current site takes precedence
      over the default values. 
      
      
      The order of products in the returned collection corresponds to the
      defined explicit sorting of products in this category.


    **Returns:**
    - a sorted collection of online products of this category.

    **See Also:**
    - [hasOnlineProducts()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Category.md#hasonlineproducts)


---

### getOnlineSubCategories()
- getOnlineSubCategories(): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)
  - : Returns a sorted collection of currently online subcategories of this
      catalog category.
      
      - A category is currently online if its online flag    equals true and the current site date is within the date range defined by    the onlineFrom and onlineTo attributes.   
      - The returned collection is sorted by position. Subcategories marked as    "unsorted" always appear after those marked as "sorted" but are otherwise    not in any guaranteed order.   
      - The returned collection contains direct subcategories only.    


    **Returns:**
    - a sorted collection of currently online subcategories.

    **See Also:**
    - [hasOnlineSubCategories()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Category.md#hasonlinesubcategories)


---

### getOnlineTo()
- getOnlineTo(): [Date](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Date.md)
  - : Returns the date until which the category is online or valid.

    **Returns:**
    - the date until which the category is online or valid.


---

### getOrderableRecommendations()
- getOrderableRecommendations(): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)
  - : Returns a list of outgoing recommendations for this category. This method
      behaves similarly to [getRecommendations()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Category.md#getrecommendations) but additionally filters out
      recommendations for which the target product is unorderable according to
      its product availability model.


    **Returns:**
    - the sorted collection of recommendations, never null but possibly
              empty.


    **See Also:**
    - [ProductAvailabilityModel.isOrderable()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductAvailabilityModel.md#isorderable)


---

### getOrderableRecommendations(Number)
- getOrderableRecommendations(type: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)
  - : Returns a list of outgoing recommendations for this category. This method
      behaves similarly to [getRecommendations(Number)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Category.md#getrecommendationsnumber) but additionally
      filters out recommendations for which the target product is unorderable
      according to its product availability model.


    **Parameters:**
    - type - the recommendation type.

    **Returns:**
    - the sorted collection of recommendations, never null but possibly
              empty.


    **See Also:**
    - [ProductAvailabilityModel.isOrderable()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductAvailabilityModel.md#isorderable)


---

### getOutgoingCategoryLinks()
- getOutgoingCategoryLinks(): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)
  - : Returns the collection of [CategoryLink](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.CategoryLink.md) objects for which this category
      is the source.  If the target category of a link belongs to a different
      catalog than the catalog owning this category, it is not returned.
      The collection of links is sorted by the explicitly defined order
      for this category with unsorted links appearing at the end.


    **Returns:**
    - a collection of [CategoryLink](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.CategoryLink.md) objects, possibly empty but not null.


---

### getOutgoingCategoryLinks(Number)
- getOutgoingCategoryLinks(type: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)
  - : Returns the collection of [CategoryLink](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.CategoryLink.md) objects for which this category
      is the source and which are of the specified type.  If the target
      category of a link belongs to a different catalog than the catalog owning
      this category, it is not returned.  The collection of links is sorted by
      the explicitly defined order for this category with unsorted links
      appearing at the end.


    **Parameters:**
    - type - the link type type.

    **Returns:**
    - a collection of [CategoryLink](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.CategoryLink.md) objects, possibly empty but not null.


---

### getPageDescription()
- getPageDescription(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the page description of this category for the default locale or null if not defined.

    **Returns:**
    - the value of the attribute 'pageDescription'.


---

### getPageKeywords()
- getPageKeywords(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the page keywords of this category for the default locale or null if not defined.

    **Returns:**
    - the value of the attribute 'pageKeywords'.


---

### getPageTitle()
- getPageTitle(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the page title of this category for the default locale or null if not defined.

    **Returns:**
    - the value of the attribute 'pageTitle'.


---

### getPageURL()
- getPageURL(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the page URL property of this category or null if not defined.

    **Returns:**
    - the value of the attribute 'pageURL'.


---

### getParent()
- getParent(): [Category](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Category.md)
  - : Returns the parent of this category.

    **Returns:**
    - a CatalogCategory instance representing
      the parent of this CatalogCategory or null.



---

### getProductAttributeModel()
- getProductAttributeModel(): [ProductAttributeModel](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductAttributeModel.md)
  - : Returns this category's ProductAttributeModel, which makes access to the
      category's attribute information convenient. The model is calculated
      based on the attribute definitions assigned to this category and the
      global attribute definitions for the object type 'Product'.


    **Returns:**
    - the ProductAttributeModel for this category.


---

### getProducts()
- getProducts(): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)
  - : Returns all products assigned to this category.
      The order of products in the returned collection corresponds to the
      defined explicit sorting of products in this category.


    **Returns:**
    - a sorted collection of all products of this category.

    **See Also:**
    - [getOnlineProducts()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Category.md#getonlineproducts)


---

### getRecommendations()
- getRecommendations(): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)
  - : Returns the outgoing recommendations for this category.  If this category
      is not in the site catalog, or there is no site catalog, an empty
      collection is returned.  Only recommendations for which the target
      product exists and is assigned to the site catalog are returned.  The
      recommendations are sorted by their explicitly set order.


    **Returns:**
    - the sorted collection of recommendations, never null but possibly empty.


---

### getRecommendations(Number)
- getRecommendations(type: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)
  - : Returns the outgoing recommendations for this category which are of the
      specified type.  Behaves the same as [getRecommendations()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Category.md#getrecommendations) but
      additionally filters by recommendation type.


    **Parameters:**
    - type - the recommendation type.

    **Returns:**
    - the sorted collection of recommendations, never null but possibly empty.


---

### getSearchPlacement()
- getSearchPlacement(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the search placement of the category or null of no search placement is defined.

    **Returns:**
    - the value of the attribute 'searchPlacement'.


---

### getSearchRank()
- getSearchRank(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the search rank of the category or null of no search rank is defined.

    **Returns:**
    - the value of the attribute 'searchRank'.


---

### getSiteMapChangeFrequency()
- getSiteMapChangeFrequency(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the category's sitemap change frequency.

    **Returns:**
    - the value of the attribute 'siteMapChangeFrequency'.


---

### getSiteMapIncluded()
- getSiteMapIncluded(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the category's sitemap inclusion.

    **Returns:**
    - the value of the attribute 'siteMapIncluded'.


---

### getSiteMapPriority()
- getSiteMapPriority(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the category's sitemap priority.

    **Returns:**
    - the value of the attribute 'siteMapPriority'.


---

### getSubCategories()
- getSubCategories(): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)
  - : Returns a sorted collection of the subcategories of this catalog category,
      including both online and offline subcategories.
      
      - The returned collection is sorted by position. Subcategories marked as    "unsorted" always appear after those marked as "sorted" but are otherwise    not in any guaranteed order.   
      - The returned collection contains direct subcategories only.   


    **Returns:**
    - a sorted collection of the subcategories.

    **See Also:**
    - [getOnlineSubCategories()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Category.md#getonlinesubcategories)


---

### getTemplate()
- getTemplate(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the template property value , which is the file name of the template
      used to display the catalog category.


    **Returns:**
    - the value of the property 'template'.


---

### getThumbnail()
- getThumbnail(): [MediaFile](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.MediaFile.md)
  - : Returns the thumbnail image reference of this catalog category.

    **Returns:**
    - the thumbnail image reference for this category.


---

### hasOnlineProducts()
- hasOnlineProducts(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Returns true if this catalog category has any online products assigned.
      When checking the online status of the product,
      the online flag and the online from & to dates are taken into account.
      Online flag, online from & to dates set for the current site takes precedence
      over the default values.


    **Returns:**
    - true, if this category has at least one online product assigned,
              false otherwise.


    **See Also:**
    - [getOnlineProducts()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Category.md#getonlineproducts)


---

### hasOnlineSubCategories()
- hasOnlineSubCategories(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Returns true if this catalog category has any online subcategories.
      
      - A category is currently online if its online flag    equals true and the current site date is within the date range defined by    the onlineFrom and onlineTo attributes.   
      - Only direct subcategories are considered.   


    **Returns:**
    - true, if this category has at least one online subcategory,
              false otherwise.


    **See Also:**
    - [getOnlineSubCategories()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Category.md#getonlinesubcategories)


---

### isDirectSubCategoryOf(Category)
- isDirectSubCategoryOf(parent: [Category](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Category.md)): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Returns true if this category is a direct sub-category of the provided
      category.


    **Parameters:**
    - parent - The parent category, must not be null.

    **Returns:**
    - True if this category is a direct sub-category of parent, false
              otherwise.



---

### isOnline()
- isOnline(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Returns the value indicating whether the catalog category is "currently
      online".  A category is currently online if its online flag equals true
      and the current site date is within the date range defined by the
      onlineFrom and onlineTo attributes.


    **Returns:**
    - true if the category is currently online, false otherwise.


---

### isRoot()
- isRoot(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Identifies if the category is the root category of its catalog.

    **Returns:**
    - 'true' if the category is the root category of its catalog,
      'false' otherwise.



---

### isSubCategoryOf(Category)
- isSubCategoryOf(ancestor: [Category](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Category.md)): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Returns true if this category is a sub-category of the provided category.
      This can be either a direct or an indirect sub-category.


    **Parameters:**
    - ancestor - The ancestor category, must not be null.

    **Returns:**
    - true if this category is a sub-category of ancestor, false
              otherwise.



---

### isTopLevel()
- isTopLevel(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Returns true if the category is a top level category, but not the root
      category.


    **Returns:**
    - True if the category is a direct sub-category of the root
              category, false otherwise.



---

### setDisplayMode(Number)
- setDisplayMode(displayMode: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): void
  - : Set the category's Variation Groups Display Mode.

    **Parameters:**
    - displayMode - The category's variation groups display mode which is either [DISPLAY_MODE_MERGED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Category.md#display_mode_merged) or             [DISPLAY_MODE_INDIVIDUAL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Category.md#display_mode_individual) or null if category is set to inherit the display mode.


---

### setSearchPlacement(Number)
- setSearchPlacement(placement: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): void
  - : Set the category's search placement.

    **Parameters:**
    - placement - The category's search placement.


---

### setSearchRank(Number)
- setSearchRank(rank: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): void
  - : Set the category's search rank.

    **Parameters:**
    - rank - The category's search rank.


---


