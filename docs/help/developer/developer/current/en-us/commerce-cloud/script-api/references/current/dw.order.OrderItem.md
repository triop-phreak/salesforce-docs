---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 54e430517edb18854786ffb771c5a1ba78a763d89b4a09f98b38e498a7398825
title: Class OrderItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.order.OrderItem.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderItem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2f989d678b1d8c14b7c8fb6ea650e1823a58935b731091e73d020b1a8944c31c
products:
  - B2C Commerce
---

# Class OrderItem

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.order.OrderItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderItem.md)

Defines _extensions_ to [ProductLineItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md)s and
[ShippingLineItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingLineItem.md)s belonging to an [order](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Order.md).



The order-item can be accessed using
[ProductLineItem.getOrderItem()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md#getorderitem) or
[ShippingLineItem.getOrderItem()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingLineItem.md#getorderitem) - these methods return null
if the item is associated with a [basket](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Basket.md) rather than
an [order](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Order.md). Alternative access is available using
[Order.getOrderItem(String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Order.md#getorderitemstring) by passing the
[itemID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderItem.md#getitemid) used to identify the
order-item in for example export files. The
associated order-item can also be accessed from
[invoice-items](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.InvoiceItem.md),
[shipping-order-items](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingOrderItem.md),
[return-items](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ReturnItem.md) and [return-case-items](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ReturnCaseItem.md)
using [AbstractItem.getOrderItem()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.AbstractItem.md#getorderitem).



The order-item provides an item-level [status](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderItem.md#getstatus) and
[type](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderItem.md#gettype), and methods for accessing and creating associated items.


Per-item inventory allocation via [allocateInventory(Boolean)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderItem.md#allocateinventoryboolean) is retired. To finalize an
order's inventory, set the order's export status to exported via
[Order.setExportStatus(Number)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Order.md#setexportstatusnumber).


Order post-processing APIs (gillian) are now inactive by default and will throw
an exception if accessed. Activation needs preliminary approval by Product Management.
Please contact support in this case. Existing customers using these APIs are not
affected by this change and can use the APIs until further notice.



## Constant Summary

| Constant                                                                          | Description                              |
| --------------------------------------------------------------------------------- | ---------------------------------------- |
| [STATUS_BACKORDER](#status_backorder): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "BACKORDER" | Constant for Order Item Status BACKORDER |
| [STATUS_CANCELLED](#status_cancelled): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "CANCELLED" | Constant for Order Item Status CANCELLED |
| [STATUS_CONFIRMED](#status_confirmed): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "CONFIRMED" | Constant for Order Item Status CONFIRMED |
| [STATUS_CREATED](#status_created): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "CREATED"       | Constant for Order Item Status CREATED   |
| [STATUS_NEW](#status_new): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "NEW"                   | Constant for Order Item Status NEW       |
| [STATUS_OPEN](#status_open): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "OPEN"                | Constant for Order Item Status OPEN      |
| [STATUS_SHIPPED](#status_shipped): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "SHIPPED"       | Constant for Order Item Status SHIPPED   |
| [STATUS_WAREHOUSE](#status_warehouse): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "WAREHOUSE" | Constant for Order Item Status WAREHOUSE |
| [TYPE_PRODUCT](#type_product): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "PRODUCT"           | Constant for Order Item Type PRODUCT     |
| [TYPE_SERVICE](#type_service): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "SERVICE"           | Constant for Order Item Type SERVICE     |

## Property Summary

| Property                                                                                                      | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| ------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [appeasedAmount](#appeasedamount): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md) `(read-only)`                                   | Sum of amounts appeased for this item, calculated by iterating over  invoice items associated with the item.                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| [capturedAmount](#capturedamount): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md) `(read-only)`                                   | Sum of amounts captured for this item, calculated by iterating over  invoice items associated with the item.                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| [invoiceItems](#invoiceitems): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)`                              | Returns all invoice items associated with this item, each  [InvoiceItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.InvoiceItem.md) will belong to a different  [Invoice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Invoice.md), which can also be accessed using  [Order.getInvoices()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Order.md#getinvoices) or [Order.getInvoice(String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Order.md#getinvoicestring).                                                                                                                                                                                                                         |
| [itemID](#itemid): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`                                                 | The itemID used to identify the OrderItem.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| [lineItem](#lineitem): [LineItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItem.md) `(read-only)`                                         | Returns the line item which is being extended by this instance.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| [refundedAmount](#refundedamount): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md) `(read-only)`                                   | Sum of amounts refunded for this item, calculated by iterating over  invoice items associated with the item.                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| [returnCaseItems](#returncaseitems): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)`                        | Returns all return case items associated with this item,  each [ReturnCaseItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ReturnCaseItem.md) will belong to a different  [ReturnCase](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ReturnCase.md), which can also be accessed using  [Order.getReturnCases()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Order.md#getreturncases) or [Order.getReturnCase(String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Order.md#getreturncasestring).                                                                                                                                                                                             |
| [returnedQuantity](#returnedquantity): [Quantity](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Quantity.md) `(read-only)`                         | The quantity returned, dynamically sum of quantities held by associated  ReturnItems.                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| ~~[shippingOrderItem](#shippingorderitem): [ShippingOrderItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingOrderItem.md)~~ `(read-only)` | The last added non-cancelled shipping order item if one exists, otherwise `null`.                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| [shippingOrderItems](#shippingorderitems): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)`                  | Returns a collection of the [ShippingOrderItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingOrderItem.md)s created for this item.                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| [splitItems](#splititems): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)`                                  | Returns a collection of all split [OrderItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderItem.md)s associated with this item.                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| [splitSourceItem](#splitsourceitem): [OrderItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderItem.md) `(read-only)`                         | Returns the split source item associated with this item, if existing.                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| [status](#status): [EnumValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.EnumValue.md)                                                         | Gets the order item status.<br/>  The possible values are:  <ul>  <li>[STATUS_NEW](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderItem.md#status_new)</li>  <li>[STATUS_OPEN](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderItem.md#status_open)</li>  <li>[STATUS_BACKORDER](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderItem.md#status_backorder)</li>  <li>[STATUS_CONFIRMED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderItem.md#status_confirmed)</li>  <li>[STATUS_WAREHOUSE](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderItem.md#status_warehouse)</li>  <li>[STATUS_SHIPPED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderItem.md#status_shipped)</li>  <li>[STATUS_CANCELLED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderItem.md#status_cancelled)</li>  <ul> |
| [type](#type): [EnumValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.EnumValue.md) `(read-only)`                                               | Returns the type of line item with which this instance is associated, one  of  <ul>  <li>SERVICE (method [getLineItem()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderItem.md#getlineitem) returns a  [ShippingLineItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingLineItem.md)</li>  <li>PRODUCT (method [getLineItem()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderItem.md#getlineitem) returns a  [ProductLineItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md)</li>  </ul>                                                                                                                                                                      |

## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

| Method                                                                                                      | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| ----------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| ~~[allocateInventory](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderItem.md#allocateinventoryboolean)([Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md))~~     | Please note that this method is disabled by default.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| [getAppeasedAmount](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderItem.md#getappeasedamount)()                                              | Sum of amounts appeased for this item, calculated by iterating over  invoice items associated with the item.                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| [getCapturedAmount](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderItem.md#getcapturedamount)()                                              | Sum of amounts captured for this item, calculated by iterating over  invoice items associated with the item.                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| [getInvoiceItems](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderItem.md#getinvoiceitems)()                                                  | Returns all invoice items associated with this item, each  [InvoiceItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.InvoiceItem.md) will belong to a different  [Invoice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Invoice.md), which can also be accessed using  [Order.getInvoices()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Order.md#getinvoices) or [Order.getInvoice(String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Order.md#getinvoicestring).                                                                                                                                                                                                                         |
| [getItemID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderItem.md#getitemid)()                                                              | The itemID used to identify the OrderItem.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| [getLineItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderItem.md#getlineitem)()                                                          | Returns the line item which is being extended by this instance.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| [getRefundedAmount](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderItem.md#getrefundedamount)()                                              | Sum of amounts refunded for this item, calculated by iterating over  invoice items associated with the item.                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| [getReturnCaseItems](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderItem.md#getreturncaseitems)()                                            | Returns all return case items associated with this item,  each [ReturnCaseItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ReturnCaseItem.md) will belong to a different  [ReturnCase](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ReturnCase.md), which can also be accessed using  [Order.getReturnCases()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Order.md#getreturncases) or [Order.getReturnCase(String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Order.md#getreturncasestring).                                                                                                                                                                                             |
| [getReturnedQuantity](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderItem.md#getreturnedquantity)()                                          | The quantity returned, dynamically sum of quantities held by associated  ReturnItems.                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| ~~[getShippingOrderItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderItem.md#getshippingorderitem)()~~                                    | The last added non-cancelled shipping order item if one exists, otherwise `null`.                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| [getShippingOrderItems](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderItem.md#getshippingorderitems)()                                      | Returns a collection of the [ShippingOrderItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingOrderItem.md)s created for this item.                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| [getShippingOrderItems](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderItem.md#getshippingorderitemsboolean)([Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)) | Returns a collection of the [ShippingOrderItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingOrderItem.md)s created for this item.                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| [getSplitItems](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderItem.md#getsplititems)()                                                      | Returns a collection of all split [OrderItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderItem.md)s associated with this item.                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| [getSplitSourceItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderItem.md#getsplitsourceitem)()                                            | Returns the split source item associated with this item, if existing.                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| [getStatus](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderItem.md#getstatus)()                                                              | Gets the order item status.<br/>  The possible values are:  <ul>  <li>[STATUS_NEW](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderItem.md#status_new)</li>  <li>[STATUS_OPEN](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderItem.md#status_open)</li>  <li>[STATUS_BACKORDER](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderItem.md#status_backorder)</li>  <li>[STATUS_CONFIRMED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderItem.md#status_confirmed)</li>  <li>[STATUS_WAREHOUSE](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderItem.md#status_warehouse)</li>  <li>[STATUS_SHIPPED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderItem.md#status_shipped)</li>  <li>[STATUS_CANCELLED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderItem.md#status_cancelled)</li>  <ul> |
| [getType](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderItem.md#gettype)()                                                                  | Returns the type of line item with which this instance is associated, one  of  <ul>  <li>SERVICE (method [getLineItem()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderItem.md#getlineitem) returns a  [ShippingLineItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingLineItem.md)</li>  <li>PRODUCT (method [getLineItem()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderItem.md#getlineitem) returns a  [ProductLineItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md)</li>  </ul>                                                                                                                                                                      |
| [setStatus](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderItem.md#setstatusstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))                            | Set the status of the order item, use one of the values documented in [getStatus()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderItem.md#getstatus).                                                                                                                                                                                                                                                                                                                                                                                                                           |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Constant Details

### STATUS_BACKORDER

- STATUS_BACKORDER: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "BACKORDER"
  - : Constant for Order Item Status BACKORDER


---

### STATUS_CANCELLED

- STATUS_CANCELLED: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "CANCELLED"
  - : Constant for Order Item Status CANCELLED


---

### STATUS_CONFIRMED

- STATUS_CONFIRMED: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "CONFIRMED"
  - : Constant for Order Item Status CONFIRMED


---

### STATUS_CREATED

- STATUS_CREATED: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "CREATED"
  - : Constant for Order Item Status CREATED


---

### STATUS_NEW

- STATUS_NEW: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "NEW"
  - : Constant for Order Item Status NEW


---

### STATUS_OPEN

- STATUS_OPEN: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "OPEN"
  - : Constant for Order Item Status OPEN


---

### STATUS_SHIPPED

- STATUS_SHIPPED: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "SHIPPED"
  - : Constant for Order Item Status SHIPPED


---

### STATUS_WAREHOUSE

- STATUS_WAREHOUSE: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "WAREHOUSE"
  - : Constant for Order Item Status WAREHOUSE


---

### TYPE_PRODUCT

- TYPE_PRODUCT: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "PRODUCT"
  - : Constant for Order Item Type PRODUCT


---

### TYPE_SERVICE

- TYPE_SERVICE: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "SERVICE"
  - : Constant for Order Item Type SERVICE


---

## Property Details

### appeasedAmount
- appeasedAmount: [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md) `(read-only)`
  - : Sum of amounts appeased for this item, calculated by iterating over
      invoice items associated with the item.



---

### capturedAmount
- capturedAmount: [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md) `(read-only)`
  - : Sum of amounts captured for this item, calculated by iterating over
      invoice items associated with the item.



---

### invoiceItems
- invoiceItems: [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)`
  - : Returns all invoice items associated with this item, each
      [InvoiceItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.InvoiceItem.md) will belong to a different
      [Invoice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Invoice.md), which can also be accessed using
      [Order.getInvoices()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Order.md#getinvoices) or [Order.getInvoice(String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Order.md#getinvoicestring).



---

### itemID
- itemID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : The itemID used to identify the OrderItem. Note this is
      not a UUID, it is created internally when the OrderItem
      instance is created, and is typically used within export files to
      identify the item.



---

### lineItem
- lineItem: [LineItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItem.md) `(read-only)`
  - : Returns the line item which is being extended by this instance.


---

### refundedAmount
- refundedAmount: [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md) `(read-only)`
  - : Sum of amounts refunded for this item, calculated by iterating over
      invoice items associated with the item.



---

### returnCaseItems
- returnCaseItems: [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)`
  - : Returns all return case items associated with this item,
      each [ReturnCaseItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ReturnCaseItem.md) will belong to a different
      [ReturnCase](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ReturnCase.md), which can also be accessed using
      [Order.getReturnCases()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Order.md#getreturncases) or [Order.getReturnCase(String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Order.md#getreturncasestring).



---

### returnedQuantity
- returnedQuantity: [Quantity](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Quantity.md) `(read-only)`
  - : The quantity returned, dynamically sum of quantities held by associated
      ReturnItems.



---

### shippingOrderItem
- ~~shippingOrderItem: [ShippingOrderItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingOrderItem.md)~~ `(read-only)`
  - : The last added non-cancelled shipping order item if one exists, otherwise `null`.
      
      
      Multiple shipping order items that are not in status [ShippingOrderItem.STATUS_CANCELLED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingOrderItem.md#status_cancelled)
      can exist for one OrderItem, for example if the OrderItem has been split for shipping purposes.
      The method returns `null` if no non-cancelled shipping order item exists.



---

### shippingOrderItems
- shippingOrderItems: [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)`
  - : Returns a collection of the [ShippingOrderItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingOrderItem.md)s created for this item.
      ShippingOrder items represents the whole or part of this item which could
      be delivered, and belong to a shipping order.
      Note that the cancelled shipping order items are returned too.
      This method is equivalent to [getShippingOrderItems(Boolean)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderItem.md#getshippingorderitemsboolean)
      called with parameter `true`.



---

### splitItems
- splitItems: [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)`
  - : Returns a collection of all split [OrderItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderItem.md)s associated with this item. Inverse relation to [getSplitSourceItem()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderItem.md#getsplitsourceitem).
      
      
      Split order items are created when
      
      - creating a [ShippingOrderItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingOrderItem.md)for a [ShippingOrder](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingOrder.md), see [ShippingOrder.createShippingOrderItem(OrderItem, Quantity)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingOrder.md#createshippingorderitemorderitem-quantity)  - splitting an existing [ShippingOrderItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingOrderItem.md), see [ShippingOrderItem.split(Quantity)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingOrderItem.md#splitquantity)with a specified quantity less than the existing quantity of the associated [ProductLineItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md). In this case the associated [ProductLineItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md)is split by creating a new [ProductLineItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md)and associating a new [ShippingOrderItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingOrderItem.md)with this item. The new [ShippingOrderItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingOrderItem.md)receives the specified quantity and the quantity of the item is set to the remaining quantity. All split items are associated to their originating item via    the "split source item" association.



---

### splitSourceItem
- splitSourceItem: [OrderItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderItem.md) `(read-only)`
  - : Returns the split source item associated with this item, if existing. Inverse relation to [getSplitItems()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderItem.md#getsplititems).
      
      
      A split source item is associated after the successful creation of a split item with a quantity less than the existing quantity of the item to split.
      For details see [getSplitItems()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderItem.md#getsplititems).



---

### status
- status: [EnumValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.EnumValue.md)
  - : Gets the order item status.
      
      The possible values are:
      
      - [STATUS_NEW](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderItem.md#status_new)
      - [STATUS_OPEN](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderItem.md#status_open)
      - [STATUS_BACKORDER](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderItem.md#status_backorder)
      - [STATUS_CONFIRMED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderItem.md#status_confirmed)
      - [STATUS_WAREHOUSE](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderItem.md#status_warehouse)
      - [STATUS_SHIPPED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderItem.md#status_shipped)
      - [STATUS_CANCELLED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderItem.md#status_cancelled)



---

### type
- type: [EnumValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.EnumValue.md) `(read-only)`
  - : Returns the type of line item with which this instance is associated, one
      of
      
      - SERVICE (method [getLineItem()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderItem.md#getlineitem)returns a  [ShippingLineItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingLineItem.md)
      - PRODUCT (method [getLineItem()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderItem.md#getlineitem)returns a  [ProductLineItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md)



---

## Method Details

### allocateInventory(Boolean)
- ~~allocateInventory(partialAllocation: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)): [Quantity](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Quantity.md)~~
  - : Please note that this method is disabled by default. Please contact support for enabling it.
      
      
      Attempts to allocate inventory for the item and returns the quantity that could be allocated or `null`
      if no allocation was possible.
      
      
      All [option product line items](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md#getoptionproductlineitems) are allocated with
      their parent. Note that for items with option product line items no partial allocation is possible. That means
      the partialAllocation parameter will in this case always be considered as `false`


    **Parameters:**
    - partialAllocation -              <li>`true` accept a partial allocation as a result. Partial allocation is only possible             when no option product line items are included,</li>             <li>`false` only full allocation will be used, partial allocation will be released             automatically</li>             </ul>

    **Returns:**
    - 
      - successful: the newly allocated quantity
      - failed: `null`


    **Deprecated:**
**warning:** Per-item inventory allocation is retired; this method no longer performs a per-item
            allocation and returns the item's full ordered quantity for any line item type (it no
            longer raises an error for line items that are not products). To finalize an order's
            inventory, set the order's export status to exported via
            [Order.setExportStatus(Number)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Order.md#setexportstatusnumber).

---

### getAppeasedAmount()
- getAppeasedAmount(): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md)
  - : Sum of amounts appeased for this item, calculated by iterating over
      invoice items associated with the item.


    **Returns:**
    - Sum of amounts refunded for this item


---

### getCapturedAmount()
- getCapturedAmount(): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md)
  - : Sum of amounts captured for this item, calculated by iterating over
      invoice items associated with the item.


    **Returns:**
    - Sum of amounts captured for this item


---

### getInvoiceItems()
- getInvoiceItems(): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)
  - : Returns all invoice items associated with this item, each
      [InvoiceItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.InvoiceItem.md) will belong to a different
      [Invoice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Invoice.md), which can also be accessed using
      [Order.getInvoices()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Order.md#getinvoices) or [Order.getInvoice(String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Order.md#getinvoicestring).


    **Returns:**
    - invoice items associated with this item


---

### getItemID()
- getItemID(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : The itemID used to identify the OrderItem. Note this is
      not a UUID, it is created internally when the OrderItem
      instance is created, and is typically used within export files to
      identify the item.


    **Returns:**
    - the itemID of the OrderItem


---

### getLineItem()
- getLineItem(): [LineItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItem.md)
  - : Returns the line item which is being extended by this instance.

    **Returns:**
    - the line item associated with this instance


---

### getRefundedAmount()
- getRefundedAmount(): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md)
  - : Sum of amounts refunded for this item, calculated by iterating over
      invoice items associated with the item.


    **Returns:**
    - Sum of amounts refunded for this item


---

### getReturnCaseItems()
- getReturnCaseItems(): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)
  - : Returns all return case items associated with this item,
      each [ReturnCaseItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ReturnCaseItem.md) will belong to a different
      [ReturnCase](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ReturnCase.md), which can also be accessed using
      [Order.getReturnCases()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Order.md#getreturncases) or [Order.getReturnCase(String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Order.md#getreturncasestring).


    **Returns:**
    - return case items associated with this item


---

### getReturnedQuantity()
- getReturnedQuantity(): [Quantity](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Quantity.md)
  - : The quantity returned, dynamically sum of quantities held by associated
      ReturnItems.


    **Returns:**
    - quantity returned, the sum of quantities held by associated
              ReturnItems



---

### getShippingOrderItem()
- ~~getShippingOrderItem(): [ShippingOrderItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingOrderItem.md)~~
  - : The last added non-cancelled shipping order item if one exists, otherwise `null`.
      
      
      Multiple shipping order items that are not in status [ShippingOrderItem.STATUS_CANCELLED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingOrderItem.md#status_cancelled)
      can exist for one OrderItem, for example if the OrderItem has been split for shipping purposes.
      The method returns `null` if no non-cancelled shipping order item exists.


    **Returns:**
    - the last not cancelled shipping order item or `null`


---

### getShippingOrderItems()
- getShippingOrderItems(): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)
  - : Returns a collection of the [ShippingOrderItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingOrderItem.md)s created for this item.
      ShippingOrder items represents the whole or part of this item which could
      be delivered, and belong to a shipping order.
      Note that the cancelled shipping order items are returned too.
      This method is equivalent to [getShippingOrderItems(Boolean)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderItem.md#getshippingorderitemsboolean)
      called with parameter `true`.


    **Returns:**
    - collection of the shipping order items created for this item


---

### getShippingOrderItems(Boolean)
- getShippingOrderItems(includeCancelled: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)
  - : Returns a collection of the [ShippingOrderItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingOrderItem.md)s created for this item.
      ShippingOrder items represent the whole or part of this item which could
      be delivered, and belong to a shipping order.
      Depending on the `includeCancelled` parameter the cancelled shipping order
      items will be returned or not.


    **Parameters:**
    - includeCancelled -              <li>`true` all shipping order items, including the             cancelled, created for this item will be returned</li>             <li>`false` only non-cancelled shipping order items             created for this item will be returned</li>             </ul>

    **Returns:**
    - collection of the shipping order items created for this item


---

### getSplitItems()
- getSplitItems(): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)
  - : Returns a collection of all split [OrderItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderItem.md)s associated with this item. Inverse relation to [getSplitSourceItem()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderItem.md#getsplitsourceitem).
      
      
      Split order items are created when
      
      - creating a [ShippingOrderItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingOrderItem.md)for a [ShippingOrder](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingOrder.md), see [ShippingOrder.createShippingOrderItem(OrderItem, Quantity)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingOrder.md#createshippingorderitemorderitem-quantity)  - splitting an existing [ShippingOrderItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingOrderItem.md), see [ShippingOrderItem.split(Quantity)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingOrderItem.md#splitquantity)with a specified quantity less than the existing quantity of the associated [ProductLineItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md). In this case the associated [ProductLineItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md)is split by creating a new [ProductLineItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md)and associating a new [ShippingOrderItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingOrderItem.md)with this item. The new [ShippingOrderItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingOrderItem.md)receives the specified quantity and the quantity of the item is set to the remaining quantity. All split items are associated to their originating item via    the "split source item" association.


    **Returns:**
    - the split order items associated with this item


---

### getSplitSourceItem()
- getSplitSourceItem(): [OrderItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderItem.md)
  - : Returns the split source item associated with this item, if existing. Inverse relation to [getSplitItems()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderItem.md#getsplititems).
      
      
      A split source item is associated after the successful creation of a split item with a quantity less than the existing quantity of the item to split.
      For details see [getSplitItems()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderItem.md#getsplititems).


    **Returns:**
    - the split source item or `null`


---

### getStatus()
- getStatus(): [EnumValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.EnumValue.md)
  - : Gets the order item status.
      
      The possible values are:
      
      - [STATUS_NEW](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderItem.md#status_new)
      - [STATUS_OPEN](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderItem.md#status_open)
      - [STATUS_BACKORDER](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderItem.md#status_backorder)
      - [STATUS_CONFIRMED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderItem.md#status_confirmed)
      - [STATUS_WAREHOUSE](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderItem.md#status_warehouse)
      - [STATUS_SHIPPED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderItem.md#status_shipped)
      - [STATUS_CANCELLED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderItem.md#status_cancelled)


    **Returns:**
    - the status


---

### getType()
- getType(): [EnumValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.EnumValue.md)
  - : Returns the type of line item with which this instance is associated, one
      of
      
      - SERVICE (method [getLineItem()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderItem.md#getlineitem)returns a  [ShippingLineItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingLineItem.md)
      - PRODUCT (method [getLineItem()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderItem.md#getlineitem)returns a  [ProductLineItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md)


    **Returns:**
    - the type of order item, one of [TYPE_PRODUCT](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderItem.md#type_product) or
              [TYPE_SERVICE](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderItem.md#type_service).



---

### setStatus(String)
- setStatus(status: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Set the status of the order item, use one of the values documented in [getStatus()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderItem.md#getstatus).
      
      
      If the order item has a related shipping order item (see [getShippingOrderItem()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderItem.md#getshippingorderitem)) the status of the
      shipping order item will be adjusted to the same status. Setting the status of an order item might also change
      the status of the related order. The following rules apply in top-down order:
      
      - all items [STATUS_CANCELLED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderItem.md#status_cancelled)- order status is [Order.ORDER_STATUS_CANCELLED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Order.md#order_status_cancelled)
      - at least one item in status [STATUS_SHIPPED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderItem.md#status_shipped)and all other items are [STATUS_CANCELLED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderItem.md#status_cancelled)order  status is [Order.ORDER_STATUS_COMPLETED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Order.md#order_status_completed)
      - at least one item in status [STATUS_CREATED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderItem.md#status_created), [STATUS_OPEN](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderItem.md#status_open), [STATUS_NEW](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderItem.md#status_new), [STATUS_BACKORDER](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderItem.md#status_backorder)- order status is [Order.ORDER_STATUS_OPEN](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Order.md#order_status_open), order confirmation status  is [Order.CONFIRMATION_STATUS_NOTCONFIRMED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Order.md#confirmation_status_notconfirmed)
      - other combinations will have only items in [STATUS_CONFIRMED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderItem.md#status_confirmed), [STATUS_CANCELLED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderItem.md#status_cancelled)and  [STATUS_SHIPPED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderItem.md#status_shipped)- order status is [Order.ORDER_STATUS_OPEN](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Order.md#order_status_open), order confirmation status is  [Order.CONFIRMATION_STATUS_CONFIRMED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Order.md#confirmation_status_confirmed)


    **Parameters:**
    - status - status string matching one of the values for status


---


