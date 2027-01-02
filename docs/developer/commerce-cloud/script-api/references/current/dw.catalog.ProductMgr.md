---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 702f2b7000fc882b7e99a6b423cddd94939a62295a3405209547d79cbfb6dfbf
title: Class ProductMgr
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.catalog.ProductMgr.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductMgr.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 852751e9e8b346834604ef313de1e42b075a17aa73fc899e9ed4e85bf796ee31
products:
  - B2C Commerce
---

# Class ProductMgr

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.catalog.ProductMgr](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductMgr.md)

Provides helper methods for getting products based on Product ID or [Catalog](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Catalog.md).


## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

| Method | Description |
| --- | --- |
| static [getProduct](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductMgr.md#getproductstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Returns the product with the specified id. |
| static [queryAllSiteProducts](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductMgr.md#queryallsiteproducts)() | Returns all products assigned to the current site. |
| static [queryAllSiteProductsSorted](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductMgr.md#queryallsiteproductssorted)() | Returns all products assigned to the current site. |
| static [queryProductsInCatalog](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductMgr.md#queryproductsincatalogcatalog)([Catalog](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Catalog.md)) | Returns all products assigned to the the specified catalog, where  assignment has the same meaning as it does for queryAllSiteProducts(). |
| static [queryProductsInCatalogSorted](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductMgr.md#queryproductsincatalogsortedcatalog)([Catalog](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Catalog.md)) | Returns all products assigned to the the specified catalog. |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Method Details

### getProduct(String)
- static getProduct(productID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [Product](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md)
  - : Returns the product with the specified id.

    **Parameters:**
    - productID - the product identifier.

    **Returns:**
    - Product for specified id or null


---

### queryAllSiteProducts()
- static queryAllSiteProducts(): [SeekableIterator](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.SeekableIterator.md)
  - : Returns all products assigned to the current site.
      
      
      A product is assigned to a site if 
      
      
      - it is assigned to at least one category of the site catalog or
      - it is a variant and it's master product is assigned to the current site
      
      
      
      It is strongly recommended to call `close()` on the returned SeekableIterator
      if not all of its elements are being retrieved. This will ensure the proper cleanup of system resources.


    **Returns:**
    - Iterator of all site products

    **See Also:**
    - [SeekableIterator.close()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.SeekableIterator.md#close)


---

### queryAllSiteProductsSorted()
- static queryAllSiteProductsSorted(): [SeekableIterator](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.SeekableIterator.md)
  - : Returns all products assigned to the current site.
      
      
      Works like queryAllSiteProducts(), but additionally sorts the result set
      by product ID.
      
      
      It is strongly recommended to call `close()` on the returned SeekableIterator
      if not all of its elements are being retrieved. This will ensure the proper cleanup of system resources.


    **Returns:**
    - Iterator of all site products sorted by product ID.

    **See Also:**
    - [SeekableIterator.close()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.SeekableIterator.md#close)


---

### queryProductsInCatalog(Catalog)
- static queryProductsInCatalog(catalog: [Catalog](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Catalog.md)): [SeekableIterator](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.SeekableIterator.md)
  - : Returns all products assigned to the the specified catalog, where
      assignment has the same meaning as it does for queryAllSiteProducts().
      
      
      It is strongly recommended to call `close()` on the returned SeekableIterator
      if not all of its elements are being retrieved. This will ensure the proper cleanup of system resources.


    **Parameters:**
    - catalog - The catalog whose assigned products should be returned.

    **Returns:**
    - Iterator of all products assigned to specified catalog.

    **See Also:**
    - [SeekableIterator.close()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.SeekableIterator.md#close)


---

### queryProductsInCatalogSorted(Catalog)
- static queryProductsInCatalogSorted(catalog: [Catalog](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Catalog.md)): [SeekableIterator](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.SeekableIterator.md)
  - : Returns all products assigned to the the specified catalog.
      Works like queryProductsInCatalog(), but additionally sorts the result
      set by product ID.
      
      
      It is strongly recommended to call `close()` on the returned SeekableIterator
      if not all of its elements are being retrieved. This will ensure the proper cleanup of system resources.


    **Parameters:**
    - catalog - The catalog whose assigned products should be returned.

    **Returns:**
    - Iterator of all products assigned to specified catalog sorted by
              product ID.


    **See Also:**
    - [SeekableIterator.close()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.SeekableIterator.md#close)


---


