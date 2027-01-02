---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6258046a3e8262908dcabd10d244277144c718bf8939bd9d90d6721eaf182251
title: Class ProductAvailabilityModel
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.catalog.ProductAvailabilityModel.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductAvailabilityModel.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 68e8656ffe3ff5102d40e6d1c98ae645ff6aa9bd1f5bbc3f0bdb87518900ffb5
products:
  - B2C Commerce
---

# Class ProductAvailabilityModel

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.catalog.ProductAvailabilityModel](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductAvailabilityModel.md)

The ProductAvailabilityModel provides methods for retrieving all information
on availability of a single product.



When using Omnichannel Inventory (OCI):

- OCI supports backorders, but does not support preorders or perpetual availability. OCI refers to expected  restocks as Future inventory.
- OCI uses an eventual consistency model with asynchronous inventory data updates. Your code must not assume that  inventory-affecting actions, such as placing orders, will immediately change inventory levels.



## Constant Summary

| Constant | Description |
| --- | --- |
| [AVAILABILITY_STATUS_BACKORDER](#availability_status_backorder): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "BACKORDER" | Indicates that the product stock has run out, but will be replenished, and is therefore available for ordering. |
| [AVAILABILITY_STATUS_IN_STOCK](#availability_status_in_stock): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "IN_STOCK" | Indicates that the product is in stock and available for ordering. |
| [AVAILABILITY_STATUS_NOT_AVAILABLE](#availability_status_not_available): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "NOT_AVAILABLE" | Indicates that the product is not currently available for ordering. |
| [AVAILABILITY_STATUS_PREORDER](#availability_status_preorder): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "PREORDER" | Indicates that the product is not yet in stock but is available for ordering. |

## Property Summary

| Property | Description |
| --- | --- |
| [SKUCoverage](#skucoverage): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)` | Returns the SKU coverage of the product. |
| [availability](#availability): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)` | Returns the availability of the product, which roughly defined is the  ratio of the original stock that is still available to sell. |
| [availabilityStatus](#availabilitystatus): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the availability-status for the minimum-orderable-quantity (MOQ) of  the product. |
| [inStock](#instock): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)` | Convenience method for [isInStock(Number)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductAvailabilityModel.md#isinstocknumber). |
| [inventoryRecord](#inventoryrecord): [ProductInventoryRecord](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductInventoryRecord.md) `(read-only)` | Returns the ProductInventoryRecord for the Product associated  with this model. |
| [orderable](#orderable): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)` | Convenience method for [isOrderable(Number)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductAvailabilityModel.md#isorderablenumber). |
| [timeToOutOfStock](#timetooutofstock): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)` | Returns the number of hours before the product is expected to go out  of stock. |

## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

| Method | Description |
| --- | --- |
| [getAvailability](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductAvailabilityModel.md#getavailability)() | Returns the availability of the product, which roughly defined is the  ratio of the original stock that is still available to sell. |
| [getAvailabilityLevels](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductAvailabilityModel.md#getavailabilitylevelsnumber)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | <p>Returns an instance of [ProductAvailabilityLevels](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductAvailabilityLevels.md),  where each available quantity represents a part of the input quantity. |
| [getAvailabilityStatus](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductAvailabilityModel.md#getavailabilitystatus)() | Returns the availability-status for the minimum-orderable-quantity (MOQ) of  the product. |
| [getInventoryRecord](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductAvailabilityModel.md#getinventoryrecord)() | Returns the ProductInventoryRecord for the Product associated  with this model. |
| [getSKUCoverage](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductAvailabilityModel.md#getskucoverage)() | Returns the SKU coverage of the product. |
| [getTimeToOutOfStock](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductAvailabilityModel.md#gettimetooutofstock)() | Returns the number of hours before the product is expected to go out  of stock. |
| [isInStock](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductAvailabilityModel.md#isinstock)() | Convenience method for [isInStock(Number)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductAvailabilityModel.md#isinstocknumber). |
| [isInStock](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductAvailabilityModel.md#isinstocknumber)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Returns true if the Product is in-stock in the given quantity. |
| [isOrderable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductAvailabilityModel.md#isorderable)() | Convenience method for [isOrderable(Number)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductAvailabilityModel.md#isorderablenumber). |
| [isOrderable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductAvailabilityModel.md#isorderablenumber)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Returns true if the Product is currently online (based on its online flag  and online dates) and the specified quantity does not exceed the quantity  available for sale, and returns false otherwise. |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Constant Details

### AVAILABILITY_STATUS_BACKORDER

- AVAILABILITY_STATUS_BACKORDER: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "BACKORDER"
  - : Indicates that the product stock has run out, but will be replenished, and is therefore available for ordering.


---

### AVAILABILITY_STATUS_IN_STOCK

- AVAILABILITY_STATUS_IN_STOCK: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "IN_STOCK"
  - : Indicates that the product is in stock and available for ordering.


---

### AVAILABILITY_STATUS_NOT_AVAILABLE

- AVAILABILITY_STATUS_NOT_AVAILABLE: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "NOT_AVAILABLE"
  - : Indicates that the product is not currently available for ordering.


---

### AVAILABILITY_STATUS_PREORDER

- AVAILABILITY_STATUS_PREORDER: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "PREORDER"
  - : Indicates that the product is not yet in stock but is available for ordering.


---

## Property Details

### SKUCoverage
- SKUCoverage: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)`
  - : Returns the SKU coverage of the product.  The basic formula for a
      master product is the ratio of online variations that are in stock
      to the total number of online variations.  The following specific rules
      apply for standard products:
      
      - If the product is in stock this method returns the availability of the product.
      - If the product is out of stock this method returns 0.
      
      The following rules apply for special product types:
      
      - For a master product this method returns the average SKU coverage  of its online variations.
      - For a master product with no online variations this method returns 0.
      - For a product set this method returns the ratio of orderable SKUs in the product set  over the total number of online SKUs in the product set. 
      - For a product set with no online products this method returns 0.
      - For a product bundle this method returns 1 if all of the bundled  products are online, and 0 otherwise.
      - For a product bundle with no online bundled products this method  returns 0.



---

### availability
- availability: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)`
  - : Returns the availability of the product, which roughly defined is the
      ratio of the original stock that is still available to sell.  The basic
      formula, if the current site uses an
      inventory list, is the ATS quantity divided by allocation
      amount. If the product is not orderable at all this method returns 0.
      The following specific rules apply for standard products:
      
      - If inventory lists are in use:      
        - If no inventory record exists and the inventory list default-in-stock flag is true this method returns 1.
        - If no inventory record exists the inventory list default-in-stock flag is false this method returns 0.
        - If the product is not available this method returns 0.
        - If the product is perpetually available this method returns 1.
        - Otherwise, this method returns ATS / (allocation + preorderBackorderAllocation). (Values from [ProductInventoryRecord](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductInventoryRecord.md).)
      
      
      If inventory lists are not in use the method returns 0.
      
      The following rules apply for special product types:
      
      - For a master product this method returns the average availability  of its online variations.
      - For a master product with no online variations this method returns 0.
      - For a master product with own inventory record the rules of the standard  products apply. Note: In this case the availability of the variations is not considered.
      - For a product set this method returns the greatest availability of  the online products in the set.
      - For a product set with no online products this method returns 0.
      - For a product set with an inventory record the rules of the standard  products apply. Note: In this case the availability of the set products is not considered.
      - For a bundle, this method returns the least availability of the bundled  products according to their bundled quantity and if it exist also from  the bundle inventory record.



---

### availabilityStatus
- availabilityStatus: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the availability-status for the minimum-orderable-quantity (MOQ) of
      the product.  The MOQ essentially represents a single orderable unit, and
      therefore can be represented by a single availability-status.  This
      method is essentially a convenience method.  The same information
      can be retrieved by calling [getAvailabilityLevels(Number)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductAvailabilityModel.md#getavailabilitylevelsnumber)
      with the MOQ of the product as the parameter and then retrieving the
      single status from the returned map.
      
      This method is typically used to display a product's availability in
      the catalog when the order quantity is not known.



---

### inStock
- inStock: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : Convenience method for [isInStock(Number)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductAvailabilityModel.md#isinstocknumber). Returns true, if the
      Product is available in the minimum-order-quantity. If the product does
      not have a minimum-order-quantity defined, in-stock is checked for a
      quantity value 1.



---

### inventoryRecord
- inventoryRecord: [ProductInventoryRecord](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductInventoryRecord.md) `(read-only)`
  - : Returns the ProductInventoryRecord for the Product associated
      with this model.



---

### orderable
- orderable: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : Convenience method for [isOrderable(Number)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductAvailabilityModel.md#isorderablenumber). Returns true if the
      Product is currently online (based on its online flag and online dates)
      and is orderable in its minimum-order-quantity. If the product does not
      have a minimum-order-quantity specified, then 1 is used. The method
      returns false otherwise.
      
      
      Note: Orderable status is more general than in-stock status. A product
      may be out-of-stock but orderable because it is back-orderable or
      pre-orderable.



---

### timeToOutOfStock
- timeToOutOfStock: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)`
  - : Returns the number of hours before the product is expected to go out
      of stock.  The basic formula is the ATS quantity divided by the
      sales velocity for the most recent day.  The following specific rules
      apply for standard products:
      
      - If the product is out of stock this method returns 0.
      - If the product is perpetually available this method returns 1.
      - If the sales velocity or ATS is not available this method returns 0.
      - Otherwise this method returns ATS / sales velocity.
      
      The following rules apply for special product types:
      
      - For a master product this method returns the greatest time to out  of stock of its online variations.
      - For a master product with no online variations this method returns 0.
      - For a product set this method returns the greatest time to out  of stock of the online products in the set.
      - For a product set with no online products this method returns 0.
      - For a bundle with no product inventory record, this method returns  the least time to out of stock of the online bundled products.
      - For a bundle with no product inventory record, and no online  bundled products, this method returns 0.



---

## Method Details

### getAvailability()
- getAvailability(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the availability of the product, which roughly defined is the
      ratio of the original stock that is still available to sell.  The basic
      formula, if the current site uses an
      inventory list, is the ATS quantity divided by allocation
      amount. If the product is not orderable at all this method returns 0.
      The following specific rules apply for standard products:
      
      - If inventory lists are in use:      
        - If no inventory record exists and the inventory list default-in-stock flag is true this method returns 1.
        - If no inventory record exists the inventory list default-in-stock flag is false this method returns 0.
        - If the product is not available this method returns 0.
        - If the product is perpetually available this method returns 1.
        - Otherwise, this method returns ATS / (allocation + preorderBackorderAllocation). (Values from [ProductInventoryRecord](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductInventoryRecord.md).)
      
      
      If inventory lists are not in use the method returns 0.
      
      The following rules apply for special product types:
      
      - For a master product this method returns the average availability  of its online variations.
      - For a master product with no online variations this method returns 0.
      - For a master product with own inventory record the rules of the standard  products apply. Note: In this case the availability of the variations is not considered.
      - For a product set this method returns the greatest availability of  the online products in the set.
      - For a product set with no online products this method returns 0.
      - For a product set with an inventory record the rules of the standard  products apply. Note: In this case the availability of the set products is not considered.
      - For a bundle, this method returns the least availability of the bundled  products according to their bundled quantity and if it exist also from  the bundle inventory record.



---

### getAvailabilityLevels(Number)
- getAvailabilityLevels(quantity: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [ProductAvailabilityLevels](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductAvailabilityLevels.md)
  - : 
      Returns an instance of [ProductAvailabilityLevels](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductAvailabilityLevels.md),
      where each available quantity represents a part of the input quantity.
      This method is typically used to display availability information in
      the context of a known order quantity, e.g. a shopping cart.
      
      
      
      For example, if for a given product
      there are 3 pieces in stock with no pre/backorder handling specified,
      and the order quantity is 10, then the return instance would have the
      following state:
      
      - [ProductAvailabilityLevels.getInStock()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductAvailabilityLevels.md#getinstock)- 3
      - [ProductAvailabilityLevels.getPreorder()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductAvailabilityLevels.md#getpreorder)- 0
      - [ProductAvailabilityLevels.getBackorder()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductAvailabilityLevels.md#getbackorder)- 0
      - [ProductAvailabilityLevels.getNotAvailable()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductAvailabilityLevels.md#getnotavailable)- 7
      
      
      The following assertions can be made about the state of the returned instance.
      
      - Between 1 and 3 levels are non-zero.
      - The sum of the levels equals the input quantity.
      - [ProductAvailabilityLevels.getPreorder()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductAvailabilityLevels.md#getpreorder)or [ProductAvailabilityLevels.getBackorder()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductAvailabilityLevels.md#getbackorder)may be available, but not both.
      
      
      
      
      
      Product bundles are handled specially:  The availability of product
      bundles is calculated based on the availability of the bundled products.
      Therefore, if a bundle contains products that are not in stock, then
      the bundle itself is not in stock.  If all the products in the bundle
      are on backorder, then the bundle itself is backordered.  If a product
      bundle has its own inventory record, then this record may
      further limit the availability.  If a bundle has no record, then
      only the records of the bundled products are considered.
      
      
      
      Product masters and product sets without an own inventory record are
      handled specially too:   The availability is calculated based on the
      availability of the variants or set products. A product master or product
      set is in stock as soon as one of its variants or set products is in stock.
      Each product master or product set availability level reflects the sum of
      the variant or set product availability levels up to the specified quantity.
      
      
      
      Product masters or product sets with own inventory record are handled like
      standard products. The availability of the variants or set products is not
      considered. (Such an inventory scenario should be avoided.)
      
      
      
      Offline products are always unavailable and will result in returned
      levels that are all unavailable.
      
      
      When using Omnichannel Inventory (OCI), future restocks provided by OCI are mapped to
      [AVAILABILITY_STATUS_BACKORDER](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductAvailabilityModel.md#availability_status_backorder). For more information, see the comments for
      [ProductInventoryRecord](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductInventoryRecord.md).


    **Parameters:**
    - quantity - The quantity to evaluate.

    **Returns:**
    - an instance of ProductAvailabilityLevels, which encapsulates the number
      of items for each relevant availability-status.


    **Throws:**
    - IllegalArgumentException - if the specified quantity is less or equal than zero

    **See Also:**
    - [ProductAvailabilityLevels](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductAvailabilityLevels.md)


---

### getAvailabilityStatus()
- getAvailabilityStatus(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the availability-status for the minimum-orderable-quantity (MOQ) of
      the product.  The MOQ essentially represents a single orderable unit, and
      therefore can be represented by a single availability-status.  This
      method is essentially a convenience method.  The same information
      can be retrieved by calling [getAvailabilityLevels(Number)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductAvailabilityModel.md#getavailabilitylevelsnumber)
      with the MOQ of the product as the parameter and then retrieving the
      single status from the returned map.
      
      This method is typically used to display a product's availability in
      the catalog when the order quantity is not known.


    **Returns:**
    - the availability-status.


---

### getInventoryRecord()
- getInventoryRecord(): [ProductInventoryRecord](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductInventoryRecord.md)
  - : Returns the ProductInventoryRecord for the Product associated
      with this model.


    **Returns:**
    - the ProductInventoryRecord or null if there is none.


---

### getSKUCoverage()
- getSKUCoverage(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the SKU coverage of the product.  The basic formula for a
      master product is the ratio of online variations that are in stock
      to the total number of online variations.  The following specific rules
      apply for standard products:
      
      - If the product is in stock this method returns the availability of the product.
      - If the product is out of stock this method returns 0.
      
      The following rules apply for special product types:
      
      - For a master product this method returns the average SKU coverage  of its online variations.
      - For a master product with no online variations this method returns 0.
      - For a product set this method returns the ratio of orderable SKUs in the product set  over the total number of online SKUs in the product set. 
      - For a product set with no online products this method returns 0.
      - For a product bundle this method returns 1 if all of the bundled  products are online, and 0 otherwise.
      - For a product bundle with no online bundled products this method  returns 0.



---

### getTimeToOutOfStock()
- getTimeToOutOfStock(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the number of hours before the product is expected to go out
      of stock.  The basic formula is the ATS quantity divided by the
      sales velocity for the most recent day.  The following specific rules
      apply for standard products:
      
      - If the product is out of stock this method returns 0.
      - If the product is perpetually available this method returns 1.
      - If the sales velocity or ATS is not available this method returns 0.
      - Otherwise this method returns ATS / sales velocity.
      
      The following rules apply for special product types:
      
      - For a master product this method returns the greatest time to out  of stock of its online variations.
      - For a master product with no online variations this method returns 0.
      - For a product set this method returns the greatest time to out  of stock of the online products in the set.
      - For a product set with no online products this method returns 0.
      - For a bundle with no product inventory record, this method returns  the least time to out of stock of the online bundled products.
      - For a bundle with no product inventory record, and no online  bundled products, this method returns 0.



---

### isInStock()
- isInStock(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Convenience method for [isInStock(Number)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductAvailabilityModel.md#isinstocknumber). Returns true, if the
      Product is available in the minimum-order-quantity. If the product does
      not have a minimum-order-quantity defined, in-stock is checked for a
      quantity value 1.


    **Returns:**
    - true if the Product is in stock, otherwise false.


---

### isInStock(Number)
- isInStock(quantity: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Returns true if the Product is in-stock in the given quantity. This is
      determined as follows:
      
      1. If the product is not currently online (based on its online flag and   online dates), then return false.
      2. If there is no inventory-list for the current site, then return   false.
      3. If there is no inventory-record for the product, then return the   default setting on the inventory-list.
      4. If there is no allocation-amount on the inventory-record, then return   the value of the perpetual-flag.
      5. If there is an allocation-amount, but the perpetual-flag is true,   then return true.
      6. If the quantity is less than or equal to the stock-level, then return   true.
      7. Otherwise return false.


    **Parameters:**
    - quantity - the quantity that is requested

    **Returns:**
    - true if the Product is in-stock.

    **Throws:**
    - Exception - if the specified quantity is less or equal than zero


---

### isOrderable()
- isOrderable(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Convenience method for [isOrderable(Number)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductAvailabilityModel.md#isorderablenumber). Returns true if the
      Product is currently online (based on its online flag and online dates)
      and is orderable in its minimum-order-quantity. If the product does not
      have a minimum-order-quantity specified, then 1 is used. The method
      returns false otherwise.
      
      
      Note: Orderable status is more general than in-stock status. A product
      may be out-of-stock but orderable because it is back-orderable or
      pre-orderable.


    **Returns:**
    - true if the Product is orderable for the minimum-order-quantity
              of the product.



---

### isOrderable(Number)
- isOrderable(quantity: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Returns true if the Product is currently online (based on its online flag
      and online dates) and the specified quantity does not exceed the quantity
      available for sale, and returns false otherwise.
      
      
      Note: Orderable status is more general than in-stock status. A product
      may be out-of-stock but orderable because it is back-orderable or
      pre-orderable.


    **Parameters:**
    - quantity - the quantity to test against.

    **Returns:**
    - true if the item can be ordered in the specified quantity.

    **Throws:**
    - Exception - if the specified quantity is less or equal than zero


---


