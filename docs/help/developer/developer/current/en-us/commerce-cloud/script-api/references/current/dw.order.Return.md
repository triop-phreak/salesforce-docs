---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2f1841d09cef169fbfde82652cb50ed75d4be386dab8f21349b8ea1edd7f0f29
title: Class Return
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.order.Return.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Return.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6905cc1880fcd5b7a00936c5306fee964db325a38843ecf65cc872e412f5d61b
products:
  - B2C Commerce
---

# Class Return

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.object.Extensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.Extensible.md)
    - [dw.order.AbstractItemCtnr](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.AbstractItemCtnr.md)
      - [dw.order.Return](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Return.md)

The Return represents a physical customer return, and contains 1..n
[ReturnItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ReturnItem.md)s. The Return is associated with one [ReturnCase](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ReturnCase.md), and each
ReturnItem is associated with one [ReturnCaseItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ReturnCaseItem.md) and (via the
ReturnCaseItem) a single [OrderItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderItem.md) usually representing an [Order](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Order.md)
[ProductLineItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md). 

The ReturnItem records the quantity returned.

The Return can have one of these status values:

- NEW - the return is new, i.e. needs to undergo a check before it can be  marked as COMPLETED
- COMPLETED - the return is complete, this is a precondition for refunding the  customer for a return.



Order post-processing APIs (gillian) are now inactive by default and will throw
an exception if accessed. Activation needs preliminary approval by Product Management.
Please contact support in this case. Existing customers using these APIs are not
affected by this change and can use the APIs until further notice.



## Constant Summary

| Constant | Description |
| --- | --- |
| [ORDERBY_ITEMID](#orderby_itemid): [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md) | Sorting by item id. |
| [ORDERBY_ITEMPOSITION](#orderby_itemposition): [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md) | Sorting by the position of the related oder item. |
| [ORDERBY_UNSORTED](#orderby_unsorted): [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md) | Unsorted , as it is. |
| [QUALIFIER_PRODUCTITEMS](#qualifier_productitems): [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md) | Selects the product items. |
| [QUALIFIER_SERVICEITEMS](#qualifier_serviceitems): [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md) | Selects for the service items. |
| [STATUS_COMPLETED](#status_completed): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "COMPLETED" | Constant for Return Status COMPLETED |
| [STATUS_NEW](#status_new): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "NEW" | Constant for Return Status NEW |

## Property Summary

| Property | Description |
| --- | --- |
| [invoice](#invoice): [Invoice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Invoice.md) `(read-only)` | Returns null or the previously created [Invoice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Invoice.md). |
| [invoiceNumber](#invoicenumber): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns null or the invoice-number. |
| [items](#items): [FilteringCollection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.FilteringCollection.md) `(read-only)` | Returns the [ReturnItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ReturnItem.md)s contained in the Return, created with method  [createItem(String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Return.md#createitemstring). |
| [note](#note): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) | A note for the return. |
| [returnCase](#returncase): [ReturnCase](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ReturnCase.md) `(read-only)` | Returns the [ReturnCase](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ReturnCase.md) with which this Return is associated. |
| [returnNumber](#returnnumber): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | The return number identifying this return. |
| [status](#status): [EnumValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.EnumValue.md) | Gets the return status. |

## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

| Method | Description |
| --- | --- |
| [createInvoice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Return.md#createinvoice)() | Creates a new [Invoice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Invoice.md) based on this Return. |
| [createInvoice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Return.md#createinvoicestring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Creates a new [Invoice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Invoice.md) based on this Return. |
| [createItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Return.md#createitemstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Create a [ReturnItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ReturnItem.md) based on a [ReturnCaseItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ReturnCaseItem.md). |
| [getInvoice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Return.md#getinvoice)() | Returns null or the previously created [Invoice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Invoice.md). |
| [getInvoiceNumber](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Return.md#getinvoicenumber)() | Returns null or the invoice-number. |
| [getItems](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Return.md#getitems)() | Returns the [ReturnItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ReturnItem.md)s contained in the Return, created with method  [createItem(String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Return.md#createitemstring). |
| [getNote](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Return.md#getnote)() | A note for the return. |
| [getReturnCase](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Return.md#getreturncase)() | Returns the [ReturnCase](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ReturnCase.md) with which this Return is associated. |
| [getReturnNumber](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Return.md#getreturnnumber)() | The return number identifying this return. |
| [getStatus](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Return.md#getstatus)() | Gets the return status. |
| [setNote](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Return.md#setnotestring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Sets a note for the return. |
| [setStatus](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Return.md#setstatusstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Sets the return status. |

### Methods inherited from class AbstractItemCtnr

[getCreatedBy](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.AbstractItemCtnr.md#getcreatedby), [getCreationDate](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.AbstractItemCtnr.md#getcreationdate), [getGrandTotal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.AbstractItemCtnr.md#getgrandtotal), [getItems](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.AbstractItemCtnr.md#getitems), [getLastModified](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.AbstractItemCtnr.md#getlastmodified), [getModifiedBy](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.AbstractItemCtnr.md#getmodifiedby), [getOrder](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.AbstractItemCtnr.md#getorder), [getProductSubtotal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.AbstractItemCtnr.md#getproductsubtotal), [getServiceSubtotal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.AbstractItemCtnr.md#getservicesubtotal)
### Methods inherited from class Extensible

[describe](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.Extensible.md#describe), [getCustom](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.Extensible.md#getcustom)
### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Constant Details

### ORDERBY_ITEMID

- ORDERBY_ITEMID: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - : Sorting by item id. Use with method [getItems()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Return.md#getitems) as an argument to method [FilteringCollection.sort(Object)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.FilteringCollection.md#sortobject).


---

### ORDERBY_ITEMPOSITION

- ORDERBY_ITEMPOSITION: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - : Sorting by the position of the related oder item. Use with method [getItems()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Return.md#getitems) as an argument to method [FilteringCollection.sort(Object)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.FilteringCollection.md#sortobject).


---

### ORDERBY_UNSORTED

- ORDERBY_UNSORTED: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - : Unsorted , as it is. Use with method [getItems()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Return.md#getitems) as an argument to method [FilteringCollection.sort(Object)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.FilteringCollection.md#sortobject).


---

### QUALIFIER_PRODUCTITEMS

- QUALIFIER_PRODUCTITEMS: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - : Selects the product items. Use with method [getItems()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Return.md#getitems) as an argument to method [FilteringCollection.select(Object)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.FilteringCollection.md#selectobject).


---

### QUALIFIER_SERVICEITEMS

- QUALIFIER_SERVICEITEMS: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - : Selects for the service items. Use with method [getItems()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Return.md#getitems) as an argument to method [FilteringCollection.select(Object)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.FilteringCollection.md#selectobject).


---

### STATUS_COMPLETED

- STATUS_COMPLETED: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "COMPLETED"
  - : Constant for Return Status COMPLETED


---

### STATUS_NEW

- STATUS_NEW: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "NEW"
  - : Constant for Return Status NEW


---

## Property Details

### invoice
- invoice: [Invoice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Invoice.md) `(read-only)`
  - : Returns null or the previously created [Invoice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Invoice.md).

    **See Also:**
    - [createInvoice(String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Return.md#createinvoicestring)


---

### invoiceNumber
- invoiceNumber: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns null or the invoice-number.

    **See Also:**
    - [createInvoice(String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Return.md#createinvoicestring)


---

### items
- items: [FilteringCollection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.FilteringCollection.md) `(read-only)`
  - : Returns the [ReturnItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ReturnItem.md)s contained in the Return, created with method
      [createItem(String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Return.md#createitemstring).
      
      
      
      This [FilteringCollection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.FilteringCollection.md) can be sorted / filtered using:
      
      - [FilteringCollection.sort(Object)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.FilteringCollection.md#sortobject)with [ORDERBY_ITEMID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Return.md#orderby_itemid)  - [FilteringCollection.sort(Object)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.FilteringCollection.md#sortobject)with    [ORDERBY_ITEMPOSITION](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Return.md#orderby_itemposition)    - [FilteringCollection.sort(Object)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.FilteringCollection.md#sortobject)with [ORDERBY_UNSORTED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Return.md#orderby_unsorted)      - [FilteringCollection.select(Object)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.FilteringCollection.md#selectobject)with [QUALIFIER_PRODUCTITEMS](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Return.md#qualifier_productitems)        - [FilteringCollection.select(Object)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.FilteringCollection.md#selectobject)with [QUALIFIER_SERVICEITEMS](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Return.md#qualifier_serviceitems)


    **See Also:**
    - [ReturnItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ReturnItem.md)


---

### note
- note: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : A note for the return.


---

### returnCase
- returnCase: [ReturnCase](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ReturnCase.md) `(read-only)`
  - : Returns the [ReturnCase](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ReturnCase.md) with which this Return is associated. The ReturnCase
      may represent an RMA (return merchandise authorization).



---

### returnNumber
- returnNumber: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : The return number identifying this return.


---

### status
- status: [EnumValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.EnumValue.md)
  - : Gets the return status.
      
      
      Possible values are [STATUS_NEW](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Return.md#status_new), [STATUS_COMPLETED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Return.md#status_completed).



---

## Method Details

### createInvoice()
- createInvoice(): [Invoice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Invoice.md)
  - : Creates a new [Invoice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Invoice.md) based on this Return.
      The return-number will be used as the invoice-number. The
      Invoice can then be accessed using [getInvoice()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Return.md#getinvoice) or its
      number using [getInvoiceNumber()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Return.md#getinvoicenumber). The method must not be called
      more than once for a Return, nor may 2 Invoices exist
      with the same invoice-number.
      
      
      The new Invoice is a credit-invoice with a [Invoice.STATUS_NOT_PAID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Invoice.md#status_not_paid) status, and
      will be passed to the refund payment-hook in a separate database
      transaction for processing.


    **Returns:**
    - new invoice


---

### createInvoice(String)
- createInvoice(invoiceNumber: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [Invoice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Invoice.md)
  - : Creates a new [Invoice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Invoice.md) based on this Return. The
      invoice-number must be specified as an argument. The
      Invoice can then be accessed using [getInvoice()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Return.md#getinvoice) or its
      number using [getInvoiceNumber()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Return.md#getinvoicenumber). The method must not be called
      more than once for a Return, nor may 2 Invoices exist
      with the same invoice-number.
      
      
      The new Invoice is a credit-invoice with a [Invoice.STATUS_NOT_PAID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Invoice.md#status_not_paid) status, and
      will be passed to the refund payment-hook in a separate database
      transaction for processing.


    **Parameters:**
    - invoiceNumber - the invoice-number to use

    **Returns:**
    - the new invoice


---

### createItem(String)
- createItem(returnCaseItemID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [ReturnItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ReturnItem.md)
  - : Create a [ReturnItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ReturnItem.md) based on a [ReturnCaseItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ReturnCaseItem.md).

    **Parameters:**
    - returnCaseItemID - the id of the return case item

    **Returns:**
    - the created return item


---

### getInvoice()
- getInvoice(): [Invoice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Invoice.md)
  - : Returns null or the previously created [Invoice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Invoice.md).

    **Returns:**
    - null or the previously created invoice.

    **See Also:**
    - [createInvoice(String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Return.md#createinvoicestring)


---

### getInvoiceNumber()
- getInvoiceNumber(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns null or the invoice-number.

    **Returns:**
    - null or the previously created invoice.

    **See Also:**
    - [createInvoice(String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Return.md#createinvoicestring)


---

### getItems()
- getItems(): [FilteringCollection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.FilteringCollection.md)
  - : Returns the [ReturnItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ReturnItem.md)s contained in the Return, created with method
      [createItem(String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Return.md#createitemstring).
      
      
      
      This [FilteringCollection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.FilteringCollection.md) can be sorted / filtered using:
      
      - [FilteringCollection.sort(Object)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.FilteringCollection.md#sortobject)with [ORDERBY_ITEMID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Return.md#orderby_itemid)  - [FilteringCollection.sort(Object)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.FilteringCollection.md#sortobject)with    [ORDERBY_ITEMPOSITION](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Return.md#orderby_itemposition)    - [FilteringCollection.sort(Object)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.FilteringCollection.md#sortobject)with [ORDERBY_UNSORTED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Return.md#orderby_unsorted)      - [FilteringCollection.select(Object)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.FilteringCollection.md#selectobject)with [QUALIFIER_PRODUCTITEMS](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Return.md#qualifier_productitems)        - [FilteringCollection.select(Object)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.FilteringCollection.md#selectobject)with [QUALIFIER_SERVICEITEMS](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Return.md#qualifier_serviceitems)


    **Returns:**
    - the return items

    **See Also:**
    - [ReturnItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ReturnItem.md)


---

### getNote()
- getNote(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : A note for the return.

    **Returns:**
    - the note or `null`


---

### getReturnCase()
- getReturnCase(): [ReturnCase](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ReturnCase.md)
  - : Returns the [ReturnCase](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ReturnCase.md) with which this Return is associated. The ReturnCase
      may represent an RMA (return merchandise authorization).


    **Returns:**
    - the return case


---

### getReturnNumber()
- getReturnNumber(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : The return number identifying this return.

    **Returns:**
    - the return number


---

### getStatus()
- getStatus(): [EnumValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.EnumValue.md)
  - : Gets the return status.
      
      
      Possible values are [STATUS_NEW](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Return.md#status_new), [STATUS_COMPLETED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Return.md#status_completed).


    **Returns:**
    - the status


---

### setNote(String)
- setNote(note: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets a note for the return.

    **Parameters:**
    - note - the note


---

### setStatus(String)
- setStatus(statusName: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the return status.
      
      
      Possible values are [STATUS_NEW](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Return.md#status_new), [STATUS_COMPLETED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Return.md#status_completed)
      
      
      When set to status COMPLETED, only the the custom attributes of the return itself and its return items can be changed.


    **Parameters:**
    - statusName - the status


---


