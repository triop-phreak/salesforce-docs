---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 017de85a2c3a3884cd6f208ffc502b9cbbceec717102894bc2f8ff711b995a1e
title: Class SearchRefinements
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.catalog.SearchRefinements.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchRefinements.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3a11431d7a570ec0c48092d19ff20c7a8c20fbb5017620fe92e1d1e0c519e3bc
products:
  - B2C Commerce
---

# Class SearchRefinements

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.catalog.SearchRefinements](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchRefinements.md)

Common search refinements base class.


## All Known Subclasses
[ContentSearchRefinements](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.ContentSearchRefinements.md), [ProductSearchRefinements](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchRefinements.md)
## Constant Summary

| Constant | Description |
| --- | --- |
| [ASCENDING](#ascending): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 0 | Flag for an ascending sort. |
| [DESCENDING](#descending): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 1 | Flag for a descending sort. |
| [SORT_VALUE_COUNT](#sort_value_count): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 1 | Flag for sorting on value count. |
| [SORT_VALUE_NAME](#sort_value_name): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 0 | Flag for sorting on value name. |

## Property Summary

| Property | Description |
| --- | --- |
| [allRefinementDefinitions](#allrefinementdefinitions): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)` | Returns a sorted list of refinement definitions that are appropriate for  the deepest common category (or deepest common folder) of the search  result. |
| [refinementDefinitions](#refinementdefinitions): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)` | Returns a sorted list of refinement definitions that are appropriate for  the deepest common category (or deepest common folder) of the search  result. |

## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

| Method | Description |
| --- | --- |
| [getAllRefinementDefinitions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchRefinements.md#getallrefinementdefinitions)() | Returns a sorted list of refinement definitions that are appropriate for  the deepest common category (or deepest common folder) of the search  result. |
| [getAllRefinementValues](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchRefinements.md#getallrefinementvaluesstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Returns a sorted collection of refinement values for the given refinement  attribute. |
| [getAllRefinementValues](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchRefinements.md#getallrefinementvaluesstring-number-number)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Returns a sorted collection of refinement values for the given refinement  attribute. |
| [getRefinementDefinitions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchRefinements.md#getrefinementdefinitions)() | Returns a sorted list of refinement definitions that are appropriate for  the deepest common category (or deepest common folder) of the search  result. |
| [getRefinementValues](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchRefinements.md#getrefinementvaluesstring-number-number)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Returns a collection of refinement values for the given refinement  attribute, sorting mode and sorting direction. |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Constant Details

### ASCENDING

- ASCENDING: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 0
  - : Flag for an ascending sort.


---

### DESCENDING

- DESCENDING: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 1
  - : Flag for a descending sort.


---

### SORT_VALUE_COUNT

- SORT_VALUE_COUNT: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 1
  - : Flag for sorting on value count.


---

### SORT_VALUE_NAME

- SORT_VALUE_NAME: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 0
  - : Flag for sorting on value name.


---

## Property Details

### allRefinementDefinitions
- allRefinementDefinitions: [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)`
  - : Returns a sorted list of refinement definitions that are appropriate for
      the deepest common category (or deepest common folder) of the search
      result. The method concatenates the sorted refinement definitions per
      category starting at the root category until reaching the deepest common
      category.
      
      The method does not filter out refinement definitions that do
      not provide values for the current search result and can therefore also
      be used on empty search results.



---

### refinementDefinitions
- refinementDefinitions: [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)`
  - : Returns a sorted list of refinement definitions that are appropriate for
      the deepest common category (or deepest common folder) of the search
      result. The method concatenates the sorted refinement definitions per category
      starting at the root category until reaching the deepest common category.
      
      The method also filters out refinement definitions that do not provide
      any values for the current search result.



---

## Method Details

### getAllRefinementDefinitions()
- getAllRefinementDefinitions(): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)
  - : Returns a sorted list of refinement definitions that are appropriate for
      the deepest common category (or deepest common folder) of the search
      result. The method concatenates the sorted refinement definitions per
      category starting at the root category until reaching the deepest common
      category.
      
      The method does not filter out refinement definitions that do
      not provide values for the current search result and can therefore also
      be used on empty search results.


    **Returns:**
    - A sorted list of refinement definitions appropriate for the
              search result (based on its deepest common category)



---

### getAllRefinementValues(String)
- getAllRefinementValues(attributeName: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)
  - : Returns a sorted collection of refinement values for the given refinement
      attribute. The returned collection includes all refinement values for
      which the hit count is greater than 0 within the search result when the
      passed attribute is excluded from filtering the search hits but all other
      refinement filters are still applied. This method is useful for rendering
      broadening options for attributes that the search is currently refined
      by. This method does NOT return refinement values independent of the
      search result.
      
      
      For product search refinements, this method may return slightly different
      results based on the "value set" property of the refinement definition.
      See
      [ProductSearchRefinements.getAllRefinementValues(ProductSearchRefinementDefinition)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchRefinements.md#getallrefinementvaluesproductsearchrefinementdefinition)
      for details.


    **Parameters:**
    - attributeName - The name of the attribute to return refinement values             for.

    **Returns:**
    - The collection of SearchRefinementValue instances, sorted
              according to the settings of the refinement definition, or null
              if there is no refinement definition for the passed attribute
              name.



---

### getAllRefinementValues(String, Number, Number)
- getAllRefinementValues(attributeName: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), sortMode: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), sortDirection: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)
  - : Returns a sorted collection of refinement values for the given refinement
      attribute. In general, the returned collection includes all refinement
      values for which hit count is greater than 0 within the search result
      assuming that:
      
      
      - The passed refinement attribute is NOT used to filter the search  hits.
      - All other refinements are still applied.
      
      
      This is useful for rendering broadening options for the refinement
      definitions that the search is already refined by. It is important to
      note that this method does NOT return refinement values independent of
      the search result.
      
      
      For product search refinements, this method may return slightly different
      results based on the "value set" of the refinement definition. See
      [ProductSearchRefinements.getAllRefinementValues(ProductSearchRefinementDefinition)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchRefinements.md#getallrefinementvaluesproductsearchrefinementdefinition)
      for details.


    **Parameters:**
    - attributeName - The name of the attribute to return refinement values             for.
    - sortMode - The sort mode to use to control how the collection is             sorted.
    - sortDirection - The sort direction to use.

    **Returns:**
    - The collection of SearchRefinementValue instances, sorted
              according to the passed parameters.



---

### getRefinementDefinitions()
- getRefinementDefinitions(): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)
  - : Returns a sorted list of refinement definitions that are appropriate for
      the deepest common category (or deepest common folder) of the search
      result. The method concatenates the sorted refinement definitions per category
      starting at the root category until reaching the deepest common category.
      
      The method also filters out refinement definitions that do not provide
      any values for the current search result.


    **Returns:**
    - A sorted list of refinement definitions appropriate for the
              search result (based on its deepest common category)



---

### getRefinementValues(String, Number, Number)
- getRefinementValues(attributeName: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), sortMode: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), sortDirection: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)
  - : Returns a collection of refinement values for the given refinement
      attribute, sorting mode and sorting direction.


    **Parameters:**
    - attributeName - The attribute name to use when collection refinement values.
    - sortMode - The sort mode to use to control how the collection is sorted.
    - sortDirection - The sort direction to use.

    **Returns:**
    - The collection of refinement values.


---


