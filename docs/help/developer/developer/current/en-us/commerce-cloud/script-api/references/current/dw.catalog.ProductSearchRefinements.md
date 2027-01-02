---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e8e6b50a8b8a08cd2adfe5280dfe9ff7a1a06674decc8e497ae47c63dc53f11f
title: Class ProductSearchRefinements
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.catalog.ProductSearchRefinements.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchRefinements.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 463c9ed9862a5be6f38fbd0a51ea07f2c88615ec5c8dc62b17213fdcbf153ba5
products:
  - B2C Commerce
---

# Class ProductSearchRefinements

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.catalog.SearchRefinements](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchRefinements.md)
    - [dw.catalog.ProductSearchRefinements](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchRefinements.md)

This class provides an interface to refinement options for the product
search. In a typical usage, the client application UI displays the search
refinements along with the search results and allows customers to "refine"
the results (i.e. limit the results that are shown) by specifying additional
product criteria, or "relax" (i.e. broaden) the results after previously
refining. The four types of product search refinements are:


- **Refine By Category:**Limit the products to those assigned to  specific child/ancestor categories of the search category.
- **Refine By Attribute:**Limit the products to those with specific  values for a given attribute. Values may be grouped into "buckets" so that a  given set of values are represented as a single refinement option.
- **Refine By Price:**Limit the products to those whose prices fall in  a specific range.
- **Refine By Promotion:**Limit the products to those which are related  to a specific promotion.


Rendering a product search refinement UI typically begins with iterating the
refinement definitions for the search result. Call
[SearchRefinements.getRefinementDefinitions()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchRefinements.md#getrefinementdefinitions) or
[SearchRefinements.getAllRefinementDefinitions()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchRefinements.md#getallrefinementdefinitions) to
retrieve the appropriate collection of refinement definitions. For each
definition, display the available refinement values by calling
[getAllRefinementValues(ProductSearchRefinementDefinition)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchRefinements.md#getallrefinementvaluesproductsearchrefinementdefinition). Depending
on the type of the refinement definition, the application must use slightly
different logic to display the refinement widgets. For all 4 types, methods
in [ProductSearchModel](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md) are used to generate URLs to render
hyperlinks in the UI. When clicked, these links trigger a call to the Search
pipelet which in turn applies the appropriate filters to the native search
result.



## Property Summary

| Property                                                                                                                                                            | Description                                                                          |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| [categoryRefinementDefinition](#categoryrefinementdefinition): [ProductSearchRefinementDefinition](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchRefinementDefinition.md) `(read-only)`   | Returns the appropriate category refinement definition based on the search  result.  |
| [priceRefinementDefinition](#pricerefinementdefinition): [ProductSearchRefinementDefinition](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchRefinementDefinition.md) `(read-only)`         | Returns the appropriate price refinement definition based on the search  result.     |
| [promotionRefinementDefinition](#promotionrefinementdefinition): [ProductSearchRefinementDefinition](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchRefinementDefinition.md) `(read-only)` | Returns the appropriate promotion refinement definition based on the search  result. |

## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

| Method                                                                                                                                                                                                                                      | Description                                                                                                                                                                   |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [getAllRefinementValues](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchRefinements.md#getallrefinementvaluesproductsearchrefinementdefinition)([ProductSearchRefinementDefinition](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchRefinementDefinition.md))                              | Returns a sorted collection of refinement values for the passed  refinement definition.                                                                                       |
| [getCategoryRefinementDefinition](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchRefinements.md#getcategoryrefinementdefinition)()                                                                                                                                 | Returns the appropriate category refinement definition based on the search  result.                                                                                           |
| [getNextLevelCategoryRefinementValues](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchRefinements.md#getnextlevelcategoryrefinementvaluescategory)([Category](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Category.md))                                                                             | Returns category refinement values based on the current search result  filtered such that only category refinements representing children of the  given category are present. |
| [getPriceRefinementDefinition](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchRefinements.md#getpricerefinementdefinition)()                                                                                                                                       | Returns the appropriate price refinement definition based on the search  result.                                                                                              |
| [getPromotionRefinementDefinition](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchRefinements.md#getpromotionrefinementdefinition)()                                                                                                                               | Returns the appropriate promotion refinement definition based on the search  result.                                                                                          |
| [getRefinementValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchRefinements.md#getrefinementvalueproductsearchrefinementdefinition-string)([ProductSearchRefinementDefinition](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchRefinementDefinition.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Returns the refinement value (incl.                                                                                                                                           |
| [getRefinementValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchRefinements.md#getrefinementvaluestring-string)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))                                                                                    | Returns the refinement value (incl.                                                                                                                                           |
| [getRefinementValues](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchRefinements.md#getrefinementvaluesproductsearchrefinementdefinition)([ProductSearchRefinementDefinition](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchRefinementDefinition.md))                                    | Returns a collection of refinement values for the given refinement  definition.                                                                                               |

### Methods inherited from class SearchRefinements

[getAllRefinementDefinitions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchRefinements.md#getallrefinementdefinitions), [getAllRefinementValues](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchRefinements.md#getallrefinementvaluesstring), [getAllRefinementValues](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchRefinements.md#getallrefinementvaluesstring-number-number), [getRefinementDefinitions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchRefinements.md#getrefinementdefinitions), [getRefinementValues](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchRefinements.md#getrefinementvaluesstring-number-number)
### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Property Details

### categoryRefinementDefinition
- categoryRefinementDefinition: [ProductSearchRefinementDefinition](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchRefinementDefinition.md) `(read-only)`
  - : Returns the appropriate category refinement definition based on the search
      result. The category refinement definition returned will be the first that
      can be found traversing the category tree upward starting at the deepest
      common category of the search result.



---

### priceRefinementDefinition
- priceRefinementDefinition: [ProductSearchRefinementDefinition](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchRefinementDefinition.md) `(read-only)`
  - : Returns the appropriate price refinement definition based on the search
      result. The price refinement definition returned will be the first that
      can be found traversing the category tree upward starting at the deepest
      common category of the search result.



---

### promotionRefinementDefinition
- promotionRefinementDefinition: [ProductSearchRefinementDefinition](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchRefinementDefinition.md) `(read-only)`
  - : Returns the appropriate promotion refinement definition based on the search
      result. The promotion refinement definition returned will be the first that
      can be found traversing the category tree upward starting at the deepest
      common category of the search result.



---

## Method Details

### getAllRefinementValues(ProductSearchRefinementDefinition)
- getAllRefinementValues(definition: [ProductSearchRefinementDefinition](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchRefinementDefinition.md)): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)
  - : Returns a sorted collection of refinement values for the passed
      refinement definition. The returned collection includes all refinement
      values for which the hit count is greater than 0 within the search result
      when the passed refinement definition is excluded from filtering the
      search hits but all other refinement filters are still applied. This
      method is useful for rendering broadening options for definitions that
      the search is currently refined by. If the search is not currently
      restricted by the passed refinement definition, then this method will
      return the same result as
      [getRefinementValues(ProductSearchRefinementDefinition)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchRefinements.md#getrefinementvaluesproductsearchrefinementdefinition).
      
      
      For attribute-based refinement definitions, the returned collection
      depends upon how the "value set" property is configured. (Category and
      price refinement definitions do not have such a property.) If this
      property is set to "search result values", the behavior is as described
      above. If this property is set to "all values of category", then the
      returned collection will also include all refinement values for products
      in the category subtree rooted at the search definition's category. This
      setting is useful for refinements whose visualization is supposed to
      remain constant for a certain subtree of a catalog (e.g. color pickers or
      size charts). These additional values are independent of the search
      result and do not contribute towards the value hit counts. If the search
      result is further refined by one of these values, it is possible to get
      an empty search result. Except for this one case this method does NOT
      return refinement values independent of the search result.


    **Parameters:**
    - definition - The refinement definition to return refinement values             for. Must not be null.

    **Returns:**
    - The collection of ProductSearchRefinementValue instances, sorted
              according to the settings of the refinement definition.



---

### getCategoryRefinementDefinition()
- getCategoryRefinementDefinition(): [ProductSearchRefinementDefinition](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchRefinementDefinition.md)
  - : Returns the appropriate category refinement definition based on the search
      result. The category refinement definition returned will be the first that
      can be found traversing the category tree upward starting at the deepest
      common category of the search result.


    **Returns:**
    - The category refinement definition or `null` if none can
              be found.



---

### getNextLevelCategoryRefinementValues(Category)
- getNextLevelCategoryRefinementValues(category: [Category](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Category.md)): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)
  - : Returns category refinement values based on the current search result
      filtered such that only category refinements representing children of the
      given category are present. If no category is given, the method uses the
      catalog's root category. The refinement value product counts represent
      all hits contained in the catalog tree starting at the corresponding
      child category.


    **Parameters:**
    - category - The category to return child category refinement values for.

    **Returns:**
    - The refinement values for all child categories of the given
              category.



---

### getPriceRefinementDefinition()
- getPriceRefinementDefinition(): [ProductSearchRefinementDefinition](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchRefinementDefinition.md)
  - : Returns the appropriate price refinement definition based on the search
      result. The price refinement definition returned will be the first that
      can be found traversing the category tree upward starting at the deepest
      common category of the search result.


    **Returns:**
    - The price refinement definition or `null` if none can
              be found.



---

### getPromotionRefinementDefinition()
- getPromotionRefinementDefinition(): [ProductSearchRefinementDefinition](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchRefinementDefinition.md)
  - : Returns the appropriate promotion refinement definition based on the search
      result. The promotion refinement definition returned will be the first that
      can be found traversing the category tree upward starting at the deepest
      common category of the search result.


    **Returns:**
    - The promotion refinement definition or `null` if none can
              be found.



---

### getRefinementValue(ProductSearchRefinementDefinition, String)
- getRefinementValue(definition: [ProductSearchRefinementDefinition](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchRefinementDefinition.md), value: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [ProductSearchRefinementValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchRefinementValue.md)
  - : Returns the refinement value (incl. product hit count) for the given
      refinement definition and the given (selected) value.


    **Parameters:**
    - definition - The definition to return the refinement for.
    - value - The value to return the refinement for.

    **Returns:**
    - The refinement value.


---

### getRefinementValue(String, String)
- getRefinementValue(name: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), value: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [ProductSearchRefinementValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchRefinementValue.md)
  - : Returns the refinement value (incl. product hit count) for the given
      refinement attribute and the given (selected) value.


    **Parameters:**
    - name - The name of the refinement attribute.
    - value - The value to return the refinement for.

    **Returns:**
    - The refinement value.


---

### getRefinementValues(ProductSearchRefinementDefinition)
- getRefinementValues(definition: [ProductSearchRefinementDefinition](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchRefinementDefinition.md)): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)
  - : Returns a collection of refinement values for the given refinement
      definition. The returned refinement values only include those that are
      part of the actual search result (i.e. hit count will always be &gt; 0).


    **Parameters:**
    - definition - The refinement definition to return refinement values for.

    **Returns:**
    - The collection of refinement values sorted according to the
              settings of the definition.



---


