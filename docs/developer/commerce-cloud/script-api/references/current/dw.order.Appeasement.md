---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5cdb6eb4dfbe0833db38bbcbab95018d20a52ee7586699c5897da485e1ba859d
title: Class Appeasement
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.order.Appeasement.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Appeasement.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cd8db0e1a370442e95e302b3c702175f1b35dd36bb8f5708ad8feb7085065cbf
products:
  - B2C Commerce
---

# Class Appeasement

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.object.Extensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.Extensible.md)
    - [dw.order.AbstractItemCtnr](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.AbstractItemCtnr.md)
      - [dw.order.Appeasement](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Appeasement.md)

The Appeasement represents a shopper request for an order credit.

Example: The buyer finds any problem with the products but he agrees to preserve them, if he would be compensated,
rather than return them.



The Appeasement contains 1..n appeasement items.
Each appeasement item is associated with one [OrderItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderItem.md) usually representing an [Order](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Order.md)
[ProductLineItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md). 



An Appeasement can have one of these status values:

- OPEN - the appeasement is open and appeasement items could be added to it
- COMPLETED - the appeasement is complete and it is not allowed to add new items to it, this is a precondition  for refunding the customer for an appeasement.



Order post-processing APIs (gillian) are now inactive by default and will throw
an exception if accessed. Activation needs preliminary approval by Product Management.
Please contact support in this case. Existing customers using these APIs are not
affected by this change and can use the APIs until further notice.



## Constant Summary

| Constant | Description |
| --- | --- |
| [ORDERBY_ITEMID](#orderby_itemid): [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md) | Sorting by item id. |
| [ORDERBY_ITEMPOSITION](#orderby_itemposition): [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md) | Sorting by the position of the related order item. |
| [ORDERBY_UNSORTED](#orderby_unsorted): [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md) | Unsorted, as it is. |
| [QUALIFIER_PRODUCTITEMS](#qualifier_productitems): [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md) | Selects the product items. |
| [QUALIFIER_SERVICEITEMS](#qualifier_serviceitems): [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md) | Selects the service items. |
| [STATUS_COMPLETED](#status_completed): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "COMPLETED" | Constant for Appeasement Status COMPLETED |
| [STATUS_OPEN](#status_open): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "OPEN" | Constant for Appeasement Status OPEN |

## Property Summary

| Property | Description |
| --- | --- |
| [appeasementNumber](#appeasementnumber): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the appeasement number. |
| [invoice](#invoice): [Invoice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Invoice.md) `(read-only)` | Returns null or the previously created [Invoice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Invoice.md). |
| [invoiceNumber](#invoicenumber): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns `null` or the invoice-number. |
| [items](#items): [FilteringCollection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.FilteringCollection.md) `(read-only)` | Returns a filtering collection of the appeasement items belonging to the appeasement. |
| [reasonCode](#reasoncode): [EnumValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.EnumValue.md) | Returns the reason code for the appeasement. |
| [reasonNote](#reasonnote): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) | Returns the reason note for the appeasement. |
| [status](#status): [EnumValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.EnumValue.md) | Gets the status of this appeasement.  The possible values are [STATUS_OPEN](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Appeasement.md#status_open), [STATUS_COMPLETED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Appeasement.md#status_completed). |

## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

| Method | Description |
| --- | --- |
| [addItems](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Appeasement.md#additemsmoney-list)([Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md), [List](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.List.md)) | Creates appeasement items corresponding to certain order items and adds them to the appeasement. |
| [createInvoice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Appeasement.md#createinvoice)() | Creates a new [Invoice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Invoice.md) based on this Appeasement. |
| [createInvoice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Appeasement.md#createinvoicestring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Creates a new [Invoice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Invoice.md) based on this Appeasement. |
| [getAppeasementNumber](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Appeasement.md#getappeasementnumber)() | Returns the appeasement number. |
| [getInvoice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Appeasement.md#getinvoice)() | Returns null or the previously created [Invoice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Invoice.md). |
| [getInvoiceNumber](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Appeasement.md#getinvoicenumber)() | Returns `null` or the invoice-number. |
| [getItems](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Appeasement.md#getitems)() | Returns a filtering collection of the appeasement items belonging to the appeasement. |
| [getReasonCode](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Appeasement.md#getreasoncode)() | Returns the reason code for the appeasement. |
| [getReasonNote](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Appeasement.md#getreasonnote)() | Returns the reason note for the appeasement. |
| [getStatus](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Appeasement.md#getstatus)() | Gets the status of this appeasement.  The possible values are [STATUS_OPEN](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Appeasement.md#status_open), [STATUS_COMPLETED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Appeasement.md#status_completed). |
| [setReasonCode](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Appeasement.md#setreasoncodestring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Set the reason code for the appeasement. |
| [setReasonNote](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Appeasement.md#setreasonnotestring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Sets the reason note for the appeasement. |
| [setStatus](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Appeasement.md#setstatusstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Sets the appeasement status. |

### Methods inherited from class AbstractItemCtnr

[getCreatedBy](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.AbstractItemCtnr.md#getcreatedby), [getCreationDate](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.AbstractItemCtnr.md#getcreationdate), [getGrandTotal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.AbstractItemCtnr.md#getgrandtotal), [getItems](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.AbstractItemCtnr.md#getitems), [getLastModified](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.AbstractItemCtnr.md#getlastmodified), [getModifiedBy](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.AbstractItemCtnr.md#getmodifiedby), [getOrder](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.AbstractItemCtnr.md#getorder), [getProductSubtotal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.AbstractItemCtnr.md#getproductsubtotal), [getServiceSubtotal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.AbstractItemCtnr.md#getservicesubtotal)
### Methods inherited from class Extensible

[describe](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.Extensible.md#describe), [getCustom](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.Extensible.md#getcustom)
### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Constant Details

### ORDERBY_ITEMID

- ORDERBY_ITEMID: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - : Sorting by item id. Use with method [getItems()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Appeasement.md#getitems) as an argument to method [FilteringCollection.sort(Object)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.FilteringCollection.md#sortobject).


---

### ORDERBY_ITEMPOSITION

- ORDERBY_ITEMPOSITION: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - : Sorting by the position of the related order item. Use with method [getItems()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Appeasement.md#getitems) as an argument to method [FilteringCollection.sort(Object)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.FilteringCollection.md#sortobject).


---

### ORDERBY_UNSORTED

- ORDERBY_UNSORTED: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - : Unsorted, as it is. Use with method [getItems()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Appeasement.md#getitems) as an argument to method [FilteringCollection.sort(Object)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.FilteringCollection.md#sortobject).


---

### QUALIFIER_PRODUCTITEMS

- QUALIFIER_PRODUCTITEMS: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - : Selects the product items. Use with method [getItems()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Appeasement.md#getitems) as an argument to method [FilteringCollection.select(Object)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.FilteringCollection.md#selectobject).


---

### QUALIFIER_SERVICEITEMS

- QUALIFIER_SERVICEITEMS: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - : Selects the service items. Use with method [getItems()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Appeasement.md#getitems) as an argument to method [FilteringCollection.select(Object)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.FilteringCollection.md#selectobject).


---

### STATUS_COMPLETED

- STATUS_COMPLETED: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "COMPLETED"
  - : Constant for Appeasement Status COMPLETED


---

### STATUS_OPEN

- STATUS_OPEN: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "OPEN"
  - : Constant for Appeasement Status OPEN


---

## Property Details

### appeasementNumber
- appeasementNumber: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the appeasement number.


---

### invoice
- invoice: [Invoice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Invoice.md) `(read-only)`
  - : Returns null or the previously created [Invoice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Invoice.md).

    **See Also:**
    - [createInvoice(String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Appeasement.md#createinvoicestring)


---

### invoiceNumber
- invoiceNumber: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns `null` or the invoice-number.

    **See Also:**
    - [createInvoice(String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Appeasement.md#createinvoicestring)


---

### items
- items: [FilteringCollection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.FilteringCollection.md) `(read-only)`
  - : Returns a filtering collection of the appeasement items belonging to the appeasement.
      
      
      This [FilteringCollection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.FilteringCollection.md) could be sorted / filtered using:
      
      - [FilteringCollection.sort(Object)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.FilteringCollection.md#sortobject)with [ORDERBY_ITEMID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Appeasement.md#orderby_itemid)  - [FilteringCollection.sort(Object)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.FilteringCollection.md#sortobject)with [ORDERBY_ITEMPOSITION](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Appeasement.md#orderby_itemposition)    - [FilteringCollection.sort(Object)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.FilteringCollection.md#sortobject)with [ORDERBY_UNSORTED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Appeasement.md#orderby_unsorted)      - [FilteringCollection.select(Object)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.FilteringCollection.md#selectobject)with [QUALIFIER_PRODUCTITEMS](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Appeasement.md#qualifier_productitems)        - [FilteringCollection.select(Object)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.FilteringCollection.md#selectobject)with [QUALIFIER_SERVICEITEMS](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Appeasement.md#qualifier_serviceitems)



---

### reasonCode
- reasonCode: [EnumValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.EnumValue.md)
  - : Returns the reason code for the appeasement. The list of reason codes can be updated
      by updating meta-data for Appeasement.



---

### reasonNote
- reasonNote: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the reason note for the appeasement.


---

### status
- status: [EnumValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.EnumValue.md)
  - : Gets the status of this appeasement.
      
      The possible values are [STATUS_OPEN](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Appeasement.md#status_open), [STATUS_COMPLETED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Appeasement.md#status_completed).



---

## Method Details

### addItems(Money, List)
- addItems(totalAmount: [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md), orderItems: [List](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.List.md)): void
  - : Creates appeasement items corresponding to certain order items and adds them to the appeasement.

    **Parameters:**
    - totalAmount - the appeasement amount corresponding to the provided order items; this amount is the net price                     when the order is net based and respectively - gross price when the order is gross based
    - orderItems - the order items for which appeasement items should be created


---

### createInvoice()
- createInvoice(): [Invoice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Invoice.md)
  - : Creates a new [Invoice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Invoice.md) based on this Appeasement. The appeasement-number
      will be used as the invoice-number.
      
      
      The method must not be called more than once for an Appeasement,
      nor may 2 invoices exist with the same invoice-number.
      
      
      The new Invoice is a credit-invoice with a [Invoice.STATUS_NOT_PAID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Invoice.md#status_not_paid) status, and
      should be passed to the refund payment-hook in a separate database transaction for processing.


    **Returns:**
    - the created invoice


---

### createInvoice(String)
- createInvoice(invoiceNumber: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [Invoice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Invoice.md)
  - : Creates a new [Invoice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Invoice.md) based on this Appeasement. The
      invoice-number must be specified as an argument.
      
      
      The method must not be called more than once for an Appeasement,
      nor may 2 invoices exist with the same invoice-number.
      
      
      The new Invoice is a credit-invoice with a [Invoice.STATUS_NOT_PAID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Invoice.md#status_not_paid) status, and
      should be passed to the refund payment-hook in a separate database transaction for processing.


    **Parameters:**
    - invoiceNumber - the invoice-number to be used in the appeasement creation process

    **Returns:**
    - the created invoice


---

### getAppeasementNumber()
- getAppeasementNumber(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the appeasement number.

    **Returns:**
    - the appeasement number


---

### getInvoice()
- getInvoice(): [Invoice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Invoice.md)
  - : Returns null or the previously created [Invoice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Invoice.md).

    **Returns:**
    - null or the previously created invoice

    **See Also:**
    - [createInvoice(String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Appeasement.md#createinvoicestring)


---

### getInvoiceNumber()
- getInvoiceNumber(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns `null` or the invoice-number.

    **Returns:**
    - `null` or the number of the previously created invoice

    **See Also:**
    - [createInvoice(String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Appeasement.md#createinvoicestring)


---

### getItems()
- getItems(): [FilteringCollection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.FilteringCollection.md)
  - : Returns a filtering collection of the appeasement items belonging to the appeasement.
      
      
      This [FilteringCollection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.FilteringCollection.md) could be sorted / filtered using:
      
      - [FilteringCollection.sort(Object)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.FilteringCollection.md#sortobject)with [ORDERBY_ITEMID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Appeasement.md#orderby_itemid)  - [FilteringCollection.sort(Object)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.FilteringCollection.md#sortobject)with [ORDERBY_ITEMPOSITION](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Appeasement.md#orderby_itemposition)    - [FilteringCollection.sort(Object)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.FilteringCollection.md#sortobject)with [ORDERBY_UNSORTED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Appeasement.md#orderby_unsorted)      - [FilteringCollection.select(Object)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.FilteringCollection.md#selectobject)with [QUALIFIER_PRODUCTITEMS](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Appeasement.md#qualifier_productitems)        - [FilteringCollection.select(Object)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.FilteringCollection.md#selectobject)with [QUALIFIER_SERVICEITEMS](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Appeasement.md#qualifier_serviceitems)


    **Returns:**
    - the filtering collection of the appeasement items


---

### getReasonCode()
- getReasonCode(): [EnumValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.EnumValue.md)
  - : Returns the reason code for the appeasement. The list of reason codes can be updated
      by updating meta-data for Appeasement.


    **Returns:**
    - the appeasement reason code


---

### getReasonNote()
- getReasonNote(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the reason note for the appeasement.

    **Returns:**
    - the reason note or `null`


---

### getStatus()
- getStatus(): [EnumValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.EnumValue.md)
  - : Gets the status of this appeasement.
      
      The possible values are [STATUS_OPEN](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Appeasement.md#status_open), [STATUS_COMPLETED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Appeasement.md#status_completed).


    **Returns:**
    - the status


---

### setReasonCode(String)
- setReasonCode(reasonCode: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Set the reason code for the appeasement. The list of reason codes can be updated
      by updating meta-data for Appeasement.


    **Parameters:**
    - reasonCode - the reason code to set


---

### setReasonNote(String)
- setReasonNote(reasonNote: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the reason note for the appeasement.

    **Parameters:**
    - reasonNote - the reason note for the appeasement to set


---

### setStatus(String)
- setStatus(appeasementStatus: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the appeasement status.
      
      
      The possible values are [STATUS_OPEN](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Appeasement.md#status_open), [STATUS_COMPLETED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Appeasement.md#status_completed).
      
      
      When set to status COMPLETED, only the the custom attributes of its appeasement items can be changed.


    **Parameters:**
    - appeasementStatus - the appeasement status to set.


---


