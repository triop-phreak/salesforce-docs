---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 52e323ae9864b751bd6758fc1b2a4735c1ebd445e83bb33a0b7ed33e9caba8f3
title: Class StoreInventoryFilter
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.catalog.StoreInventoryFilter.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.StoreInventoryFilter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 03dec2dd2aa0fac0ec0d7e439160b049aa534fd9078bfd0c556a7a5d5a886d37
products:
  - B2C Commerce
---

# Class StoreInventoryFilter

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.catalog.StoreInventoryFilter](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.StoreInventoryFilter.md)



This class represents a store inventory filter, which can be used at
[ProductSearchModel.setStoreInventoryFilter(StoreInventoryFilter)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#setstoreinventoryfilterstoreinventoryfilter) to filter the search result by one or more
store inventories. Compared to the default parameter 'ilids' (Inventory List IDs) see
([ProductSearchModel.INVENTORY_LIST_IDS_PARAMETER](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#inventory_list_ids_parameter) the store inventory filter allows a customization of the
parameter name and the inventory list ID parameter values for the URL generations via all URLRefine and URLRelax
methods e.g. for [ProductSearchModel.urlRefineCategory(String, String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#urlrefinecategorystring-string),
[ProductSearchModel.urlRelaxPrice(URL)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#urlrelaxpriceurl),
[SearchModel.urlRefineAttribute(String, String, String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.SearchModel.md#urlrefineattributestring-string-string).


Example custom URL: city=Burlington|Boston



```
new dw.catalog.StoreInventoryFilter( "city",
    new dw.util.ArrayList( new dw.catalog.StoreInventoryFilterValue( "Burlington", "inventory_store_store9" ),
        new dw.catalog.StoreInventoryFilterValue( "Boston", "inventory_store_store8" ) ) );
```



## Property Summary

| Property | Description |
| --- | --- |
| [semanticURLParameter](#semanticurlparameter): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the semantic URL parameter of this StoreInventoryFilter. |
| [storeInventoryFilterValues](#storeinventoryfiltervalues): [List](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.List.md) `(read-only)` | Returns a list of [StoreInventoryFilterValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.StoreInventoryFilterValue.md) instances used by this StoreInventoryFilter. |

## Constructor Summary

| Constructor | Description |
| --- | --- |
| [StoreInventoryFilter](#storeinventoryfilterstring-list)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [List](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.List.md)) | Creates a new StoreInventoryFilter instance for the given semantic URL parameter and a list of  [StoreInventoryFilterValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.StoreInventoryFilterValue.md) instances. |

## Method Summary

| Method | Description |
| --- | --- |
| [getSemanticURLParameter](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.StoreInventoryFilter.md#getsemanticurlparameter)() | Returns the semantic URL parameter of this StoreInventoryFilter. |
| [getStoreInventoryFilterValues](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.StoreInventoryFilter.md#getstoreinventoryfiltervalues)() | Returns a list of [StoreInventoryFilterValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.StoreInventoryFilterValue.md) instances used by this StoreInventoryFilter. |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Property Details

### semanticURLParameter
- semanticURLParameter: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the semantic URL parameter of this StoreInventoryFilter.


---

### storeInventoryFilterValues
- storeInventoryFilterValues: [List](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.List.md) `(read-only)`
  - : Returns a list of [StoreInventoryFilterValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.StoreInventoryFilterValue.md) instances used by this StoreInventoryFilter.


---

## Constructor Details

### StoreInventoryFilter(String, List)
- StoreInventoryFilter(semanticURLParameter: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), storeFilterValues: [List](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.List.md))
  - : Creates a new StoreInventoryFilter instance for the given semantic URL parameter and a list of
      [StoreInventoryFilterValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.StoreInventoryFilterValue.md) instances. The semantic URL parameter e.g. city, zip, store and the semantic
      store inventory values from the storeFilterValues will be used for URL generation. The mapped inventory list IDs
      from the storeFilterValues will be used for filtering. on the mapped


    **Parameters:**
    - semanticURLParameter - The semantic URL parameter which should be used for URL generation instead of 'ilids'                              (Inventory List IDs)
    - storeFilterValues - A list of [StoreInventoryFilterValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.StoreInventoryFilterValue.md) instances containing the store inventory                              values and the related real inventory list ID.

    **Throws:**
    - NullArgumentException - in case of missing required parameter.


---

## Method Details

### getSemanticURLParameter()
- getSemanticURLParameter(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the semantic URL parameter of this StoreInventoryFilter.

    **Returns:**
    - the semantic URL parameter of this StoreInventoryFilter.


---

### getStoreInventoryFilterValues()
- getStoreInventoryFilterValues(): [List](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.List.md)
  - : Returns a list of [StoreInventoryFilterValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.StoreInventoryFilterValue.md) instances used by this StoreInventoryFilter.

    **Returns:**
    - a list of [StoreInventoryFilterValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.StoreInventoryFilterValue.md) instances used by this StoreInventoryFilter.


---


