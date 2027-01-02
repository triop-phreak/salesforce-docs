---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 391f405af8675474b927ad9d05a04ecda1d526d37f2e902f00202dd8cd189674
title: Class ProductListItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.customer.ProductListItem.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.ProductListItem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4bebc851be3110987cf364f3fb6d31837291bc7982a0478c3ec20ea31615efdc
products:
  - B2C Commerce
---

# Class ProductListItem

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.object.PersistentObject](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.PersistentObject.md)
    - [dw.object.ExtensibleObject](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.ExtensibleObject.md)
      - [dw.customer.ProductListItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.ProductListItem.md)

An item in a product list.  Types of items are:


- An item that references a product via the product's SKU.
- An item that represents a gift certificate.



## Constant Summary

| Constant | Description |
| --- | --- |
| [TYPE_GIFT_CERTIFICATE](#type_gift_certificate): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 2 | Constant representing a gift certificate list item type. |
| [TYPE_PRODUCT](#type_product): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 1 | Constant representing a product list item type. |

## Property Summary

| Property | Description |
| --- | --- |
| [ID](#id): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the unique system generated ID of the object. |
| [list](#list): [ProductList](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.ProductList.md) `(read-only)` | Returns the product list that this item belongs to. |
| [priority](#priority): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) | Specify the priority level for the item. |
| [product](#product): [Product](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md) | Returns the referenced product for this item. |
| [productID](#productid): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the ID of the product referenced by this item. |
| [productOptionModel](#productoptionmodel): [ProductOptionModel](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductOptionModel.md) | Returns the ProductOptionModel for the product associated with this item,  or null if there is no valid product associated with this item. |
| [public](#public): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) | A flag, typically used to determine whether the item should display  in a customer's view of the list (as opposed to the list owner's view). |
| [purchasedQuantity](#purchasedquantity): [Quantity](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Quantity.md) `(read-only)` | Returns the sum of the quantities of all the individual purchase records  for this item. |
| [purchasedQuantityValue](#purchasedquantityvalue): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)` | Returns the value part of the underlying purchased quantity object, as distinct  from the unit. |
| [purchases](#purchases): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)` | Returns all purchases made for this item. |
| [quantity](#quantity): [Quantity](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Quantity.md) | Returns the quantity of the item. |
| [quantityValue](#quantityvalue): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) | Returns the value part of the underlying quantity object, as distinct  from the unit. |
| [type](#type): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)` | Returns the type of this product list item. |

## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

| Method | Description |
| --- | --- |
| [createPurchase](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.ProductListItem.md#createpurchasenumber-string)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Create a purchase record for this item. |
| [getID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.ProductListItem.md#getid)() | Returns the unique system generated ID of the object. |
| [getList](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.ProductListItem.md#getlist)() | Returns the product list that this item belongs to. |
| [getPriority](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.ProductListItem.md#getpriority)() | Specify the priority level for the item. |
| [getProduct](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.ProductListItem.md#getproduct)() | Returns the referenced product for this item. |
| [getProductID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.ProductListItem.md#getproductid)() | Returns the ID of the product referenced by this item. |
| [getProductOptionModel](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.ProductListItem.md#getproductoptionmodel)() | Returns the ProductOptionModel for the product associated with this item,  or null if there is no valid product associated with this item. |
| [getPurchasedQuantity](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.ProductListItem.md#getpurchasedquantity)() | Returns the sum of the quantities of all the individual purchase records  for this item. |
| [getPurchasedQuantityValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.ProductListItem.md#getpurchasedquantityvalue)() | Returns the value part of the underlying purchased quantity object, as distinct  from the unit. |
| [getPurchases](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.ProductListItem.md#getpurchases)() | Returns all purchases made for this item. |
| [getQuantity](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.ProductListItem.md#getquantity)() | Returns the quantity of the item. |
| [getQuantityValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.ProductListItem.md#getquantityvalue)() | Returns the value part of the underlying quantity object, as distinct  from the unit. |
| [getType](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.ProductListItem.md#gettype)() | Returns the type of this product list item. |
| [isPublic](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.ProductListItem.md#ispublic)() | A flag, typically used to determine whether the item should display  in a customer's view of the list (as opposed to the list owner's view). |
| [setPriority](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.ProductListItem.md#setprioritynumber)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Specify the priority level for the item. |
| ~~[setProduct](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.ProductListItem.md#setproductproduct)([Product](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md))~~ | Sets the referenced product for this item by storing the product's id. |
| [setProductOptionModel](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.ProductListItem.md#setproductoptionmodelproductoptionmodel)([ProductOptionModel](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductOptionModel.md)) | Store a product option model with this object. |
| [setPublic](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.ProductListItem.md#setpublicboolean)([Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)) | Typically used to determine if the item is visible to other customers. |
| ~~[setQuantity](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.ProductListItem.md#setquantityquantity)([Quantity](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Quantity.md))~~ | Sets the quantity of the item. |
| [setQuantityValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.ProductListItem.md#setquantityvaluenumber)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Set the value part of the underlying quantity object, as distinct from  the unit. |

### Methods inherited from class ExtensibleObject

[describe](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.ExtensibleObject.md#describe), [getCustom](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.ExtensibleObject.md#getcustom)
### Methods inherited from class PersistentObject

[getCreationDate](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.PersistentObject.md#getcreationdate), [getLastModified](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.PersistentObject.md#getlastmodified), [getUUID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.PersistentObject.md#getuuid)
### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Constant Details

### TYPE_GIFT_CERTIFICATE

- TYPE_GIFT_CERTIFICATE: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 2
  - : Constant representing a gift certificate list item type.


---

### TYPE_PRODUCT

- TYPE_PRODUCT: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 1
  - : Constant representing a product list item type.


---

## Property Details

### ID
- ID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the unique system generated ID of the object.


---

### list
- list: [ProductList](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.ProductList.md) `(read-only)`
  - : Returns the product list that this item belongs to.


---

### priority
- priority: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Specify the priority level for the item.  Typically the lower the
      number, the higher the priority. This can be used by the owner of the product list
      to express which items he/she likes to get purchased first.



---

### product
- product: [Product](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md)
  - : Returns the referenced product for this item.  The reference is made
      via the product ID attribute.  This method returns null if there is
      no such product in the system or if the product exists but is not
      assigned to the site catalog.



---

### productID
- productID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the ID of the product referenced by this item.
      This attribute is set when a product is assigned via setProduct().
      It is possible for the ID to reference a product that doesn't exist
      anymore.  In this case getProduct() would return null.



---

### productOptionModel
- productOptionModel: [ProductOptionModel](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductOptionModel.md)
  - : Returns the ProductOptionModel for the product associated with this item,
      or null if there is no valid product associated with this item.



---

### public
- public: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : A flag, typically used to determine whether the item should display
      in a customer's view of the list (as opposed to the list owner's view).



---

### purchasedQuantity
- purchasedQuantity: [Quantity](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Quantity.md) `(read-only)`
  - : Returns the sum of the quantities of all the individual purchase records
      for this item.



---

### purchasedQuantityValue
- purchasedQuantityValue: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)`
  - : Returns the value part of the underlying purchased quantity object, as distinct
      from the unit.



---

### purchases
- purchases: [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)`
  - : Returns all purchases made for this item.


---

### quantity
- quantity: [Quantity](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Quantity.md)
  - : Returns the quantity of the item.
      The quantity is the number of products or gift certificates
      that get shipped when purchasing this product list item.



---

### quantityValue
- quantityValue: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the value part of the underlying quantity object, as distinct
      from the unit.



---

### type
- type: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)`
  - : Returns the type of this product list item.


---

## Method Details

### createPurchase(Number, String)
- createPurchase(quantity: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), purchaserName: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [ProductListItemPurchase](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.ProductListItemPurchase.md)
  - : Create a purchase record for this item.

    **Parameters:**
    - quantity - The number of items purchased.
    - purchaserName - The name of the purchaser.

    **Returns:**
    - the purchase record.


---

### getID()
- getID(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the unique system generated ID of the object.

    **Returns:**
    - the ID of object.


---

### getList()
- getList(): [ProductList](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.ProductList.md)
  - : Returns the product list that this item belongs to.

    **Returns:**
    - the list.


---

### getPriority()
- getPriority(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Specify the priority level for the item.  Typically the lower the
      number, the higher the priority. This can be used by the owner of the product list
      to express which items he/she likes to get purchased first.


    **Returns:**
    - the specified priority level.


---

### getProduct()
- getProduct(): [Product](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md)
  - : Returns the referenced product for this item.  The reference is made
      via the product ID attribute.  This method returns null if there is
      no such product in the system or if the product exists but is not
      assigned to the site catalog.


    **Returns:**
    - the product referenced by this item, or null.


---

### getProductID()
- getProductID(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the ID of the product referenced by this item.
      This attribute is set when a product is assigned via setProduct().
      It is possible for the ID to reference a product that doesn't exist
      anymore.  In this case getProduct() would return null.


    **Returns:**
    - the product ID, or null if none exists.


---

### getProductOptionModel()
- getProductOptionModel(): [ProductOptionModel](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductOptionModel.md)
  - : Returns the ProductOptionModel for the product associated with this item,
      or null if there is no valid product associated with this item.


    **Returns:**
    - the associated ProductOptionModel or null.


---

### getPurchasedQuantity()
- getPurchasedQuantity(): [Quantity](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Quantity.md)
  - : Returns the sum of the quantities of all the individual purchase records
      for this item.


    **Returns:**
    - the sum of the quantities of all the individual purchase records
      for this item.



---

### getPurchasedQuantityValue()
- getPurchasedQuantityValue(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the value part of the underlying purchased quantity object, as distinct
      from the unit.


    **Returns:**
    - the value part of the underlying purchased quantity object, as distinct
      from the unit.



---

### getPurchases()
- getPurchases(): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)
  - : Returns all purchases made for this item.

    **Returns:**
    - the collection of purchase records for this item. Returns an empty list
      if this item has not been purchased yet.



---

### getQuantity()
- getQuantity(): [Quantity](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Quantity.md)
  - : Returns the quantity of the item.
      The quantity is the number of products or gift certificates
      that get shipped when purchasing this product list item.


    **Returns:**
    - the quantity of the item.


---

### getQuantityValue()
- getQuantityValue(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the value part of the underlying quantity object, as distinct
      from the unit.


    **Returns:**
    - the value part of the underlying quantity object, as distinct
      from the unit.



---

### getType()
- getType(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the type of this product list item.

    **Returns:**
    - a code that specifies the type of item (i.e. product or gift certificate).


---

### isPublic()
- isPublic(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : A flag, typically used to determine whether the item should display
      in a customer's view of the list (as opposed to the list owner's view).


    **Returns:**
    - true if the item is public.


---

### setPriority(Number)
- setPriority(priority: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): void
  - : Specify the priority level for the item.  Typically the lower the
      number, the higher the priority. This can be used by the owner of the product list
      to express which items he/she likes to get purchased first.


    **Parameters:**
    - priority - The new priority level.


---

### setProduct(Product)
- ~~setProduct(product: [Product](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md)): void~~
  - : Sets the referenced product for this item by storing the product's id.
      If null is specified, then the id is set to null.


    **Parameters:**
    - product - The referenced product for this item.

    **Deprecated:**
**warning:** Use [ProductList.createProductItem(Product)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.ProductList.md#createproductitemproduct) instead.

---

### setProductOptionModel(ProductOptionModel)
- setProductOptionModel(productOptionModel: [ProductOptionModel](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductOptionModel.md)): void
  - : Store a product option model with this object.  This stores a copy
      of the specified model, rather than an assocation to the same instance.


    **Parameters:**
    - productOptionModel - The object to store.


---

### setPublic(Boolean)
- setPublic(flag: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)): void
  - : Typically used to determine if the item is visible to other customers.

    **Parameters:**
    - flag - If true, this product list becomes visible to other customers.  If false, this product list can only be seen by the owner of the product list.


---

### setQuantity(Quantity)
- ~~setQuantity(value: [Quantity](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Quantity.md)): void~~
  - : Sets the quantity of the item.

    **Parameters:**
    - value - the new quantity of the item.

    **Deprecated:**
**warning:** Use [setQuantityValue(Number)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.ProductListItem.md#setquantityvaluenumber) instead.

---

### setQuantityValue(Number)
- setQuantityValue(value: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): void
  - : Set the value part of the underlying quantity object, as distinct from
      the unit.


    **Parameters:**
    - value - the value to use.


---


