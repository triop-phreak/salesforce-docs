---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7bb16e0532907b31611ace4fc6d03a0fd32f2e8fefc901bff6ee12b632f7d307
title: Class ProductInventoryMgr
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.catalog.ProductInventoryMgr.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductInventoryMgr.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 268d0ac29d9c432f2b438ec95c5ddd6756e651b7d738a6c24aa18c85e34802f2
products:
  - B2C Commerce
---

# Class ProductInventoryMgr

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.catalog.ProductInventoryMgr](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductInventoryMgr.md)

This manager provides access to inventory-related objects.


## Constant Summary

| Constant | Description |
| --- | --- |
| [INTEGRATIONMODE_B2C](#integrationmode_b2c): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "B2C" | Integration mode 'B2C' - using B2C inventory, no integration with Omnichannel Inventory |
| [INTEGRATIONMODE_OCI](#integrationmode_oci): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "OCI" | Integration mode 'OCI' - integration with Omnichannel Inventory enabled |
| [INTEGRATIONMODE_OCI_CACHE](#integrationmode_oci_cache): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "OCI_CACHE" | Integration mode 'OCI\_CACHE' - using B2C inventory, initializing cache as preparation for integration with  Omnichannel Inventory |

## Property Summary

| Property | Description |
| --- | --- |
| [inventoryIntegrationMode](#inventoryintegrationmode): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the current inventory integration mode as one of  <ul>  <li>[INTEGRATIONMODE_B2C](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductInventoryMgr.md#integrationmode_b2c)</li>  <li>[INTEGRATIONMODE_OCI_CACHE](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductInventoryMgr.md#integrationmode_oci_cache)</li>  <li>[INTEGRATIONMODE_OCI](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductInventoryMgr.md#integrationmode_oci)</li>  </ul> |
| [inventoryList](#inventorylist): [ProductInventoryList](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductInventoryList.md) `(read-only)` | Returns the inventory list assigned to the current site or null if no inventory list is assigned to the current  site. |

## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

| Method | Description |
| --- | --- |
| static [getInventoryIntegrationMode](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductInventoryMgr.md#getinventoryintegrationmode)() | Returns the current inventory integration mode as one of  <ul>  <li>[INTEGRATIONMODE_B2C](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductInventoryMgr.md#integrationmode_b2c)</li>  <li>[INTEGRATIONMODE_OCI_CACHE](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductInventoryMgr.md#integrationmode_oci_cache)</li>  <li>[INTEGRATIONMODE_OCI](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductInventoryMgr.md#integrationmode_oci)</li>  </ul> |
| static [getInventoryList](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductInventoryMgr.md#getinventorylist)() | Returns the inventory list assigned to the current site or null if no inventory list is assigned to the current  site. |
| static [getInventoryList](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductInventoryMgr.md#getinventoryliststring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Returns the inventory list with the passed ID or null if no inventory list exists with that ID. |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Constant Details

### INTEGRATIONMODE_B2C

- INTEGRATIONMODE_B2C: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "B2C"
  - : Integration mode 'B2C' - using B2C inventory, no integration with Omnichannel Inventory


---

### INTEGRATIONMODE_OCI

- INTEGRATIONMODE_OCI: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "OCI"
  - : Integration mode 'OCI' - integration with Omnichannel Inventory enabled


---

### INTEGRATIONMODE_OCI_CACHE

- INTEGRATIONMODE_OCI_CACHE: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "OCI_CACHE"
  - : Integration mode 'OCI\_CACHE' - using B2C inventory, initializing cache as preparation for integration with
      Omnichannel Inventory



---

## Property Details

### inventoryIntegrationMode
- inventoryIntegrationMode: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the current inventory integration mode as one of
      
      - [INTEGRATIONMODE_B2C](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductInventoryMgr.md#integrationmode_b2c)
      - [INTEGRATIONMODE_OCI_CACHE](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductInventoryMgr.md#integrationmode_oci_cache)
      - [INTEGRATIONMODE_OCI](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductInventoryMgr.md#integrationmode_oci)



---

### inventoryList
- inventoryList: [ProductInventoryList](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductInventoryList.md) `(read-only)`
  - : Returns the inventory list assigned to the current site or null if no inventory list is assigned to the current
      site.



---

## Method Details

### getInventoryIntegrationMode()
- static getInventoryIntegrationMode(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the current inventory integration mode as one of
      
      - [INTEGRATIONMODE_B2C](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductInventoryMgr.md#integrationmode_b2c)
      - [INTEGRATIONMODE_OCI_CACHE](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductInventoryMgr.md#integrationmode_oci_cache)
      - [INTEGRATIONMODE_OCI](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductInventoryMgr.md#integrationmode_oci)


    **Returns:**
    - The current inventory integration mode as a constant String.


---

### getInventoryList()
- static getInventoryList(): [ProductInventoryList](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductInventoryList.md)
  - : Returns the inventory list assigned to the current site or null if no inventory list is assigned to the current
      site.


    **Returns:**
    - The ProductInventoryList assigned to the current site, or null.


---

### getInventoryList(String)
- static getInventoryList(listID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [ProductInventoryList](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductInventoryList.md)
  - : Returns the inventory list with the passed ID or null if no inventory list exists with that ID.

    **Parameters:**
    - listID - The ID of the inventory list to retrieve.

    **Returns:**
    - The ProductInventoryList identified by listID, or null.


---


