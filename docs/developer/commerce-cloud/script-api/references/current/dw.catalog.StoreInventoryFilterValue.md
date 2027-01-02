---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 02eb5877d93a5d21b8a99f3b9ec3543d067806f943cac75fd265da8bd140387b
title: Class StoreInventoryFilterValue
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.catalog.StoreInventoryFilterValue.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.StoreInventoryFilterValue.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c834ed8c5efff309df255d4c0051bf1eef4064d5d4def6aded05d91011296123
products:
  - B2C Commerce
---

# Class StoreInventoryFilterValue

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.catalog.StoreInventoryFilterValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.StoreInventoryFilterValue.md)



This class represents a store inventory filter value, which can be used for a [StoreInventoryFilter](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.StoreInventoryFilter.md) to filter
the search result by one or more store inventory list IDs via
[ProductSearchModel.setStoreInventoryFilter(StoreInventoryFilter)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#setstoreinventoryfilterstoreinventoryfilter). Compared to
[ProductSearchModel.setInventoryListIDs(List)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchModel.md#setinventorylistidslist) the store inventory filter allows a customization of the
inventory parameter name and the inventory list ID values for URL generations. A StoreInventoryFilterValue provides
the mapping between a semantic value e.g. store1,store2 or Burlington,Boston to the related real inventory list ID.


Example custom URL: city=Burlington|Boston



```
new dw.catalog.StoreInventoryFilter("city",
    new dw.util.ArrayList(
        new dw.catalog.StoreInventoryFilterValue("Burlington","inventory_store_store9"),
        new dw.catalog.StoreInventoryFilterValue("Boston","inventory_store_store8")
));
```



## Property Summary

| Property | Description |
| --- | --- |
| [inventoryListID](#inventorylistid): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the real inventory list ID of this store inventory filter value. |
| [semanticInventoryID](#semanticinventoryid): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the semantic inventory ID of this store inventory filter value. |

## Constructor Summary

| Constructor | Description |
| --- | --- |
| [StoreInventoryFilterValue](#storeinventoryfiltervaluestring-string)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | <p>  Creates a new StoreInventoryFilterValue instance for the semantic inventory ID and real inventory list ID. |

## Method Summary

| Method | Description |
| --- | --- |
| [getInventoryListID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.StoreInventoryFilterValue.md#getinventorylistid)() | Returns the real inventory list ID of this store inventory filter value. |
| [getSemanticInventoryID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.StoreInventoryFilterValue.md#getsemanticinventoryid)() | Returns the semantic inventory ID of this store inventory filter value. |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Property Details

### inventoryListID
- inventoryListID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the real inventory list ID of this store inventory filter value.


---

### semanticInventoryID
- semanticInventoryID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the semantic inventory ID of this store inventory filter value.


---

## Constructor Details

### StoreInventoryFilterValue(String, String)
- StoreInventoryFilterValue(semanticInventoryListID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), inventoryListID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))
  - : 
      
      Creates a new StoreInventoryFilterValue instance for the semantic inventory ID and real inventory list ID.


    **Parameters:**
    - semanticInventoryListID - The semantic inventory list ID of this store inventory filter value.
    - inventoryListID - The real inventory list ID to filter the search result on.

    **Throws:**
    - NullArgumentException - in case of missing required parameter.


---

## Method Details

### getInventoryListID()
- getInventoryListID(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the real inventory list ID of this store inventory filter value.

    **Returns:**
    - the real inventory list ID of this store inventory filter value.


---

### getSemanticInventoryID()
- getSemanticInventoryID(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the semantic inventory ID of this store inventory filter value.

    **Returns:**
    - the semantic inventory ID of this store inventory filter value.


---


