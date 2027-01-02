---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 815e41fd4116c428a7505a74679500529ed4946691e60e5e8040c3dac68503f8
title: Class ProductSearchModel
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.catalog.ProductSearchModel.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ec262d384b25bb38c4be9db9c071a2c8d167748ccc82931b3ecbfc559ba80e23
products:
  - B2C Commerce
---

# Class ProductSearchModel

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.catalog.SearchModel](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchModel.md)
    - [dw.catalog.ProductSearchModel](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md)

The class is the central interface to a product search result and a product
search refinement. It also provides utility methods to generate a search URL.



## Constant Summary

| Constant                                                                                                             | Description                                                                                                                                                                                                                    |
| -------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [CATEGORYID_PARAMETER](#categoryid_parameter): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "cgid"                                 | URL Parameter for the category ID                                                                                                                                                                                              |
| [INVENTORY_LIST_IDS_PARAMETER](#inventory_list_ids_parameter): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "ilids"                | URL Parameter for the inventory list IDs                                                                                                                                                                                       |
| [MAXIMUM_INVENTORY_LIST_IDS](#maximum_inventory_list_ids): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 10                         | The maximum number of inventory list IDs that can be passed to [setInventoryListIDs(List)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#setinventorylistidslist)                                                                           |
| [MAXIMUM_PRODUCT_IDS](#maximum_product_ids): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 30                                       | The maximum number of product IDs that can be passed to [setProductIDs(List)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#setproductidslist)                                                                                              |
| [MAXIMUM_STORE_INVENTORY_FILTER_VALUES](#maximum_store_inventory_filter_values): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 10   | The maximum number of store inventory values for a store inventory filter that can be passed to  [setStoreInventoryFilter(StoreInventoryFilter)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#setstoreinventoryfilterstoreinventoryfilter) |
| [PRICE_MAX_PARAMETER](#price_max_parameter): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "pmax"                                   | URL Parameter for the maximum price                                                                                                                                                                                            |
| [PRICE_MIN_PARAMETER](#price_min_parameter): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "pmin"                                   | URL Parameter for the minimum price                                                                                                                                                                                            |
| [PRODUCTID_PARAMETER](#productid_parameter): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "pid"                                    | URL Parameter for the product ID                                                                                                                                                                                               |
| [PROMOTIONID_PARAMETER](#promotionid_parameter): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "pmid"                               | URL Parameter for the promotion ID                                                                                                                                                                                             |
| [PROMOTION_PRODUCT_TYPE_ALL](#promotion_product_type_all): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "all"                      | constant indicating that all related products should be returned for the next product search by promotion ID                                                                                                                   |
| [PROMOTION_PRODUCT_TYPE_BONUS](#promotion_product_type_bonus): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "bonus"                | constant indicating that only bonus products should be returned for the next product search by promotion ID.                                                                                                                   |
| [PROMOTION_PRODUCT_TYPE_DISCOUNTED](#promotion_product_type_discounted): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "discounted" | constant indicating that only discounted products should be returned for the next product search by promotion ID                                                                                                               |
| [PROMOTION_PRODUCT_TYPE_PARAMETER](#promotion_product_type_parameter): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "pmpt"         | URL Parameter for the promotion product type                                                                                                                                                                                   |
| [PROMOTION_PRODUCT_TYPE_QUALIFYING](#promotion_product_type_qualifying): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "qualifying" | constant indicating that only qualifying products should be returned for the next product search by promotion ID                                                                                                               |
| [REFINE_NAME_PARAMETER_PREFIX](#refine_name_parameter_prefix): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "prefn"                | URL Parameter prefix for a refinement name                                                                                                                                                                                     |
| [REFINE_VALUE_PARAMETER_PREFIX](#refine_value_parameter_prefix): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "prefv"              | URL Parameter prefix for a refinement value                                                                                                                                                                                    |
| [SORTING_OPTION_PARAMETER](#sorting_option_parameter): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "sopt"                         | URL Parameter prefix for a sorting option                                                                                                                                                                                      |
| [SORTING_RULE_PARAMETER](#sorting_rule_parameter): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "srule"                            | URL Parameter prefix for a sorting rule                                                                                                                                                                                        |
| [SORT_BY_PARAMETER_PREFIX](#sort_by_parameter_prefix): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "psortb"                       | URL Parameter prefix for a refinement value                                                                                                                                                                                    |
| [SORT_DIRECTION_PARAMETER_PREFIX](#sort_direction_parameter_prefix): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "psortd"         | URL Parameter prefix for a refinement value                                                                                                                                                                                    |

## Property Summary

| Property                                                                                                                            | Description                                                                                                                                                                                                 |
| ----------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [category](#category): [Category](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Category.md) `(read-only)`                                                             | Returns the category object for the category id specified in the query.                                                                                                                                     |
| [categoryID](#categoryid): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)                                                                             | Returns the category id that was specified in the search query.                                                                                                                                             |
| [categorySearch](#categorysearch): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`                                                     | The method returns true, if this is a pure search for a category.                                                                                                                                           |
| [deepestCommonCategory](#deepestcommoncategory): [Category](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Category.md) `(read-only)`                                   | Returns the deepest common category of all products in the search result.                                                                                                                                   |
| [effectiveSearchMode](#effectivesearchmode): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`                                             | Returns the effective search mode that was used for the last search execution.                                                                                                                              |
| [effectiveSortingRule](#effectivesortingrule): [SortingRule](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SortingRule.md) `(read-only)`                               | Returns the sorting rule used to order the products in the results of this query,  or `null` if no search has been executed yet.                                                                            |
| [inventoryIDs](#inventoryids): [List](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.List.md) `(read-only)`                                                                | <p>  Returns a list of inventory IDs that were specified in the search query or an empty list if no inventory ID set.                                                                                       |
| [orderableProductsOnly](#orderableproductsonly): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)                                                     | Get the flag indicating whether unorderable products should be excluded  when the next call to getProducts() is made.                                                                                       |
| [pageMetaTags](#pagemetatags): [Array](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Array.md) `(read-only)`                                                             | Returns all page meta tags, defined for this instance for which content can be generated.                                                                                                                   |
| [personalizedSort](#personalizedsort): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`                                                 | The method indicates if the search result is ordered by a personalized sorting rule.                                                                                                                        |
| [priceMax](#pricemax): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)                                                                                 | Returns the maximum price by which the search result is refined.                                                                                                                                            |
| [priceMin](#pricemin): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)                                                                                 | Returns the minimum price by which the search result is refined.                                                                                                                                            |
| ~~[productID](#productid): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)~~                                                                           | Returns the product id that was specified in the search query.                                                                                                                                              |
| [productIDs](#productids): [List](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.List.md)                                                                                  | Returns a list of product IDs that were specified in the search query or an empty list if no product ID set.                                                                                                |
| [productSearchHits](#productsearchhits): [Iterator](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Iterator.md) `(read-only)`                                              | Returns the product search hits in the search result.                                                                                                                                                       |
| ~~[products](#products): [Iterator](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Iterator.md)~~ `(read-only)`                                                            | Returns all products in the search result.                                                                                                                                                                  |
| [promotionID](#promotionid): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)                                                                           | Returns the promotion id that was specified in the search query or null if no promotion id set.                                                                                                             |
| [promotionIDs](#promotionids): [List](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.List.md)                                                                              | Returns a list of promotion id's that were specified in the search query or an empty list if no promotion id set.                                                                                           |
| [promotionProductType](#promotionproducttype): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)                                                         | Returns the promotion product type specified in the search query.                                                                                                                                           |
| [recursiveCategorySearch](#recursivecategorysearch): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)                                                 | Get the flag that determines if the category search will  be recursive.                                                                                                                                     |
| [refinedByCategory](#refinedbycategory): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`                                               | The method returns true, if the search is refined by a category.                                                                                                                                            |
| [refinedByPrice](#refinedbyprice): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`                                                     | Identifies if this search has been refined by price.                                                                                                                                                        |
| [refinedByPromotion](#refinedbypromotion): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`                                             | Identifies if this search has been refined by promotion.                                                                                                                                                    |
| [refinedCategorySearch](#refinedcategorysearch): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`                                       | Identifies if this is a category search and is refined with further  criteria, like a brand refinement or an attribute refinement.                                                                          |
| [refinementCategory](#refinementcategory): [Category](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Category.md)                                                       | Returns the category used to determine possible refinements for the search.                                                                                                                                 |
| [refinements](#refinements): [ProductSearchRefinements](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchRefinements.md) `(read-only)`                       | Returns the ProductSearchRefinements associated with this search and filtered by session currency.                                                                                                          |
| [searchMode](#searchmode): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)                                                                             | Returns the search mode that was requested for the next search execution via [setSearchMode(String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#setsearchmodestring), or  `null` if no mode was explicitly requested. |
| [searchPhraseSuggestions](#searchphrasesuggestions): [SearchPhraseSuggestions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.suggest.SearchPhraseSuggestions.md) `(read-only)` | Returns search phrase suggestions for the current search phrase.                                                                                                                                            |
| [searchableImageUploadURL](#searchableimageuploadurl): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`                                   | This method returns the URL of the endpoint where the merchants should upload their image for visual search.                                                                                                |
| [sortingOptions](#sortingoptions): [List](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.List.md) `(read-only)`                                                            | Returns the sorting options applicable to this search, scoped to the search provider (semantic or lexical) that  actually served this query.                                                                |
| [sortingRule](#sortingrule): [SortingRule](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SortingRule.md)                                                               | Returns the sorting rule explicitly set on this model to be used  to order the products in the results of this query, or `null`  if no rule has been explicitly set.                                        |
| [storeInventoryFilter](#storeinventoryfilter): [StoreInventoryFilter](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.StoreInventoryFilter.md)                           | <p>  Returns the [StoreInventoryFilter](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.StoreInventoryFilter.md), which was specified for this search.                                                                                           |
| ~~[suggestedSearchPhrase](#suggestedsearchphrase): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)~~ `(read-only)`                                     | Returns the suggested search phrase with the highest accuracy provided  for the current search phrase.                                                                                                      |
| ~~[suggestedSearchPhrases](#suggestedsearchphrases): [List](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.List.md)~~ `(read-only)`                                        | Returns a list with up to 5 suggested search phrases provided for the  current search phrase.                                                                                                               |
| [trackingEmptySearchesEnabled](#trackingemptysearchesenabled): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`                         | The method indicates if no-hits search should be tracked for predictive intelligence use.                                                                                                                   |
| [visualSearch](#visualsearch): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`                                                         | The method returns true, if this is a visual search.                                                                                                                                                        |

## Constructor Summary

| Constructor                                 | Description                          |
| ------------------------------------------- | ------------------------------------ |
| [ProductSearchModel](#productsearchmodel)() | Constructs a new ProductSearchModel. |

## Method Summary

| Method                                                                                                                                                                               | Description                                                                                                                                                                                                          |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [addHitTypeRefinement](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#addhittyperefinementstring)([String...](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))                                                                 | Set the only search hit types to be included from the search.                                                                                                                                                        |
| [excludeHitType](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#excludehittypestring)([String...](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))                                                                             | Set the search hit types to be excluded from the search.                                                                                                                                                             |
| [getCategory](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#getcategory)()                                                                                                                        | Returns the category object for the category id specified in the query.                                                                                                                                              |
| [getCategoryID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#getcategoryid)()                                                                                                                    | Returns the category id that was specified in the search query.                                                                                                                                                      |
| [getDeepestCommonCategory](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#getdeepestcommoncategory)()                                                                                              | Returns the deepest common category of all products in the search result.                                                                                                                                            |
| [getEffectiveSearchMode](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#geteffectivesearchmode)()                                                                                                  | Returns the effective search mode that was used for the last search execution.                                                                                                                                       |
| [getEffectiveSortingRule](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#geteffectivesortingrule)()                                                                                                | Returns the sorting rule used to order the products in the results of this query,  or `null` if no search has been executed yet.                                                                                     |
| [getInventoryIDs](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#getinventoryids)()                                                                                                                | <p>  Returns a list of inventory IDs that were specified in the search query or an empty list if no inventory ID set.                                                                                                |
| [getOrderableProductsOnly](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#getorderableproductsonly)()                                                                                              | Get the flag indicating whether unorderable products should be excluded  when the next call to getProducts() is made.                                                                                                |
| [getPageMetaTag](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#getpagemetatagstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))                                                                                | Returns the page meta tag for the specified id.                                                                                                                                                                      |
| [getPageMetaTags](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#getpagemetatags)()                                                                                                                | Returns all page meta tags, defined for this instance for which content can be generated.                                                                                                                            |
| [getPriceMax](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#getpricemax)()                                                                                                                        | Returns the maximum price by which the search result is refined.                                                                                                                                                     |
| [getPriceMin](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#getpricemin)()                                                                                                                        | Returns the minimum price by which the search result is refined.                                                                                                                                                     |
| ~~[getProductID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#getproductid)()~~                                                                                                                  | Returns the product id that was specified in the search query.                                                                                                                                                       |
| [getProductIDs](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#getproductids)()                                                                                                                    | Returns a list of product IDs that were specified in the search query or an empty list if no product ID set.                                                                                                         |
| [getProductSearchHit](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#getproductsearchhitproduct)([Product](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md))                                                                 | Returns the underlying ProductSearchHit for a product, or null if no  ProductSearchHit found for this product.                                                                                                       |
| [getProductSearchHits](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#getproductsearchhits)()                                                                                                      | Returns the product search hits in the search result.                                                                                                                                                                |
| ~~[getProducts](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#getproducts)()~~                                                                                                                    | Returns all products in the search result.                                                                                                                                                                           |
| [getPromotionID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#getpromotionid)()                                                                                                                  | Returns the promotion id that was specified in the search query or null if no promotion id set.                                                                                                                      |
| [getPromotionIDs](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#getpromotionids)()                                                                                                                | Returns a list of promotion id's that were specified in the search query or an empty list if no promotion id set.                                                                                                    |
| [getPromotionProductType](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#getpromotionproducttype)()                                                                                                | Returns the promotion product type specified in the search query.                                                                                                                                                    |
| [getRefinementCategory](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#getrefinementcategory)()                                                                                                    | Returns the category used to determine possible refinements for the search.                                                                                                                                          |
| [getRefinements](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#getrefinements)()                                                                                                                  | Returns the ProductSearchRefinements associated with this search and filtered by session currency.                                                                                                                   |
| [getSearchMode](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#getsearchmode)()                                                                                                                    | Returns the search mode that was requested for the next search execution via [setSearchMode(String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#setsearchmodestring), or  `null` if no mode was explicitly requested.          |
| [getSearchPhraseSuggestions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#getsearchphrasesuggestions)()                                                                                          | Returns search phrase suggestions for the current search phrase.                                                                                                                                                     |
| [getSearchableImageUploadURL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#getsearchableimageuploadurl)()                                                                                        | This method returns the URL of the endpoint where the merchants should upload their image for visual search.                                                                                                         |
| [getSortingOptions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#getsortingoptions)()                                                                                                            | Returns the sorting options applicable to this search, scoped to the search provider (semantic or lexical) that  actually served this query.                                                                         |
| [getSortingRule](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#getsortingrule)()                                                                                                                  | Returns the sorting rule explicitly set on this model to be used  to order the products in the results of this query, or `null`  if no rule has been explicitly set.                                                 |
| [getStoreInventoryFilter](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#getstoreinventoryfilter)()                                                                                                | <p>  Returns the [StoreInventoryFilter](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.StoreInventoryFilter.md), which was specified for this search.                                                                                                    |
| ~~[getSuggestedSearchPhrase](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#getsuggestedsearchphrase)()~~                                                                                          | Returns the suggested search phrase with the highest accuracy provided  for the current search phrase.                                                                                                               |
| ~~[getSuggestedSearchPhrases](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#getsuggestedsearchphrases)()~~                                                                                        | Returns a list with up to 5 suggested search phrases provided for the  current search phrase.                                                                                                                        |
| [isCategorySearch](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#iscategorysearch)()                                                                                                              | The method returns true, if this is a pure search for a category.                                                                                                                                                    |
| [isPersonalizedSort](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#ispersonalizedsort)()                                                                                                          | The method indicates if the search result is ordered by a personalized sorting rule.                                                                                                                                 |
| [isRecursiveCategorySearch](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#isrecursivecategorysearch)()                                                                                            | Get the flag that determines if the category search will  be recursive.                                                                                                                                              |
| [isRefinedByCategory](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#isrefinedbycategory)()                                                                                                        | The method returns true, if the search is refined by a category.                                                                                                                                                     |
| [isRefinedByPrice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#isrefinedbyprice)()                                                                                                              | Identifies if this search has been refined by price.                                                                                                                                                                 |
| [isRefinedByPriceRange](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#isrefinedbypricerangenumber-number)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md))                             | Identifies if this search has been refined by the given price range.                                                                                                                                                 |
| [isRefinedByPromotion](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#isrefinedbypromotion)()                                                                                                      | Identifies if this search has been refined by promotion.                                                                                                                                                             |
| [isRefinedByPromotion](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#isrefinedbypromotionstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))                                                                    | Identifies if this search has been refined by a given promotion.                                                                                                                                                     |
| [isRefinedCategorySearch](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#isrefinedcategorysearch)()                                                                                                | Identifies if this is a category search and is refined with further  criteria, like a brand refinement or an attribute refinement.                                                                                   |
| [isTrackingEmptySearchesEnabled](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#istrackingemptysearchesenabled)()                                                                                  | The method indicates if no-hits search should be tracked for predictive intelligence use.                                                                                                                            |
| [isVisualSearch](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#isvisualsearch)()                                                                                                                  | The method returns true, if this is a visual search.                                                                                                                                                                 |
| [search](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#search)()                                                                                                                                  | Execute the search based on the configured search term, category and filter conditions (price, attribute,  promotion, product type) and return the execution status.                                                 |
| [setCategoryID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#setcategoryidstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))                                                                                  | Specifies the category id used for the search query.                                                                                                                                                                 |
| [setEnableTrackingEmptySearches](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#setenabletrackingemptysearchesboolean)([Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md))                                             | Set a flag indicating whether no-hits search should be tracked for predictive intelligence use.                                                                                                                      |
| [setInventoryListIDs](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#setinventorylistidslist)([List](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.List.md))                                                                             | <p>  Specifies multiple inventory list IDs used for the search query.                                                                                                                                                |
| [setOrderableProductsOnly](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#setorderableproductsonlyboolean)([Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md))                                                         | Set a flag indicating whether unorderable products should be excluded  when the next call to getProducts() is made.                                                                                                  |
| [setPageSize](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#setpagesizenumber)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md))                                                                                      | Specifies the maximum number of hits to be returned from the search result.                                                                                                                                          |
| [setPriceMax](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#setpricemaxnumber)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md))                                                                                      | Sets the maximum price by which the search result is to be refined.                                                                                                                                                  |
| [setPriceMin](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#setpriceminnumber)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md))                                                                                      | Sets the minimum price by which the search result is to be refined.                                                                                                                                                  |
| ~~[setProductID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#setproductidstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))~~                                                                                | Specifies the product id used for the search query.                                                                                                                                                                  |
| [setProductIDs](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#setproductidslist)([List](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.List.md))                                                                                         | Specifies multiple product IDs used for the search query.                                                                                                                                                            |
| [setPromotionID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#setpromotionidstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))                                                                                | Specifies the promotion id used for the search query.                                                                                                                                                                |
| [setPromotionIDs](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#setpromotionidslist)([List](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.List.md))                                                                                     | Specifies multiple promotion id's used for the search query.                                                                                                                                                         |
| [setPromotionProductType](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#setpromotionproducttypestring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))                                                              | Specifies the promotion product type used for the search query.                                                                                                                                                      |
| [setRecursiveCategorySearch](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#setrecursivecategorysearchboolean)([Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md))                                                     | Set a flag to indicate if the search in category should be recursive.                                                                                                                                                |
| [setRefinementCategory](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#setrefinementcategorycategory)([Category](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Category.md))                                                          | Sets an explicit category to be used when determining refinements.                                                                                                                                                   |
| [setSearchMode](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#setsearchmodestring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))                                                                                  | Sets the search mode for the next search execution.                                                                                                                                                                  |
| [setSearchableImageID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#setsearchableimageidstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))                                                                    | An image ID can be retrieved by uploading an image with a multipart/form-data POST  request to 'https://api.cquotient.com/v3/image/search/upload/{siteID}'.                                                          |
| ~~[setSortingCondition](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#setsortingconditionstring-number)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md))~~                             | Sets or removes a sorting condition for the specified attribute.                                                                                                                                                     |
| [setSortingOption](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#setsortingoptionsortingoption)([SortingOption](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SortingOption.md))                                                     | Sets the sorting option to be used to order the products in the results of this query.                                                                                                                               |
| [setSortingRule](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#setsortingrulesortingrule)([SortingRule](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SortingRule.md))                                                               | Sets the sorting rule to be used to order the products in the  results of this query.                                                                                                                                |
| [setStart](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#setstartnumber)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md))                                                                                            | Specifies the zero-based offset into the search result at which the first returned hit starts.                                                                                                                       |
| [setStoreInventoryFilter](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#setstoreinventoryfilterstoreinventoryfilter)([StoreInventoryFilter](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.StoreInventoryFilter.md))                  | <p>  Filters the search result by one or more inventory list IDs provided by the class [StoreInventoryFilter](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.StoreInventoryFilter.md)  which supports a semantic URL parameter like zip, city, store ... |
| static [urlForCategory](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#urlforcategoryurl-string)([URL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URL.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))                                               | Constructs a URL that you can use to execute a query for a specific  Category.                                                                                                                                       |
| static [urlForCategory](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#urlforcategorystring-string)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))                                    | Constructs a URL that you can use to execute a query for a specific  Category.                                                                                                                                       |
| static [urlForProduct](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#urlforproducturl-string-string)([URL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URL.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))            | Constructs a URL that you can use to execute a query for a specific  Product.                                                                                                                                        |
| static [urlForProduct](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#urlforproductstring-string-string)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Constructs a URL that you can use to execute a query for a specific  Product.                                                                                                                                        |
| static [urlForRefine](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#urlforrefineurl-string-string)([URL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URL.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))              | Constructs a URL that you can use to execute a query for a specific  attribute name-value pair.                                                                                                                      |
| static [urlForRefine](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#urlforrefinestring-string-string)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))   | Constructs a URL that you can use to execute a query for a specific  attribute name-value pair.                                                                                                                      |
| [urlRefineCategory](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#urlrefinecategoryurl-string)([URL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URL.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))                                                | Constructs a URL that you can use to re-execute the query with a  category refinement.                                                                                                                               |
| [urlRefineCategory](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#urlrefinecategorystring-string)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))                                     | Constructs a URL that you can use to re-execute the query with a  category refinement.                                                                                                                               |
| [urlRefinePrice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#urlrefinepriceurl-number-number)([URL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URL.md), [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md))                 | Constructs a URL that you can use to re-execute the query with an  additional price filter.                                                                                                                          |
| [urlRefinePrice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#urlrefinepricestring-number-number)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md))      | Constructs a URL that you can use to re-execute the query with an  additional price filter.                                                                                                                          |
| [urlRefinePromotion](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#urlrefinepromotionurl-string)([URL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URL.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))                                              | Constructs a URL that you can use to re-execute the query with a promotion refinement.                                                                                                                               |
| [urlRefinePromotion](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#urlrefinepromotionstring-string)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))                                   | Constructs a URL that you can use to re-execute the query with a promotion refinement.                                                                                                                               |
| [urlRelaxCategory](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#urlrelaxcategoryurl)([URL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URL.md))                                                                                       | Constructs a URL that you can use to re-execute the query without any  category refinement.                                                                                                                          |
| [urlRelaxCategory](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#urlrelaxcategorystring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))                                                                            | Constructs a URL that you can use to re-execute the query without any  category refinement.                                                                                                                          |
| [urlRelaxPrice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#urlrelaxpriceurl)([URL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URL.md))                                                                                             | Constructs a URL that you can use to would re-execute the query with no  price filter.                                                                                                                               |
| [urlRelaxPrice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#urlrelaxpricestring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))                                                                                  | Constructs a URL that you can use to re-execute the query with no price  filter.                                                                                                                                     |
| [urlRelaxPromotion](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#urlrelaxpromotionurl)([URL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URL.md))                                                                                     | Constructs a URL that you can use to re-execute the query without any promotion refinement.                                                                                                                          |
| [urlRelaxPromotion](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#urlrelaxpromotionstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))                                                                          | Constructs a URL that you can use to re-execute the query without any promotion refinement.                                                                                                                          |
| [urlSortingOption](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#urlsortingoptionurl-sortingoption)([URL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URL.md), [SortingOption](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SortingOption.md))                           | Constructs a URL that you can use to re-execute the query but sort  the results by the given storefront sorting option.                                                                                              |
| [urlSortingOption](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#urlsortingoptionstring-sortingoption)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [SortingOption](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SortingOption.md))                | Constructs a URL that you can use to re-execute the query but sort the  results by the given storefront sorting option.                                                                                              |
| [urlSortingRule](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#urlsortingruleurl-sortingrule)([URL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URL.md), [SortingRule](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SortingRule.md))                                     | Constructs a URL that you can use to re-execute the query but sort  the results by the given rule.                                                                                                                   |
| [urlSortingRule](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#urlsortingrulestring-sortingrule)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [SortingRule](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SortingRule.md))                          | Constructs a URL that you can use to re-execute the query but sort the  results by the given rule.                                                                                                                   |

### Methods inherited from class SearchModel

[addRefinementValues](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchModel.md#addrefinementvaluesstring-string), [canRelax](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchModel.md#canrelax), [getCount](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchModel.md#getcount), [getRefinementMaxValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchModel.md#getrefinementmaxvaluestring), [getRefinementMinValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchModel.md#getrefinementminvaluestring), [getRefinementValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchModel.md#getrefinementvaluestring), [getRefinementValues](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchModel.md#getrefinementvaluesstring), [getSearchPhrase](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchModel.md#getsearchphrase), [getSearchRedirect](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchModel.md#getsearchredirectstring), [getSortingCondition](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchModel.md#getsortingconditionstring), [isEmptyQuery](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchModel.md#isemptyquery), [isRefinedByAttribute](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchModel.md#isrefinedbyattribute), [isRefinedByAttribute](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchModel.md#isrefinedbyattributestring), [isRefinedByAttributeValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchModel.md#isrefinedbyattributevaluestring-string), [isRefinedSearch](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchModel.md#isrefinedsearch), [isRefinementByValueRange](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchModel.md#isrefinementbyvaluerangestring), [isRefinementByValueRange](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchModel.md#isrefinementbyvaluerangestring-string-string), [removeRefinementValues](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchModel.md#removerefinementvaluesstring-string), [search](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchModel.md#search), [setRefinementValueRange](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchModel.md#setrefinementvaluerangestring-string-string), [setRefinementValues](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchModel.md#setrefinementvaluesstring-string), [setSearchPhrase](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchModel.md#setsearchphrasestring), [setSortingCondition](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchModel.md#setsortingconditionstring-number), [url](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchModel.md#urlurl), [url](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchModel.md#urlstring), [urlDefaultSort](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchModel.md#urldefaultsorturl), [urlDefaultSort](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchModel.md#urldefaultsortstring), [urlRefineAttribute](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchModel.md#urlrefineattributeurl-string-string), [urlRefineAttribute](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchModel.md#urlrefineattributestring-string-string), [urlRefineAttributeValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchModel.md#urlrefineattributevalueurl-string-string), [urlRefineAttributeValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchModel.md#urlrefineattributevaluestring-string-string), [urlRefineAttributeValueRange](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchModel.md#urlrefineattributevaluerangestring-string-string-string), [urlRelaxAttribute](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchModel.md#urlrelaxattributeurl-string), [urlRelaxAttribute](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchModel.md#urlrelaxattributestring-string), [urlRelaxAttributeValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchModel.md#urlrelaxattributevalueurl-string-string), [urlRelaxAttributeValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchModel.md#urlrelaxattributevaluestring-string-string), [urlSort](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchModel.md#urlsorturl-string-number), [urlSort](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchModel.md#urlsortstring-string-number)
### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Constant Details

### CATEGORYID_PARAMETER

- CATEGORYID_PARAMETER: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "cgid"
  - : URL Parameter for the category ID


---

### INVENTORY_LIST_IDS_PARAMETER

- INVENTORY_LIST_IDS_PARAMETER: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "ilids"
  - : URL Parameter for the inventory list IDs


---

### MAXIMUM_INVENTORY_LIST_IDS

- MAXIMUM_INVENTORY_LIST_IDS: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 10
  - : The maximum number of inventory list IDs that can be passed to [setInventoryListIDs(List)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#setinventorylistidslist)


---

### MAXIMUM_PRODUCT_IDS

- MAXIMUM_PRODUCT_IDS: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 30
  - : The maximum number of product IDs that can be passed to [setProductIDs(List)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#setproductidslist)


---

### MAXIMUM_STORE_INVENTORY_FILTER_VALUES

- MAXIMUM_STORE_INVENTORY_FILTER_VALUES: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 10
  - : The maximum number of store inventory values for a store inventory filter that can be passed to
      [setStoreInventoryFilter(StoreInventoryFilter)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#setstoreinventoryfilterstoreinventoryfilter)



---

### PRICE_MAX_PARAMETER

- PRICE_MAX_PARAMETER: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "pmax"
  - : URL Parameter for the maximum price


---

### PRICE_MIN_PARAMETER

- PRICE_MIN_PARAMETER: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "pmin"
  - : URL Parameter for the minimum price


---

### PRODUCTID_PARAMETER

- PRODUCTID_PARAMETER: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "pid"
  - : URL Parameter for the product ID


---

### PROMOTIONID_PARAMETER

- PROMOTIONID_PARAMETER: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "pmid"
  - : URL Parameter for the promotion ID


---

### PROMOTION_PRODUCT_TYPE_ALL

- PROMOTION_PRODUCT_TYPE_ALL: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "all"
  - : constant indicating that all related products should be returned for the next product search by promotion ID


---

### PROMOTION_PRODUCT_TYPE_BONUS

- PROMOTION_PRODUCT_TYPE_BONUS: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "bonus"
  - : constant indicating that only bonus products should be returned for the next product search by promotion ID. This
      constant should be set using [setPromotionProductType(String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#setpromotionproducttypestring) when using the search model to find the
      available list of bonus products for a Choice of Bonus Product (Rule) promotion, along with
      [setPromotionID(String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#setpromotionidstring).



---

### PROMOTION_PRODUCT_TYPE_DISCOUNTED

- PROMOTION_PRODUCT_TYPE_DISCOUNTED: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "discounted"
  - : constant indicating that only discounted products should be returned for the next product search by promotion ID


---

### PROMOTION_PRODUCT_TYPE_PARAMETER

- PROMOTION_PRODUCT_TYPE_PARAMETER: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "pmpt"
  - : URL Parameter for the promotion product type


---

### PROMOTION_PRODUCT_TYPE_QUALIFYING

- PROMOTION_PRODUCT_TYPE_QUALIFYING: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "qualifying"
  - : constant indicating that only qualifying products should be returned for the next product search by promotion ID


---

### REFINE_NAME_PARAMETER_PREFIX

- REFINE_NAME_PARAMETER_PREFIX: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "prefn"
  - : URL Parameter prefix for a refinement name


---

### REFINE_VALUE_PARAMETER_PREFIX

- REFINE_VALUE_PARAMETER_PREFIX: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "prefv"
  - : URL Parameter prefix for a refinement value


---

### SORTING_OPTION_PARAMETER

- SORTING_OPTION_PARAMETER: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "sopt"
  - : URL Parameter prefix for a sorting option


---

### SORTING_RULE_PARAMETER

- SORTING_RULE_PARAMETER: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "srule"
  - : URL Parameter prefix for a sorting rule


---

### SORT_BY_PARAMETER_PREFIX

- SORT_BY_PARAMETER_PREFIX: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "psortb"
  - : URL Parameter prefix for a refinement value


---

### SORT_DIRECTION_PARAMETER_PREFIX

- SORT_DIRECTION_PARAMETER_PREFIX: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "psortd"
  - : URL Parameter prefix for a refinement value


---

## Property Details

### category
- category: [Category](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Category.md) `(read-only)`
  - : Returns the category object for the category id specified in the query.
      If a category with that id doesn't exist or if the category is offline
      this method returns null.



---

### categoryID
- categoryID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the category id that was specified in the search query.


---

### categorySearch
- categorySearch: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : The method returns true, if this is a pure search for a category. The
      method checks, that a category ID is specified and no search phrase is
      specified.



---

### deepestCommonCategory
- deepestCommonCategory: [Category](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Category.md) `(read-only)`
  - : Returns the deepest common category of all products in the search result.
      In case of an empty search result the method returns the root category.



---

### effectiveSearchMode
- effectiveSearchMode: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the effective search mode that was used for the last search execution. This reflects the actual matching
      approach that ran, which may differ from the requested mode if a fallback occurred. Returns `null` before
      [search()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#search) has been called.



---

### effectiveSortingRule
- effectiveSortingRule: [SortingRule](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SortingRule.md) `(read-only)`
  - : Returns the sorting rule used to order the products in the results of this query,
      or `null` if no search has been executed yet.
      
      In contrast to [getSortingRule()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#getsortingrule), this method respects explicit sorting rules and sorting options and rules determined implicitly
      based on the refinement category, keyword sorting rule assignment, etc.



---

### inventoryIDs
- inventoryIDs: [List](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.List.md) `(read-only)`
  - : 
      
      Returns a list of inventory IDs that were specified in the search query or an empty list if no inventory ID set.



---

### orderableProductsOnly
- orderableProductsOnly: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Get the flag indicating whether unorderable products should be excluded
      when the next call to getProducts() is made. If this value has not been
      previously set, then the value returned will be based on the value of the
      search preference.



---

### pageMetaTags
- pageMetaTags: [Array](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Array.md) `(read-only)`
  - : Returns all page meta tags, defined for this instance for which content can be generated.
      
      
      The meta tag content is generated based on the product listing page meta tag context and rules.
      The rules are obtained from the current category context or inherited from the parent category,
      up to the root category.



---

### personalizedSort
- personalizedSort: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : The method indicates if the search result is ordered by a personalized sorting rule.


---

### priceMax
- priceMax: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the maximum price by which the search result is refined.


---

### priceMin
- priceMin: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the minimum price by which the search result is refined.


---

### productID
- ~~productID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)~~
  - : Returns the product id that was specified in the search query.

    **Deprecated:**
**warning:** Please use [getProductIDs()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#getproductids) instead

---

### productIDs
- productIDs: [List](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.List.md)
  - : Returns a list of product IDs that were specified in the search query or an empty list if no product ID set.


---

### productSearchHits
- productSearchHits: [Iterator](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Iterator.md) `(read-only)`
  - : Returns the product search hits in the search result. 
      
      Note that method does also return search hits representing products that
      were removed or went offline since the last index update, i.e. you must
      implement appropriate checks before accessing the product related to the
      search hit instance (see [ProductSearchHit.getProduct()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#getproduct))


    **See Also:**
    - [getProducts()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#getproducts)


---

### products
- ~~products: [Iterator](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Iterator.md)~~ `(read-only)`
  - : Returns all products in the search result. 
      
      Note that products that were removed or went offline since the last index
      update are not included in the returned set.


    **See Also:**
    - [getProductSearchHits()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#getproductsearchhits)

    **Deprecated:**
**warning:** This method should not be used because loading Products for each result of a product search is
            extremely expensive performance-wise. Please use [getProductSearchHits()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#getproductsearchhits) to iterate
            ProductSearchHits instead.

---

### promotionID
- promotionID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the promotion id that was specified in the search query or null if no promotion id set. If multiple
      promotion id's specified the method returns only the first id. See [setPromotionIDs(List)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#setpromotionidslist) and
      [getPromotionIDs()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#getpromotionids).



---

### promotionIDs
- promotionIDs: [List](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.List.md)
  - : Returns a list of promotion id's that were specified in the search query or an empty list if no promotion id set.


---

### promotionProductType
- promotionProductType: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the promotion product type specified in the search query.


---

### recursiveCategorySearch
- recursiveCategorySearch: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Get the flag that determines if the category search will
      be recursive.



---

### refinedByCategory
- refinedByCategory: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : The method returns true, if the search is refined by a category.
      The method checks, that a category ID is specified.



---

### refinedByPrice
- refinedByPrice: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : Identifies if this search has been refined by price.


---

### refinedByPromotion
- refinedByPromotion: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : Identifies if this search has been refined by promotion.


---

### refinedCategorySearch
- refinedCategorySearch: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : Identifies if this is a category search and is refined with further
      criteria, like a brand refinement or an attribute refinement.



---

### refinementCategory
- refinementCategory: [Category](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Category.md)
  - : Returns the category used to determine possible refinements for the search.
      If an explicit category was set for this purpose using [setRefinementCategory(Category)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#setrefinementcategorycategory), it is returned.
      Otherwise, the deepest common category of all search results will be returned.



---

### refinements
- refinements: [ProductSearchRefinements](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchRefinements.md) `(read-only)`
  - : Returns the ProductSearchRefinements associated with this search and filtered by session currency.
      If an explicit category was set for this purpose using [setRefinementCategory(Category)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#setrefinementcategorycategory), it will be used to determine the refinements.
      Otherwise, the refinements are determined based on the deepest common category of all products in the search result.
      Hint: If you want to use the same refinements for all searches, consider defining them in one category (usually root) and using [setRefinementCategory(Category)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#setrefinementcategorycategory) to avoid unnecessary calculation of the deepest common category.



---

### searchMode
- searchMode: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the search mode that was requested for the next search execution via [setSearchMode(String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#setsearchmodestring), or
      `null` if no mode was explicitly requested. This reflects the caller's requested preference, not the mode
      that actually ran — the requested mode is non-authoritative and `"semantic"` may still be demoted to
      `"lexical"` by the search router. Use [getEffectiveSearchMode()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#geteffectivesearchmode) to obtain the mode that was
      actually used after [search()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#search).



---

### searchPhraseSuggestions
- searchPhraseSuggestions: [SearchPhraseSuggestions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.suggest.SearchPhraseSuggestions.md) `(read-only)`
  - : Returns search phrase suggestions for the current search phrase.
      Search phrase suggestions may contain alternative search phrases as well
      as lists of corrected and completed search terms.



---

### searchableImageUploadURL
- searchableImageUploadURL: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : This method returns the URL of the endpoint where the merchants should upload their image for visual search.


---

### sortingOptions
- sortingOptions: [List](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.List.md) `(read-only)`
  - : Returns the sorting options applicable to this search, scoped to the search provider (semantic or lexical) that
      actually served this query. Call this after [search()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#search) for the most accurate result; before execution it
      reflects the default (lexical) provider.



---

### sortingRule
- sortingRule: [SortingRule](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SortingRule.md)
  - : Returns the sorting rule explicitly set on this model to be used
      to order the products in the results of this query, or `null`
      if no rule has been explicitly set.
      
      This method does not return the sorting rule that will be used implicitly
      based on the context of the search, such as the refinement category.



---

### storeInventoryFilter
- storeInventoryFilter: [StoreInventoryFilter](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.StoreInventoryFilter.md)
  - : 
      
      Returns the [StoreInventoryFilter](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.StoreInventoryFilter.md), which was specified for this search.



---

### suggestedSearchPhrase
- ~~suggestedSearchPhrase: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)~~ `(read-only)`
  - : Returns the suggested search phrase with the highest accuracy provided
      for the current search phrase.


    **Deprecated:**
**warning:** Please use [getSearchPhraseSuggestions()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#getsearchphrasesuggestions) instead

---

### suggestedSearchPhrases
- ~~suggestedSearchPhrases: [List](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.List.md)~~ `(read-only)`
  - : Returns a list with up to 5 suggested search phrases provided for the
      current search phrase. It is possible that less than 5 suggestions
      or even no suggestions are returned.


    **Deprecated:**
**warning:** Please use [getSearchPhraseSuggestions()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#getsearchphrasesuggestions) instead

---

### trackingEmptySearchesEnabled
- trackingEmptySearchesEnabled: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : The method indicates if no-hits search should be tracked for predictive intelligence use.


---

### visualSearch
- visualSearch: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : The method returns true, if this is a visual search. The
      method checks that a image UUID is specified.



---

## Constructor Details

### ProductSearchModel()
- ProductSearchModel()
  - : Constructs a new ProductSearchModel.


---

## Method Details

### addHitTypeRefinement(String...)
- addHitTypeRefinement(types: [String...](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Set the only search hit types to be included from the search. Values accepted are the 'hit type' constants
      exposed in the [ProductSearchHit](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md) class. Overwrites any hit type refinements set from prior calls to
      addHitTypeRefinement(String...) or excludeHitType(String...).


    **Parameters:**
    - types - to be included.


---

### excludeHitType(String...)
- excludeHitType(types: [String...](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Set the search hit types to be excluded from the search. Values accepted are the 'hit type' constants exposed in
      the [ProductSearchHit](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md) class. Overwrites any hit type refinements set from prior calls to
      addHitTypeRefinement(String...) or excludeHitType(String...).


    **Parameters:**
    - types - to be excluded.


---

### getCategory()
- getCategory(): [Category](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Category.md)
  - : Returns the category object for the category id specified in the query.
      If a category with that id doesn't exist or if the category is offline
      this method returns null.


    **Returns:**
    - the category object for the category id specified in the query.


---

### getCategoryID()
- getCategoryID(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the category id that was specified in the search query.

    **Returns:**
    - the category id that was specified in the search query.


---

### getDeepestCommonCategory()
- getDeepestCommonCategory(): [Category](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Category.md)
  - : Returns the deepest common category of all products in the search result.
      In case of an empty search result the method returns the root category.


    **Returns:**
    - the deepest common category of all products in the search result of this search model or root for an empty search result.


---

### getEffectiveSearchMode()
- getEffectiveSearchMode(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the effective search mode that was used for the last search execution. This reflects the actual matching
      approach that ran, which may differ from the requested mode if a fallback occurred. Returns `null` before
      [search()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#search) has been called.


    **Returns:**
    - `"semantic"` if the query ran against the external search provider, `"lexical"` if it ran
              against the native search, or `null` if no search has been executed yet



---

### getEffectiveSortingRule()
- getEffectiveSortingRule(): [SortingRule](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SortingRule.md)
  - : Returns the sorting rule used to order the products in the results of this query,
      or `null` if no search has been executed yet.
      
      In contrast to [getSortingRule()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#getsortingrule), this method respects explicit sorting rules and sorting options and rules determined implicitly
      based on the refinement category, keyword sorting rule assignment, etc.


    **Returns:**
    - a SortingRule or null.


---

### getInventoryIDs()
- getInventoryIDs(): [List](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.List.md)
  - : 
      
      Returns a list of inventory IDs that were specified in the search query or an empty list if no inventory ID set.


    **Returns:**
    - the list of inventory IDs that were specified in the search query or an empty list if no
                      inventory ID set.



---

### getOrderableProductsOnly()
- getOrderableProductsOnly(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Get the flag indicating whether unorderable products should be excluded
      when the next call to getProducts() is made. If this value has not been
      previously set, then the value returned will be based on the value of the
      search preference.


    **Returns:**
    - true if unorderable products should be excluded from product
              search results, false otherwise.



---

### getPageMetaTag(String)
- getPageMetaTag(id: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [PageMetaTag](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.PageMetaTag.md)
  - : Returns the page meta tag for the specified id.
      
      
      The meta tag content is generated based on the product listing page meta tag context and rule.
      The rule is obtained from the current category context or inherited from the parent category,
      up to the root category.
      
      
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
      
      
      The meta tag content is generated based on the product listing page meta tag context and rules.
      The rules are obtained from the current category context or inherited from the parent category,
      up to the root category.


    **Returns:**
    - page meta tags defined for this instance, containing content generated based on rules


---

### getPriceMax()
- getPriceMax(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the maximum price by which the search result is refined.

    **Returns:**
    - the maximum price by which the search result is refined.


---

### getPriceMin()
- getPriceMin(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the minimum price by which the search result is refined.

    **Returns:**
    - the minimum price by which the search result is refined.


---

### getProductID()
- ~~getProductID(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)~~
  - : Returns the product id that was specified in the search query.

    **Returns:**
    - the product id that was specified in the search.

    **Deprecated:**
**warning:** Please use [getProductIDs()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#getproductids) instead

---

### getProductIDs()
- getProductIDs(): [List](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.List.md)
  - : Returns a list of product IDs that were specified in the search query or an empty list if no product ID set.

    **Returns:**
    - the list of product IDs that were specified in the search query or an empty list if no product ID set.


---

### getProductSearchHit(Product)
- getProductSearchHit(product: [Product](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md)): [ProductSearchHit](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md)
  - : Returns the underlying ProductSearchHit for a product, or null if no
      ProductSearchHit found for this product.


    **Parameters:**
    - product - the product to find the underlying ProductSearchHit

    **Returns:**
    - the underlying ProductSearchHit for a product, or null if no
              ProductSearchHit found for this product.



---

### getProductSearchHits()
- getProductSearchHits(): [Iterator](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Iterator.md)
  - : Returns the product search hits in the search result. 
      
      Note that method does also return search hits representing products that
      were removed or went offline since the last index update, i.e. you must
      implement appropriate checks before accessing the product related to the
      search hit instance (see [ProductSearchHit.getProduct()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#getproduct))


    **Returns:**
    - Products hits in search result

    **See Also:**
    - [getProducts()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#getproducts)


---

### getProducts()
- ~~getProducts(): [Iterator](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Iterator.md)~~
  - : Returns all products in the search result. 
      
      Note that products that were removed or went offline since the last index
      update are not included in the returned set.


    **Returns:**
    - Products in search result

    **See Also:**
    - [getProductSearchHits()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#getproductsearchhits)

    **Deprecated:**
**warning:** This method should not be used because loading Products for each result of a product search is
            extremely expensive performance-wise. Please use [getProductSearchHits()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#getproductsearchhits) to iterate
            ProductSearchHits instead.

---

### getPromotionID()
- getPromotionID(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the promotion id that was specified in the search query or null if no promotion id set. If multiple
      promotion id's specified the method returns only the first id. See [setPromotionIDs(List)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#setpromotionidslist) and
      [getPromotionIDs()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#getpromotionids).


    **Returns:**
    - the promotion id that was specified in the search query or null if no promotion id set.


---

### getPromotionIDs()
- getPromotionIDs(): [List](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.List.md)
  - : Returns a list of promotion id's that were specified in the search query or an empty list if no promotion id set.

    **Returns:**
    - the list of promotion id's that was specified in the search query or an empty list if no promotion id set.


---

### getPromotionProductType()
- getPromotionProductType(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the promotion product type specified in the search query.

    **Returns:**
    - the promotion product type that was specified in the search
              query.



---

### getRefinementCategory()
- getRefinementCategory(): [Category](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Category.md)
  - : Returns the category used to determine possible refinements for the search.
      If an explicit category was set for this purpose using [setRefinementCategory(Category)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#setrefinementcategorycategory), it is returned.
      Otherwise, the deepest common category of all search results will be returned.


    **Returns:**
    - the category used to determine refinements.


---

### getRefinements()
- getRefinements(): [ProductSearchRefinements](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchRefinements.md)
  - : Returns the ProductSearchRefinements associated with this search and filtered by session currency.
      If an explicit category was set for this purpose using [setRefinementCategory(Category)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#setrefinementcategorycategory), it will be used to determine the refinements.
      Otherwise, the refinements are determined based on the deepest common category of all products in the search result.
      Hint: If you want to use the same refinements for all searches, consider defining them in one category (usually root) and using [setRefinementCategory(Category)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#setrefinementcategorycategory) to avoid unnecessary calculation of the deepest common category.


    **Returns:**
    - the ProductSearchRefinements associated with this search.


---

### getSearchMode()
- getSearchMode(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the search mode that was requested for the next search execution via [setSearchMode(String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#setsearchmodestring), or
      `null` if no mode was explicitly requested. This reflects the caller's requested preference, not the mode
      that actually ran — the requested mode is non-authoritative and `"semantic"` may still be demoted to
      `"lexical"` by the search router. Use [getEffectiveSearchMode()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#geteffectivesearchmode) to obtain the mode that was
      actually used after [search()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#search).


    **Returns:**
    - `"semantic"` or `"lexical"` if a mode was requested, or `null` if no mode was requested


---

### getSearchPhraseSuggestions()
- getSearchPhraseSuggestions(): [SearchPhraseSuggestions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.suggest.SearchPhraseSuggestions.md)
  - : Returns search phrase suggestions for the current search phrase.
      Search phrase suggestions may contain alternative search phrases as well
      as lists of corrected and completed search terms.


    **Returns:**
    - search phrase suggestions for the current search phrase


---

### getSearchableImageUploadURL()
- getSearchableImageUploadURL(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : This method returns the URL of the endpoint where the merchants should upload their image for visual search.

    **Returns:**
    - returns the URL where the merchants should upload their image.

    **Throws:**
    - RuntimeException - 


---

### getSortingOptions()
- getSortingOptions(): [List](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.List.md)
  - : Returns the sorting options applicable to this search, scoped to the search provider (semantic or lexical) that
      actually served this query. Call this after [search()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#search) for the most accurate result; before execution it
      reflects the default (lexical) provider.


    **Returns:**
    - a list of sorting options applicable to this search.


---

### getSortingRule()
- getSortingRule(): [SortingRule](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SortingRule.md)
  - : Returns the sorting rule explicitly set on this model to be used
      to order the products in the results of this query, or `null`
      if no rule has been explicitly set.
      
      This method does not return the sorting rule that will be used implicitly
      based on the context of the search, such as the refinement category.


    **Returns:**
    - a SortingRule or null.


---

### getStoreInventoryFilter()
- getStoreInventoryFilter(): [StoreInventoryFilter](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.StoreInventoryFilter.md)
  - : 
      
      Returns the [StoreInventoryFilter](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.StoreInventoryFilter.md), which was specified for this search.


    **Returns:**
    - the [StoreInventoryFilter](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.StoreInventoryFilter.md), which was specified for this search.


---

### getSuggestedSearchPhrase()
- ~~getSuggestedSearchPhrase(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)~~
  - : Returns the suggested search phrase with the highest accuracy provided
      for the current search phrase.


    **Returns:**
    - the suggested search phrase.

    **Deprecated:**
**warning:** Please use [getSearchPhraseSuggestions()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#getsearchphrasesuggestions) instead

---

### getSuggestedSearchPhrases()
- ~~getSuggestedSearchPhrases(): [List](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.List.md)~~
  - : Returns a list with up to 5 suggested search phrases provided for the
      current search phrase. It is possible that less than 5 suggestions
      or even no suggestions are returned.


    **Returns:**
    - a list containing the suggested search phrases.

    **Deprecated:**
**warning:** Please use [getSearchPhraseSuggestions()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#getsearchphrasesuggestions) instead

---

### isCategorySearch()
- isCategorySearch(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : The method returns true, if this is a pure search for a category. The
      method checks, that a category ID is specified and no search phrase is
      specified.


    **Returns:**
    - True if this is a category search


---

### isPersonalizedSort()
- isPersonalizedSort(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : The method indicates if the search result is ordered by a personalized sorting rule.

    **Returns:**
    - true if search result is ordered by a personalized sorting rule, otherwise false.


---

### isRecursiveCategorySearch()
- isRecursiveCategorySearch(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Get the flag that determines if the category search will
      be recursive.


    **Returns:**
    - true if the category search will be recursive, false otherwise


---

### isRefinedByCategory()
- isRefinedByCategory(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : The method returns true, if the search is refined by a category.
      The method checks, that a category ID is specified.


    **Returns:**
    - true, if the search is refined by a category, false otherwise.


---

### isRefinedByPrice()
- isRefinedByPrice(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Identifies if this search has been refined by price.

    **Returns:**
    - True if the search is refined by price, false otherwise.


---

### isRefinedByPriceRange(Number, Number)
- isRefinedByPriceRange(priceMin: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), priceMax: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Identifies if this search has been refined by the given price range.
      Either range parameters may be null to represent open ranges.


    **Parameters:**
    - priceMin - The lower bound of the price range.
    - priceMax - The upper bound of the price range.

    **Returns:**
    - True if the search is refinemd on the given price range, false
              otherwise.



---

### isRefinedByPromotion()
- isRefinedByPromotion(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Identifies if this search has been refined by promotion.

    **Returns:**
    - True if the search is refined by promotion, false otherwise.


---

### isRefinedByPromotion(String)
- isRefinedByPromotion(promotionID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Identifies if this search has been refined by a given promotion.

    **Parameters:**
    - promotionID - the ID of the promotion to check

    **Returns:**
    - True if the search is refined by the given promotionID, false otherwise.


---

### isRefinedCategorySearch()
- isRefinedCategorySearch(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Identifies if this is a category search and is refined with further
      criteria, like a brand refinement or an attribute refinement.


    **Returns:**
    - true if this is a category search and is refined with further
              criteria, false otherwise.



---

### isTrackingEmptySearchesEnabled()
- isTrackingEmptySearchesEnabled(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : The method indicates if no-hits search should be tracked for predictive intelligence use.

    **Returns:**
    - true, if no-hits search should be tracked, otherwise false.


---

### isVisualSearch()
- isVisualSearch(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : The method returns true, if this is a visual search. The
      method checks that a image UUID is specified.


    **Returns:**
    - True if this is a visual search


---

### search()
- search(): [SearchStatus](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.SearchStatus.md)
  - : Execute the search based on the configured search term, category and filter conditions (price, attribute,
      promotion, product type) and return the execution status. The execution of an empty ProductSearchModel without
      any search term or filter criteria will not be supported and the search status [SearchStatus.EMPTY_QUERY](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.SearchStatus.md#empty_query)
      will be returned. A usage of the internal category id 'root' as category filter is not recommended, could cause
      performance issues and will be potentially deprecated in a future release. A successful execution will be
      indicated by [SearchStatus.SUCCESSFUL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.SearchStatus.md#successful) or [SearchStatus.LIMITED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.SearchStatus.md#limited). For other possible search
      statuses see [SearchStatus](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.SearchStatus.md). The sorted and grouped search result of a successful execution can be fetched
      via [getProductSearchHits()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#getproductsearchhits) and the refinement options based on the search result can be obtained via
      [getRefinements()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#getrefinements) and [SearchModel.getRefinementValues(String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchModel.md#getrefinementvaluesstring).


    **Returns:**
    - the searchStatus object with search status code and description of search result.


---

### setCategoryID(String)
- setCategoryID(categoryID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Specifies the category id used for the search query.

    **Parameters:**
    - categoryID - the category id for the search query.


---

### setEnableTrackingEmptySearches(Boolean)
- setEnableTrackingEmptySearches(trackingEmptySearches: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)): void
  - : Set a flag indicating whether no-hits search should be tracked for predictive intelligence use.

    **Parameters:**
    - trackingEmptySearches - true, no-hits search should be tracked, false, otherwise.


---

### setInventoryListIDs(List)
- setInventoryListIDs(inventoryListIDs: [List](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.List.md)): void
  - : 
      
      Specifies multiple inventory list IDs used for the search query. The method supports up to
      [MAXIMUM_INVENTORY_LIST_IDS](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#maximum_inventory_list_ids) inventory IDs. If more than [MAXIMUM_INVENTORY_LIST_IDS](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#maximum_inventory_list_ids) inventory IDs
      used the method throws an IllegalArgumentException.


    **Parameters:**
    - inventoryListIDs - the inventory IDs for the search query.

    **Throws:**
    - IllegalArgumentException - if more than [MAXIMUM_INVENTORY_LIST_IDS](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#maximum_inventory_list_ids) inventory IDs used


---

### setOrderableProductsOnly(Boolean)
- setOrderableProductsOnly(orderableOnly: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)): void
  - : Set a flag indicating whether unorderable products should be excluded
      when the next call to getProducts() is made. This method overrides the
      default behavior which is controlled by the search preference.


    **Parameters:**
    - orderableOnly - true if unorderable products should be excluded from             product search results, false otherwise.


---

### setPageSize(Number)
- setPageSize(pageSize: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): void
  - : Specifies the maximum number of hits to be returned from the search result.

    **Parameters:**
    - pageSize - the maximum number of hits to be returned, must be greater than or equal to 0.

    **Throws:**
    - IllegalArgumentException - if pageSize is negative.


---

### setPriceMax(Number)
- setPriceMax(priceMax: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): void
  - : Sets the maximum price by which the search result is to be refined.

    **Parameters:**
    - priceMax - sets the maximum price by which the search result is to be refined.


---

### setPriceMin(Number)
- setPriceMin(priceMin: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): void
  - : Sets the minimum price by which the search result is to be refined.

    **Parameters:**
    - priceMin - the minimum price by which the search result is to be refined.


---

### setProductID(String)
- ~~setProductID(productID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void~~
  - : Specifies the product id used for the search query.

    **Parameters:**
    - productID - the product id for the search query.

    **Deprecated:**
**warning:** Please use [setProductIDs(List)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#setproductidslist) instead

---

### setProductIDs(List)
- setProductIDs(productIDs: [List](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.List.md)): void
  - : Specifies multiple product IDs used for the search query. The specified product IDs include, but not limited to,
      variant product IDs, product master IDs, variation group IDs, product set IDs, or product bundle IDs. For
      example, this API could be used in high-traffic pages where developers need to be able to filter quickly for only
      available child products of a specified master product, instead of looping through all variants of a set products
      and checking their availabilities. The method supports up to [MAXIMUM_PRODUCT_IDS](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#maximum_product_ids) product IDs. If more
      than [MAXIMUM_PRODUCT_IDS](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#maximum_product_ids) products IDs are passed, the method throws an IllegalArgumentException.


    **Parameters:**
    - productIDs - the product IDs for the search query.

    **Throws:**
    - IllegalArgumentException - if more than [MAXIMUM_PRODUCT_IDS](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#maximum_product_ids) product IDs used


---

### setPromotionID(String)
- setPromotionID(promotionID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Specifies the promotion id used for the search query.

    **Parameters:**
    - promotionID - the promotion id for the search query.


---

### setPromotionIDs(List)
- setPromotionIDs(promotionIDs: [List](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.List.md)): void
  - : Specifies multiple promotion id's used for the search query. The method supports up to 30 promotion id's. If more
      than 30 promotion id's used the method throws an IllegalArgumentException.


    **Parameters:**
    - promotionIDs - the promotion ids for the search query.

    **Throws:**
    - IllegalArgumentException - if more than 30 promotion id's used


---

### setPromotionProductType(String)
- setPromotionProductType(promotionProductType: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Specifies the promotion product type used for the search query. This
      value is only relevant for searches by promotion ID.


    **Parameters:**
    - promotionProductType - The type of product to filter by when             searching by promotion ID. Allowed values are             PROMOTION\_PRODUCT\_TYPE\_ALL, PROMOTION\_PRODUCT\_TYPE\_BONUS,             PROMOTION\_PRODUCT\_TYPE\_QUALIFYING, and             PROMOTION\_PRODUCT\_TYPE\_DISCOUNTED. If null is passed, or             an invalid value is passed, the search will use             PROMOTION\_PRODUCT\_TYPE\_ALL.


---

### setRecursiveCategorySearch(Boolean)
- setRecursiveCategorySearch(recurse: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)): void
  - : Set a flag to indicate if the search in category should be recursive.

    **Parameters:**
    - recurse - recurse the category in the search


---

### setRefinementCategory(Category)
- setRefinementCategory(refinementCategory: [Category](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Category.md)): void
  - : Sets an explicit category to be used when determining refinements. If this is not done, they will be determined based on the deepest common category of all search results.
      The explicit category must be in the site's storefront catalog, otherwise the method fails with an IllegalArgumentException.


    **Parameters:**
    - refinementCategory - the category used to determine the applicable refinements.

    **Throws:**
    - IllegalArgumentException - if the refinement category does not reside in the storefront catalog


---

### setSearchMode(String)
- setSearchMode(mode: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the search mode for the next search execution. The mode influences the routing decision made by the search
      router, but is non-authoritative — `"semantic"` still runs the full routing cascade and may be demoted to
      `"lexical"` based on availability and query characteristics.


    **Parameters:**
    - mode - the search mode to request, either `"semantic"` or `"lexical"`

    **Throws:**
    - IllegalArgumentException - if the mode is not one of the allowed values


---

### setSearchableImageID(String)
- setSearchableImageID(imageID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : An image ID can be retrieved by uploading an image with a multipart/form-data POST
      request to 'https://api.cquotient.com/v3/image/search/upload/{siteID}'. This method sets product IDs retrieved
      from the image ID to the ProductSearchModel. If using [setProductIDs(List)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#setproductidslist) in addition to this method,
      the ProductSearchModel will take the intersection of these sets of product IDs. If the image ID provided is
      invalid or expired, product IDs will not be set onto the product search model.


    **Parameters:**
    - imageID - the image ID for the visual search query.

    **Throws:**
    - RuntimeException - if product IDs for the provided image could not be set.


---

### setSortingCondition(String, Number)
- ~~setSortingCondition(attributeID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), direction: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): void~~
  - : Sets or removes a sorting condition for the specified attribute. Specify
      either SORT\_DIRECTION\_ASCENDING or SORT\_DIRECTION\_DESCENDING to set a
      sorting condition. Specify SORT\_DIRECTION\_NONE to remove a sorting
      condition from the attribute.


    **Parameters:**
    - attributeID - the attribute ID
    - direction - SORT\_DIRECTION\_ASCENDING, SORT\_DIRECTION\_DESCENDING or             SORT\_DIRECTION\_NONE

    **Deprecated:**
**warning:** This method is subject to removal. Use [setSortingRule(SortingRule)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#setsortingrulesortingrule) instead.

---

### setSortingOption(SortingOption)
- setSortingOption(option: [SortingOption](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SortingOption.md)): void
  - : Sets the sorting option to be used to order the products in the results of this query.
      If a sorting rule is also set, the sorting option is ignored.


    **Parameters:**
    - option - the SortingOption to use to sort the products


---

### setSortingRule(SortingRule)
- setSortingRule(rule: [SortingRule](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SortingRule.md)): void
  - : Sets the sorting rule to be used to order the products in the
      results of this query.  Setting the rule in this way overrides the
      default behavior of choosing the sorting rule based on the context of the
      search, such as the refinement category.


    **Parameters:**
    - rule - the SortingRule to use to sort the products


---

### setStart(Number)
- setStart(start: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): void
  - : Specifies the zero-based offset into the search result at which the first returned hit starts.

    **Parameters:**
    - start - the offset into the search result, must be greater than or equal to 0.

    **Throws:**
    - IllegalArgumentException - if start is negative.


---

### setStoreInventoryFilter(StoreInventoryFilter)
- setStoreInventoryFilter(storeInventoryFilter: [StoreInventoryFilter](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.StoreInventoryFilter.md)): void
  - : 
      
      Filters the search result by one or more inventory list IDs provided by the class [StoreInventoryFilter](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.StoreInventoryFilter.md)
      which supports a semantic URL parameter like zip, city, store ... and a list of [StoreInventoryFilterValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.StoreInventoryFilterValue.md)
      which maps the semantic inventory list id value like Burlington, Boston, ... to a real inventory list id like
      'Burlington -&gt; inventory1', 'Boston -&gt; inventory2'. The search will filter the result by the real inventory list
      id(s) but will use the semantic URL parameter and semantic inventory list id values for URL generation via all
      URLRefine and URLRelax methods e.g. for [urlRefineCategory(URL, String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#urlrefinecategoryurl-string), [urlRelaxPrice(URL)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#urlrelaxpriceurl),
      [SearchModel.urlRefineAttribute(String, String, String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchModel.md#urlrefineattributestring-string-string).
      
      
      Example custom URL: city=Burlington|Boston
      
      
      
      ```
      var storeFilter = new dw.catalog.StoreInventoryFilter("city",
          new dw.util.ArrayList(
              new dw.catalog.StoreInventoryFilterValue("Burlington","inventory_store_store9"),
              new dw.catalog.StoreInventoryFilterValue("Boston","inventory_store_store8")
      ));
      searchModel.setStoreInventoryFilter(filter)
      ```


    **Parameters:**
    - storeInventoryFilter - The [StoreInventoryFilter](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.StoreInventoryFilter.md) instance to filter the search result by one or more                              inventory IDs with semantic key and semantic value support.

    **Throws:**
    - IllegalArgumentException - if more than [MAXIMUM_STORE_INVENTORY_FILTER_VALUES](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#maximum_store_inventory_filter_values) filter values                                        used


---

### urlForCategory(URL, String)
- static urlForCategory(url: [URL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URL.md), cgid: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [URL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URL.md)
  - : Constructs a URL that you can use to execute a query for a specific
      Category. The search specific parameters are appended to the provided
      URL. The URL is typically generated with one of the URLUtils methods.


    **Parameters:**
    - url - the URL to use to generate the new URL.
    - cgid - the category ID.

    **Returns:**
    - the new URL.


---

### urlForCategory(String, String)
- static urlForCategory(action: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), cgid: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [URL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URL.md)
  - : Constructs a URL that you can use to execute a query for a specific
      Category.
      
      The generated URL will be an absolute URL which uses the protocol of
      the current request.


    **Parameters:**
    - action - pipeline action, e.g. 'Search-Show'.
    - cgid - the category ID.

    **Returns:**
    - the new URL.


---

### urlForProduct(URL, String, String)
- static urlForProduct(url: [URL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URL.md), cgid: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), pid: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [URL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URL.md)
  - : Constructs a URL that you can use to execute a query for a specific
      Product. The passed url can be either a full url or just the name for a
      pipeline. In the later case a relative URL is created.


    **Parameters:**
    - url - the URL to use to generate the new URL.
    - cgid - the category id or null if product is not in category             context.
    - pid - the product id.

    **Returns:**
    - the new URL.


---

### urlForProduct(String, String, String)
- static urlForProduct(action: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), cgid: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), pid: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [URL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URL.md)
  - : Constructs a URL that you can use to execute a query for a specific
      Product. The passed action is used to build an initial url. All search
      specific attributes are appended.
      
      The generated URL will be an absolute URL which uses the protocol of
      the current request.


    **Parameters:**
    - action - pipeline action, e.g. 'Search-Show'.
    - cgid - the category id or null if product is not in category             context.
    - pid - the product id.

    **Returns:**
    - the new URL.


---

### urlForRefine(URL, String, String)
- static urlForRefine(url: [URL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URL.md), attributeID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), value: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [URL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URL.md)
  - : Constructs a URL that you can use to execute a query for a specific
      attribute name-value pair. The search specific parameters are appended to
      the provided URL. The URL is typically generated with one of the URLUtils
      methods.


    **Parameters:**
    - url - the URL to use to generate the new URL.
    - attributeID - the attribute ID for the refinement.
    - value - the attribute value for the refinement.

    **Returns:**
    - the new URL.


---

### urlForRefine(String, String, String)
- static urlForRefine(action: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), attributeID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), value: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [URL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URL.md)
  - : Constructs a URL that you can use to execute a query for a specific
      attribute name-value pair.
      
      The generated URL will be an absolute URL which uses the protocol of
      the current request.


    **Parameters:**
    - action - pipeline action, e.g. 'Search-Show'.
    - attributeID - the attribute ID for the refinement.
    - value - the attribute value for the refinement.

    **Returns:**
    - the new URL.


---

### urlRefineCategory(URL, String)
- urlRefineCategory(url: [URL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URL.md), refineCategoryID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [URL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URL.md)
  - : Constructs a URL that you can use to re-execute the query with a
      category refinement. The search specific parameters are appended to the
      provided URL. The URL is typically generated with one of the URLUtils
      methods.


    **Parameters:**
    - url - the existing URL to use to create the new URL.
    - refineCategoryID - the ID of the category.

    **Returns:**
    - the new URL.


---

### urlRefineCategory(String, String)
- urlRefineCategory(action: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), refineCategoryID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [URL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URL.md)
  - : Constructs a URL that you can use to re-execute the query with a
      category refinement.
      
      The generated URL will be an absolute URL which uses the protocol of
      the current request.


    **Parameters:**
    - action - the pipeline action, e.g. 'Search-Show'
    - refineCategoryID - the ID of the category.

    **Returns:**
    - the new URL.


---

### urlRefinePrice(URL, Number, Number)
- urlRefinePrice(url: [URL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URL.md), min: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), max: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [URL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URL.md)
  - : Constructs a URL that you can use to re-execute the query with an
      additional price filter. The search specific parameters are appended to
      the provided URL. The URL is typically generated with one of the URLUtils
      methods.


    **Parameters:**
    - url - the URL to use to generate the new URL.
    - min - the minimum price.
    - max - the maximum price.

    **Returns:**
    - the new URL.


---

### urlRefinePrice(String, Number, Number)
- urlRefinePrice(action: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), min: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), max: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [URL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URL.md)
  - : Constructs a URL that you can use to re-execute the query with an
      additional price filter.
      
      The generated URL will be an absolute URL which uses the protocol of
      the current request.


    **Parameters:**
    - action - the pipeline action, e.g. 'Search-Show'.
    - min - the minimum price.
    - max - the maximum price.

    **Returns:**
    - the new URL.


---

### urlRefinePromotion(URL, String)
- urlRefinePromotion(url: [URL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URL.md), refinePromotionID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [URL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URL.md)
  - : Constructs a URL that you can use to re-execute the query with a promotion refinement. The search specific
      parameters are appended to the provided URL. The URL is typically generated with one of the URLUtils methods.


    **Parameters:**
    - url - the existing URL to use to create the new URL.
    - refinePromotionID - the ID of the promotion.

    **Returns:**
    - the new URL.


---

### urlRefinePromotion(String, String)
- urlRefinePromotion(action: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), refinePromotionID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [URL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URL.md)
  - : Constructs a URL that you can use to re-execute the query with a promotion refinement. The generated URL will be
      an absolute URL which uses the protocol of the current request.


    **Parameters:**
    - action - the pipeline action, e.g. 'Search-Show'
    - refinePromotionID - the ID of the promotion.

    **Returns:**
    - the new URL.


---

### urlRelaxCategory(URL)
- urlRelaxCategory(url: [URL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URL.md)): [URL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URL.md)
  - : Constructs a URL that you can use to re-execute the query without any
      category refinement. The search specific parameters are appended to the
      provided URL. The URL is typically generated with one of the URLUtils
      methods.


    **Parameters:**
    - url - the existing URL to use to create the new URL.

    **Returns:**
    - the new URL.


---

### urlRelaxCategory(String)
- urlRelaxCategory(action: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [URL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URL.md)
  - : Constructs a URL that you can use to re-execute the query without any
      category refinement.
      
      The generated URL will be an absolute URL which uses the protocol of
      the current request.


    **Parameters:**
    - action - the pipeline action, e.g. 'Search-Show'.

    **Returns:**
    - the new URL.


---

### urlRelaxPrice(URL)
- urlRelaxPrice(url: [URL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URL.md)): [URL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URL.md)
  - : Constructs a URL that you can use to would re-execute the query with no
      price filter. The search specific parameters are appended to the provided
      URL. The URL is typically generated with one of the URLUtils methods.


    **Parameters:**
    - url - the existing URL to use to create the new URL.

    **Returns:**
    - the new URL.


---

### urlRelaxPrice(String)
- urlRelaxPrice(action: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [URL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URL.md)
  - : Constructs a URL that you can use to re-execute the query with no price
      filter.
      
      The generated URL will be an absolute URL which uses the protocol of
      the current request.


    **Parameters:**
    - action - the pipeline action, e.g. 'Search-Show'

    **Returns:**
    - the new URL.


---

### urlRelaxPromotion(URL)
- urlRelaxPromotion(url: [URL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URL.md)): [URL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URL.md)
  - : Constructs a URL that you can use to re-execute the query without any promotion refinement. The search specific
      parameters are appended to the provided URL. The URL is typically generated with one of the URLUtils methods.


    **Parameters:**
    - url - the existing URL to use to create the new URL.

    **Returns:**
    - the new URL.


---

### urlRelaxPromotion(String)
- urlRelaxPromotion(action: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [URL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URL.md)
  - : Constructs a URL that you can use to re-execute the query without any promotion refinement. The generated URL
      will be an absolute URL which uses the protocol of the current request.


    **Parameters:**
    - action - the pipeline action, e.g. 'Search-Show'.

    **Returns:**
    - the new URL.


---

### urlSortingOption(URL, SortingOption)
- urlSortingOption(url: [URL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URL.md), option: [SortingOption](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SortingOption.md)): [URL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URL.md)
  - : Constructs a URL that you can use to re-execute the query but sort
      the results by the given storefront sorting option. The search specific parameters are
      appended to the provided URL. The URL is typically generated with one of
      the URLUtils methods.


    **Parameters:**
    - url - the existing URL to use to create the new URL.
    - option - sorting option

    **Returns:**
    - the new URL.


---

### urlSortingOption(String, SortingOption)
- urlSortingOption(action: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), option: [SortingOption](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SortingOption.md)): [URL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URL.md)
  - : Constructs a URL that you can use to re-execute the query but sort the
      results by the given storefront sorting option.
      
      The generated URL will be an absolute URL which uses the protocol of the
      current request.


    **Parameters:**
    - action - the pipeline action, e.g. 'Search-Show'.
    - option - sorting option

    **Returns:**
    - the new URL.


---

### urlSortingRule(URL, SortingRule)
- urlSortingRule(url: [URL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URL.md), rule: [SortingRule](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SortingRule.md)): [URL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URL.md)
  - : Constructs a URL that you can use to re-execute the query but sort
      the results by the given rule. The search specific parameters are
      appended to the provided URL. The URL is typically generated with one of
      the URLUtils methods.


    **Parameters:**
    - url - the existing URL to use to create the new URL.
    - rule - sorting rule

    **Returns:**
    - the new URL.


---

### urlSortingRule(String, SortingRule)
- urlSortingRule(action: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), rule: [SortingRule](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SortingRule.md)): [URL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URL.md)
  - : Constructs a URL that you can use to re-execute the query but sort the
      results by the given rule.
      
      The generated URL will be an absolute URL which uses the protocol of the
      current request.


    **Parameters:**
    - action - the pipeline action, e.g. 'Search-Show'.
    - rule - sorting rule

    **Returns:**
    - the new URL.


---


