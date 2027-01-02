---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1dc33a42c4bc0a254acdc5d193af2589159aa28b01353384362154e389ecf044
title: Class ShippingOrderItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.order.ShippingOrderItem.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingOrderItem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ca5591c93ffc6e8b4341ee83b822418345fdff80baaf50dd0f618a5dacf1c02f
products:
  - B2C Commerce
---

# Class ShippingOrderItem

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.object.Extensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.Extensible.md)
    - [dw.order.AbstractItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.AbstractItem.md)
      - [dw.order.ShippingOrderItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingOrderItem.md)

One or more ShippingOrderItems are contained in a
[ShippingOrder](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingOrder.md), created using
[ShippingOrder.createShippingOrderItem(OrderItem, Quantity)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingOrder.md#createshippingorderitemorderitem-quantity)
and can be retrieved by
[ShippingOrder.getItems()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingOrder.md#getitems). A
ShippingOrderItem references a single
[OrderItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderItem.md) which in turn references a
[LineItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItem.md) associated with an [Order](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Order.md).


Order post-processing APIs (gillian) are now inactive by default and will throw
an exception if accessed. Activation needs preliminary approval by Product Management.
Please contact support in this case. Existing customers using these APIs are not
affected by this change and can use the APIs until further notice.



## Constant Summary

| Constant | Description |
| --- | --- |
| [STATUS_CANCELLED](#status_cancelled): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "CANCELLED" | Constant for Order Item Status CANCELLED |
| [STATUS_CONFIRMED](#status_confirmed): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "CONFIRMED" | Constant for Order Item Status CONFIRMED |
| [STATUS_SHIPPED](#status_shipped): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "SHIPPED" | Constant for Order Item Status SHIPPED |
| [STATUS_WAREHOUSE](#status_warehouse): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "WAREHOUSE" | Constant for Order Item Status WAREHOUSE |

## Property Summary

| Property | Description |
| --- | --- |
| [basePrice](#baseprice): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md) `(read-only)` | Price of a single unit before discount application. |
| [parentItem](#parentitem): [ShippingOrderItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingOrderItem.md) | Returns null or the parent item. |
| [quantity](#quantity): [Quantity](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Quantity.md) `(read-only)` | The quantity of the shipping order item. |
| [shippingOrderNumber](#shippingordernumber): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | The mandatory shipping order number of the related  [ShippingOrder](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingOrder.md). |
| [status](#status): [EnumValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.EnumValue.md) | Gets the order item status. |
| [trackingRefs](#trackingrefs): [FilteringCollection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.FilteringCollection.md) `(read-only)` | Gets the tracking refs (tracking infos) the shipping order item is  assigned to. |

## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

| Method | Description |
| --- | --- |
| [addTrackingRef](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingOrderItem.md#addtrackingrefstring-quantity)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [Quantity](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Quantity.md)) | A shipping order item can be assigned  to one or many [tracking infos](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.TrackingInfo.md) with  different quantities. |
| [applyPriceRate](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingOrderItem.md#applypriceratedecimal-decimal-boolean)([Decimal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Decimal.md), [Decimal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Decimal.md), [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)) | Apply a rate of (factor / divisor) to the prices in this item, with the option to half round up or half round down to the  nearest cent if necessary. |
| [getBasePrice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingOrderItem.md#getbaseprice)() | Price of a single unit before discount application. |
| [getParentItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingOrderItem.md#getparentitem)() | Returns null or the parent item. |
| [getQuantity](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingOrderItem.md#getquantity)() | The quantity of the shipping order item. |
| [getShippingOrderNumber](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingOrderItem.md#getshippingordernumber)() | The mandatory shipping order number of the related  [ShippingOrder](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingOrder.md). |
| [getStatus](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingOrderItem.md#getstatus)() | Gets the order item status. |
| [getTrackingRefs](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingOrderItem.md#gettrackingrefs)() | Gets the tracking refs (tracking infos) the shipping order item is  assigned to. |
| [setParentItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingOrderItem.md#setparentitemshippingorderitem)([ShippingOrderItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingOrderItem.md)) | Set a parent item. |
| [setStatus](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingOrderItem.md#setstatusstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Sets the status. |
| [split](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingOrderItem.md#splitquantity)([Quantity](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Quantity.md)) | Split the shipping order item. |
| [split](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingOrderItem.md#splitquantity-boolean)([Quantity](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Quantity.md), [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)) | Split the shipping order item. |

### Methods inherited from class AbstractItem

[getGrossPrice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.AbstractItem.md#getgrossprice), [getItemID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.AbstractItem.md#getitemid), [getLineItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.AbstractItem.md#getlineitem), [getNetPrice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.AbstractItem.md#getnetprice), [getOrderItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.AbstractItem.md#getorderitem), [getOrderItemID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.AbstractItem.md#getorderitemid), [getTax](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.AbstractItem.md#gettax), [getTaxBasis](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.AbstractItem.md#gettaxbasis), [getTaxItems](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.AbstractItem.md#gettaxitems)
### Methods inherited from class Extensible

[describe](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.Extensible.md#describe), [getCustom](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.Extensible.md#getcustom)
### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Constant Details

### STATUS_CANCELLED

- STATUS_CANCELLED: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "CANCELLED"
  - : Constant for Order Item Status CANCELLED


---

### STATUS_CONFIRMED

- STATUS_CONFIRMED: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "CONFIRMED"
  - : Constant for Order Item Status CONFIRMED


---

### STATUS_SHIPPED

- STATUS_SHIPPED: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "SHIPPED"
  - : Constant for Order Item Status SHIPPED


---

### STATUS_WAREHOUSE

- STATUS_WAREHOUSE: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "WAREHOUSE"
  - : Constant for Order Item Status WAREHOUSE


---

## Property Details

### basePrice
- basePrice: [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md) `(read-only)`
  - : Price of a single unit before discount application.


---

### parentItem
- parentItem: [ShippingOrderItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingOrderItem.md)
  - : Returns null or the parent item.


---

### quantity
- quantity: [Quantity](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Quantity.md) `(read-only)`
  - : The quantity of the shipping order item.
      
      
      The [Quantity](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Quantity.md) is equal to the related line item quantity.



---

### shippingOrderNumber
- shippingOrderNumber: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : The mandatory shipping order number of the related
      [ShippingOrder](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingOrder.md).



---

### status
- status: [EnumValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.EnumValue.md)
  - : Gets the order item status.
      
      
      The possible values are [STATUS_CONFIRMED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingOrderItem.md#status_confirmed),
      [STATUS_WAREHOUSE](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingOrderItem.md#status_warehouse), [STATUS_SHIPPED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingOrderItem.md#status_shipped),
      [STATUS_CANCELLED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingOrderItem.md#status_cancelled).



---

### trackingRefs
- trackingRefs: [FilteringCollection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.FilteringCollection.md) `(read-only)`
  - : Gets the tracking refs (tracking infos) the shipping order item is
      assigned to.


    **See Also:**
    - [TrackingRef](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.TrackingRef.md)


---

## Method Details

### addTrackingRef(String, Quantity)
- addTrackingRef(trackingInfoID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), quantity: [Quantity](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Quantity.md)): [TrackingRef](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.TrackingRef.md)
  - : A shipping order item can be assigned
      to one or many [tracking infos](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.TrackingInfo.md) with
      different quantities. For example an item with quantity 3 may have been
      shipped in 2 packages, each represented by its own
      tracking info - 2
      [TrackingRef](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.TrackingRef.md)s would exist with quantities 1 and 2.
      
      
      This method creates and adds a new tracking
      reference to this shipping order item for a given
      tracking info and quantity. The new
      instance is returned.


    **Parameters:**
    - trackingInfoID - the id of the tracking info
    - quantity - the quantity the which is assigned to the tracking info for             this shipping order item. Optional (null is allowed).

    **Returns:**
    - the new tracking reference

    **See Also:**
    - [TrackingRef](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.TrackingRef.md)


---

### applyPriceRate(Decimal, Decimal, Boolean)
- applyPriceRate(factor: [Decimal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Decimal.md), divisor: [Decimal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Decimal.md), roundUp: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)): void
  - : Apply a rate of (factor / divisor) to the prices in this item, with the option to half round up or half round down to the
      nearest cent if necessary.
      
      _Examples_:
      
      | TaxBasis before | factor | divisor | roundup | Calculation | TaxBasis after |
      | --- |--- |--- |--- |--- |--- |
      | $10.00 | 1 | 2 | true | 10\*1/2= | $5.00 |
      | $10.00 | 9 | 10 | true | 10\*9/10= | $9.00 |
      | $10.00 | 1 | 3 | true | 10\*1/3=3.3333= | $3.33 |
      |  $2.47 | 1 | 2 | true | 2.47\*1/2=1.235= | $1.24 |
      |  $2.47 | 1 | 2 | false | 2.47\*1/2=1.235= | $1.23 |
      
      
      _Which prices are updated?_:
      
      The rate described above is applied to tax-basis and tax then the net-price and gross-price are recalculated by adding / subtracting
      depending on whether the order is based on net price.
      
      _Example (order based on net price)_
      
      New TaxBasis:$10.00, Tax:$1.00, NetPrice=TaxBasis=$10.00, GrossPrice=TaxBasis+Tax=$11.00
      
      _Example (order based on gross price)_
      
      New TaxBasis:$10.00, Tax:$1.00, NetPrice=TaxBasis-tax=$9.00, GrossPrice=TaxBasis=$10.00


    **Parameters:**
    - factor - factor used to calculate rate
    - divisor - divisor used to calculate rate
    - roundUp - whether to round up or down on 0.5

    **See Also:**
    - [AbstractItem.getTaxBasis()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.AbstractItem.md#gettaxbasis)
    - [AbstractItem.getTax()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.AbstractItem.md#gettax)
    - [AbstractItem.getNetPrice()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.AbstractItem.md#getnetprice)
    - [AbstractItem.getGrossPrice()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.AbstractItem.md#getgrossprice)
    - [TaxMgr.getTaxationPolicy()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.TaxMgr.md#gettaxationpolicy)


---

### getBasePrice()
- getBasePrice(): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md)
  - : Price of a single unit before discount application.

    **Returns:**
    - Price of a single unit before discount application.


---

### getParentItem()
- getParentItem(): [ShippingOrderItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingOrderItem.md)
  - : Returns null or the parent item.

    **Returns:**
    - null or the parent item.


---

### getQuantity()
- getQuantity(): [Quantity](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Quantity.md)
  - : The quantity of the shipping order item.
      
      
      The [Quantity](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Quantity.md) is equal to the related line item quantity.


    **Returns:**
    - the quantity


---

### getShippingOrderNumber()
- getShippingOrderNumber(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : The mandatory shipping order number of the related
      [ShippingOrder](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingOrder.md).


    **Returns:**
    - the shipping order number.


---

### getStatus()
- getStatus(): [EnumValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.EnumValue.md)
  - : Gets the order item status.
      
      
      The possible values are [STATUS_CONFIRMED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingOrderItem.md#status_confirmed),
      [STATUS_WAREHOUSE](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingOrderItem.md#status_warehouse), [STATUS_SHIPPED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingOrderItem.md#status_shipped),
      [STATUS_CANCELLED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingOrderItem.md#status_cancelled).


    **Returns:**
    - the status


---

### getTrackingRefs()
- getTrackingRefs(): [FilteringCollection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.FilteringCollection.md)
  - : Gets the tracking refs (tracking infos) the shipping order item is
      assigned to.


    **Returns:**
    - the tracking refs ( tracking infos - [TrackingRef](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.TrackingRef.md)
              ) the shipping order item is assigned to.


    **See Also:**
    - [TrackingRef](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.TrackingRef.md)


---

### setParentItem(ShippingOrderItem)
- setParentItem(parentItem: [ShippingOrderItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingOrderItem.md)): void
  - : Set a parent item. The parent item must belong to the same
      [ShippingOrder](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingOrder.md). An infinite parent-child loop is disallowed
      as is a parent-child depth greater than 10. Setting a parent item
      indicates a dependency of the child item on the parent item, and can be
      used to form a parallel structure to that accessed using
      [ProductLineItem.getParent()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md#getparent).


    **Parameters:**
    - parentItem - The parent item, null is allowed


---

### setStatus(String)
- setStatus(status: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the status. See [ShippingOrder](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingOrder.md) for details of
      shipping order status transitions. Do not use this method to set a
      shipping order to status WAREHOUSE, instead use
      [ShippingOrder.setStatusWarehouse()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingOrder.md#setstatuswarehouse)
      
      
      This also triggers the setting of the status of the
      [LineItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItem.md) when appropriate. Setting this status can also have an impact on
      the order status, accessed using [Order.getStatus()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Order.md#getstatus) and the
      shipping order status, accessed using [ShippingOrder.getStatus()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingOrder.md#getstatus).


    **Parameters:**
    - status - the status

    **Throws:**
    - NullPointerException - if status is `null`
    - IllegalArgumentException - if the status transition to the status is not allowed


---

### split(Quantity)
- split(quantity: [Quantity](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Quantity.md)): [ShippingOrderItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingOrderItem.md)
  - : Split the shipping order item.
      
      
      This will also lead to a split of the related [LineItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItem.md).
      Split means that for the passed quantity a new item is created with this
      quantity as an exact copy of this item. The remaining amount will stay in
      this item.
      
      
      If quantity is equal to [getQuantity()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingOrderItem.md#getquantity) no split is done and this
      item is returned itself.
      
      
      This method is equivalent to [split(Quantity, Boolean)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingOrderItem.md#splitquantity-boolean) called
      with `splitOrderItem` equals to `true`.


    **Parameters:**
    - quantity - the quantity for the newly created item

    **Returns:**
    - the newly created item or this item

    **Throws:**
    - IllegalArgumentException - if quantity is greater than [getQuantity()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingOrderItem.md#getquantity)


---

### split(Quantity, Boolean)
- split(quantity: [Quantity](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Quantity.md), splitOrderItem: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)): [ShippingOrderItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingOrderItem.md)
  - : Split the shipping order item.
      
      
      This will also lead to a split of the related [LineItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItem.md)
      when `splitOrderItem` is `true`.
      Split means that for the passed quantity a new item is created with this
      quantity as an exact copy of this item. The remaining amount will stay in
      this item.
      
      
      If quantity is equal to [getQuantity()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingOrderItem.md#getquantity) no split is done and this
      item is returned itself.


    **Parameters:**
    - quantity - the quantity for the newly created item
    - splitOrderItem -              <li>`true` the related [LineItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItem.md)             will be splitted too</li>             <li>`false` the related [LineItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItem.md)             will not be splitted</li>             </ul>

    **Returns:**
    - the newly created item or this item

    **Throws:**
    - IllegalArgumentException - if quantity is greater than [getQuantity()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingOrderItem.md#getquantity)


---


