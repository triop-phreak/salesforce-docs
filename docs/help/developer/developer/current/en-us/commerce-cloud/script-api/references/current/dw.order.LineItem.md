---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fa64bf84e231b7ea2000255de85d434ec5645807ac3fa1a9b00e22834eb94195
title: Class LineItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.order.LineItem.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 442399f3858249999ef57406feda2ffee1067694c876d3bd6f172778accc1db0
products:
  - B2C Commerce
---

# Class LineItem

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.object.PersistentObject](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.PersistentObject.md)
    - [dw.object.ExtensibleObject](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.ExtensibleObject.md)
      - [dw.order.LineItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItem.md)

Common line item base class.


## All Known Subclasses
[GiftCertificateLineItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.GiftCertificateLineItem.md), [PriceAdjustment](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PriceAdjustment.md), [ProductLineItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md), [ProductShippingLineItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductShippingLineItem.md), [ShippingLineItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingLineItem.md)
## Property Summary

| Property | Description |
| --- | --- |
| [basePrice](#baseprice): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md) | Returns the base price for the line item, which is the price of the unit before applying adjustments, in the  purchase currency. |
| [grossPrice](#grossprice): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md) | Returns the gross price for the line item, which is the price of the unit before applying adjustments, in the  purchase currency, including tax. |
| [lineItemCtnr](#lineitemctnr): [LineItemCtnr](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md) `(read-only)` | Returns the line item ctnr of the line item. |
| [lineItemText](#lineitemtext): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) | Returns the display text for the line item. |
| [netPrice](#netprice): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md) | Returns the net price for the line item, which is the price of the unit before applying adjustments, in the  purchase currency, excluding tax. |
| [price](#price): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md) `(read-only)` | Get the price of the line item. |
| [priceValue](#pricevalue): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) | Return the price amount for the line item. |
| [tax](#tax): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md) | Returns the tax for the line item, which is the tax of the unit before applying adjustments, in the purchase  currency. |
| [taxBasis](#taxbasis): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md) `(read-only)` | Get the price used to calculate the tax for this line item. |
| [taxClassID](#taxclassid): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) | Returns the tax class ID for the line item or null if no tax class ID is associated with the line item. |
| [taxRate](#taxrate): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) | Returns the tax rate, which is the decimal tax rate to be applied to the product represented by this line item. |
| [taxes](#taxes): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) | Returns the tax items for this line item. |

## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

| Method | Description |
| --- | --- |
| [getBasePrice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItem.md#getbaseprice)() | Returns the base price for the line item, which is the price of the unit before applying adjustments, in the  purchase currency. |
| [getGrossPrice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItem.md#getgrossprice)() | Returns the gross price for the line item, which is the price of the unit before applying adjustments, in the  purchase currency, including tax. |
| [getLineItemCtnr](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItem.md#getlineitemctnr)() | Returns the line item ctnr of the line item. |
| [getLineItemText](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItem.md#getlineitemtext)() | Returns the display text for the line item. |
| [getNetPrice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItem.md#getnetprice)() | Returns the net price for the line item, which is the price of the unit before applying adjustments, in the  purchase currency, excluding tax. |
| [getPrice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItem.md#getprice)() | Get the price of the line item. |
| [getPriceValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItem.md#getpricevalue)() | Return the price amount for the line item. |
| [getTax](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItem.md#gettax)() | Returns the tax for the line item, which is the tax of the unit before applying adjustments, in the purchase  currency. |
| [getTaxBasis](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItem.md#gettaxbasis)() | Get the price used to calculate the tax for this line item. |
| [getTaxClassID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItem.md#gettaxclassid)() | Returns the tax class ID for the line item or null if no tax class ID is associated with the line item. |
| [getTaxRate](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItem.md#gettaxrate)() | Returns the tax rate, which is the decimal tax rate to be applied to the product represented by this line item. |
| [getTaxes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItem.md#gettaxes)() | Returns the tax items for this line item. |
| ~~[setBasePrice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItem.md#setbasepricemoney)([Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md))~~ | Sets the base price for the line item, which is the price of the unit before applying adjustments, in the  purchase currency. |
| ~~[setGrossPrice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItem.md#setgrosspricemoney)([Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md))~~ | Sets the gross price for the line item, which is the Price of the unit before applying adjustments, in the  purchase currency, including tax. |
| [setLineItemText](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItem.md#setlineitemtextstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Sets the display text for the line item. |
| ~~[setNetPrice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItem.md#setnetpricemoney)([Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md))~~ | Sets the value for the net price, which is the price of the unit before applying adjustments, in the purchase  currency, excluding tax. |
| [setPriceValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItem.md#setpricevaluenumber)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Sets price attributes of the line item based on the current purchase currency and taxation policy. |
| [setTax](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItem.md#settaxmoney)([Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md)) | Sets the value for the tax of the line item, which is the the tax of the unit before applying adjustments, in the  purchase currency. |
| [setTaxClassID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItem.md#settaxclassidstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Sets the tax class ID for the line item. |
| [setTaxRate](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItem.md#settaxratenumber)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Sets the tax rate, which is the decimal tax rate to be applied to the product represented by this line item. |
| [setTaxes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItem.md#settaxescollection)([Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)) | Sets the tax items for this line item. |
| ~~[updatePrice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItem.md#updatepricemoney)([Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md))~~ | Updates the price attributes of the line item based on the specified price. |
| [updateTax](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItem.md#updatetaxnumber)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Updates the tax-related attributes of the line item based on the specified tax rate, a tax basis determined by  the system and the "Tax Rounding Mode" order preference. |
| [updateTax](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItem.md#updatetaxnumber-money)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md)) | Updates the tax-related attributes of the line item based on the specified tax rate, the passed tax basis and the  "Tax Rounding Mode" order preference. |
| [updateTaxAmount](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItem.md#updatetaxamountmoney)([Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md)) | Updates tax amount of the line item setting the provided value. |

### Methods inherited from class ExtensibleObject

[describe](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.ExtensibleObject.md#describe), [getCustom](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.ExtensibleObject.md#getcustom)
### Methods inherited from class PersistentObject

[getCreationDate](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.PersistentObject.md#getcreationdate), [getLastModified](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.PersistentObject.md#getlastmodified), [getUUID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.PersistentObject.md#getuuid)
### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Property Details

### basePrice
- basePrice: [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md)
  - : Returns the base price for the line item, which is the price of the unit before applying adjustments, in the
      purchase currency. The base price may be net or gross of tax depending on the configured taxation policy.



---

### grossPrice
- grossPrice: [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md)
  - : Returns the gross price for the line item, which is the price of the unit before applying adjustments, in the
      purchase currency, including tax.



---

### lineItemCtnr
- lineItemCtnr: [LineItemCtnr](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md) `(read-only)`
  - : Returns the line item ctnr of the line item.


---

### lineItemText
- lineItemText: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the display text for the line item.


---

### netPrice
- netPrice: [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md)
  - : Returns the net price for the line item, which is the price of the unit before applying adjustments, in the
      purchase currency, excluding tax.



---

### price
- price: [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md) `(read-only)`
  - : Get the price of the line item. If the line item is based on net pricing then the net price is returned. If the
      line item is based on gross pricing then the gross price is returned.



---

### priceValue
- priceValue: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Return the price amount for the line item. Same as getPrice().getValue().


---

### tax
- tax: [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md)
  - : Returns the tax for the line item, which is the tax of the unit before applying adjustments, in the purchase
      currency.



---

### taxBasis
- taxBasis: [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md) `(read-only)`
  - : Get the price used to calculate the tax for this line item.


---

### taxClassID
- taxClassID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the tax class ID for the line item or null if no tax class ID is associated with the line item. In the
      case where the tax class ID is null, you should use the default tax class ID.


    **See Also:**
    - [TaxMgr.getDefaultTaxClassID()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.TaxMgr.md#getdefaulttaxclassid)


---

### taxRate
- taxRate: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the tax rate, which is the decimal tax rate to be applied to the product represented by this line item. A
      value of 0.175 represents a percentage of 17.5%.



---

### taxes
- taxes: [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)
  - : Returns the tax items for this line item. When taxes are set via [setTaxes(Collection)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItem.md#settaxescollection), the line item's
      tax amount and tax rate are updated as the sum and combined rate of all tax items. The tax items are preserved
      after order creation and can be retrieved on both baskets and orders.


    **See Also:**
    - [setTaxes(Collection)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItem.md#settaxescollection)
    - [LineItemTax](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemTax.md)


---

## Method Details

### getBasePrice()
- getBasePrice(): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md)
  - : Returns the base price for the line item, which is the price of the unit before applying adjustments, in the
      purchase currency. The base price may be net or gross of tax depending on the configured taxation policy.


    **Returns:**
    - the base price for the line item.


---

### getGrossPrice()
- getGrossPrice(): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md)
  - : Returns the gross price for the line item, which is the price of the unit before applying adjustments, in the
      purchase currency, including tax.


    **Returns:**
    - the value of the gross price.


---

### getLineItemCtnr()
- getLineItemCtnr(): [LineItemCtnr](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md)
  - : Returns the line item ctnr of the line item.

    **Returns:**
    - Line item ctnr of the line item


---

### getLineItemText()
- getLineItemText(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the display text for the line item.

    **Returns:**
    - the display text.


---

### getNetPrice()
- getNetPrice(): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md)
  - : Returns the net price for the line item, which is the price of the unit before applying adjustments, in the
      purchase currency, excluding tax.


    **Returns:**
    - the value for the net price.


---

### getPrice()
- getPrice(): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md)
  - : Get the price of the line item. If the line item is based on net pricing then the net price is returned. If the
      line item is based on gross pricing then the gross price is returned.


    **Returns:**
    - either the net or the gross price


---

### getPriceValue()
- getPriceValue(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Return the price amount for the line item. Same as getPrice().getValue().

    **Returns:**
    - the price for the line item


---

### getTax()
- getTax(): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md)
  - : Returns the tax for the line item, which is the tax of the unit before applying adjustments, in the purchase
      currency.


    **Returns:**
    - the tax for the line item.


---

### getTaxBasis()
- getTaxBasis(): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md)
  - : Get the price used to calculate the tax for this line item.

    **Returns:**
    - The tax basis used to calculate tax for this line item, or Money.NOT\_AVAILABLE if tax has not been set
              for this line item yet.



---

### getTaxClassID()
- getTaxClassID(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the tax class ID for the line item or null if no tax class ID is associated with the line item. In the
      case where the tax class ID is null, you should use the default tax class ID.


    **Returns:**
    - the tax class ID for the line item or null if no tax class ID is associated with the line item.

    **See Also:**
    - [TaxMgr.getDefaultTaxClassID()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.TaxMgr.md#getdefaulttaxclassid)


---

### getTaxRate()
- getTaxRate(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the tax rate, which is the decimal tax rate to be applied to the product represented by this line item. A
      value of 0.175 represents a percentage of 17.5%.


    **Returns:**
    - the value of the tax rate.


---

### getTaxes()
- getTaxes(): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)
  - : Returns the tax items for this line item. When taxes are set via [setTaxes(Collection)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItem.md#settaxescollection), the line item's
      tax amount and tax rate are updated as the sum and combined rate of all tax items. The tax items are preserved
      after order creation and can be retrieved on both baskets and orders.


    **Returns:**
    - collection of [LineItemTax](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemTax.md); empty when no tax items are set

    **See Also:**
    - [setTaxes(Collection)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItem.md#settaxescollection)
    - [LineItemTax](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemTax.md)


---

### setBasePrice(Money)
- ~~setBasePrice(aValue: [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md)): void~~
  - : Sets the base price for the line item, which is the price of the unit before applying adjustments, in the
      purchase currency. The base price may be net or gross of tax depending on the configured taxation policy.


    **Parameters:**
    - aValue - the new value of the base price.

    **Deprecated:**
**warning:** Use [updatePrice(Money)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItem.md#updatepricemoney) instead.

---

### setGrossPrice(Money)
- ~~setGrossPrice(aValue: [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md)): void~~
  - : Sets the gross price for the line item, which is the Price of the unit before applying adjustments, in the
      purchase currency, including tax.


    **Parameters:**
    - aValue - the new value of the attribute

    **Deprecated:**
**warning:** Use [updatePrice(Money)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItem.md#updatepricemoney) which sets the base price and also the gross price if the line item
            is based on gross pricing.

---

### setLineItemText(String)
- setLineItemText(aText: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the display text for the line item.

    **Parameters:**
    - aText - line item text.


---

### setNetPrice(Money)
- ~~setNetPrice(aValue: [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md)): void~~
  - : Sets the value for the net price, which is the price of the unit before applying adjustments, in the purchase
      currency, excluding tax.


    **Parameters:**
    - aValue - the new value for the net price

    **Deprecated:**
**warning:** Use [updatePrice(Money)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItem.md#updatepricemoney) which sets the base price and also the net price if the line item is
            based on net pricing.

---

### setPriceValue(Number)
- setPriceValue(value: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): void
  - : Sets price attributes of the line item based on the current purchase currency and taxation policy. 
      
      The methods sets the 'basePrice' attribute of the line item. Additionally, it sets the 'netPrice' attribute of
      the line item if the current taxation policy is 'net', and the 'grossPrice' attribute, if the current taxation
      policy is 'gross'. 
      
      If null is specified as value, the price attributes are reset to Money.NOT\_AVAILABLE.


    **Parameters:**
    - value - Price value or null


---

### setTax(Money)
- setTax(aValue: [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md)): void
  - : Sets the value for the tax of the line item, which is the the tax of the unit before applying adjustments, in the
      purchase currency.
      
      
      If tax items are already set (e.g. via [setTaxes(Collection)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItem.md#settaxescollection)), calling this will clear them.


    **Parameters:**
    - aValue - the new value for the tax.


---

### setTaxClassID(String)
- setTaxClassID(aValue: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the tax class ID for the line item.

    **Parameters:**
    - aValue - the tax class ID for the line item.


---

### setTaxRate(Number)
- setTaxRate(taxRate: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): void
  - : Sets the tax rate, which is the decimal tax rate to be applied to the product represented by this line item. A
      value of 0.175 represents a percentage of 17.5%.
      
      
      If tax items are already set (e.g. via [setTaxes(Collection)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItem.md#settaxescollection)), calling this will clear them.


    **Parameters:**
    - taxRate - the new value for the tax rate.


---

### setTaxes(Collection)
- setTaxes(taxItems: [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)): void
  - : Sets the tax items for this line item. The container must be a basket. Persists the given items, then aggregates
      them (sum of tax values, combined tax rate) and updates this line item's tax amount and tax rate accordingly.
      
      
      Each element in the collection must be a [LineItemTax](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemTax.md), for example created via
      [new LineItemTax(taxId, taxRate, taxValue)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemTax.md#lineitemtaxstring-number-money).
      
      
      Use either multilevel tax items via [setTaxes(Collection)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItem.md#settaxescollection) or
      [setTax(Money)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItem.md#settaxmoney)/[setTaxRate(Number)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItem.md#settaxratenumber)/[updateTax(Number, Money)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItem.md#updatetaxnumber-money)/[updateTaxAmount(Money)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItem.md#updatetaxamountmoney),
      not both.
      
      
      The maximum number of tax items allowed per line item is 10.


    **Parameters:**
    - taxItems - the tax items to set; each element must be a [LineItemTax](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemTax.md). Maximum 10 items allowed.

    **Throws:**
    - IllegalArgumentException - if the container is not a basket, or if more than 10 tax items are provided

    **See Also:**
    - [getTaxes()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItem.md#gettaxes)
    - [LineItemTax](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemTax.md)


---

### updatePrice(Money)
- ~~updatePrice(price: [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md)): void~~
  - : Updates the price attributes of the line item based on the specified price. The base price is set to the
      specified value. If the line item is based on net pricing then the net price attribute is set. If the line item
      is based on gross pricing then the gross price attribute is set. Whether or not a line item is based on net or
      gross pricing is a site-wide configuration parameter.


    **Parameters:**
    - price - The price to use when performing the update. This price must not be null and must either be equal to             NOT\_AVAIALBLE or must have a currency code equal to that of the parent container.

    **Deprecated:**
**warning:** Use [setPriceValue(Number)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItem.md#setpricevaluenumber) instead.

---

### updateTax(Number)
- updateTax(taxRate: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): void
  - : Updates the tax-related attributes of the line item based on the specified tax rate, a tax basis determined by
      the system and the "Tax Rounding Mode" order preference. This method sets the tax basis as an attribute, and is
      not affected by the previous value of this attribute.
      
      
      The value used as a basis depends on the type of line item this is and on the promotion preferences for the
      current site. If you tax products, shipping, and discounts based on price (default), then the tax basis will
      simply be equal to [getPrice()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItem.md#getprice). If you tax products and shipping only based on adjusted price, then the
      tax basis depends upon line item type as follows:
      
      - **ProductLineItem:**basis equals [ProductLineItem.getProratedPrice()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductLineItem.md#getproratedprice).
      - **ShippingLineItem:**basis equals [ShippingLineItem.getAdjustedPrice()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingLineItem.md#getadjustedprice).
      - **ProductShippingLineItem:**basis equals  [ProductShippingLineItem.getAdjustedPrice()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ProductShippingLineItem.md#getadjustedprice).
      - **PriceAdjustment:**basis equals 0.00.
      - All other line item types: basis equals [getPrice()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItem.md#getprice).
      
      If null is passed as tax rate, tax-related attribute fields are set to N/A.


    **Parameters:**
    - taxRate - taxRate the tax rate to use or null.


---

### updateTax(Number, Money)
- updateTax(taxRate: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), taxBasis: [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md)): void
  - : Updates the tax-related attributes of the line item based on the specified tax rate, the passed tax basis and the
      "Tax Rounding Mode" order preference. If null is passed as tax rate or tax basis, tax-related attribute fields
      are set to N/A.
      
      
      If tax items are already set (e.g. via [setTaxes(Collection)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItem.md#settaxescollection)), calling this will clear them.


    **Parameters:**
    - taxRate - the tax rate to use or null.
    - taxBasis - the tax basis to use or null.


---

### updateTaxAmount(Money)
- updateTaxAmount(tax: [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md)): void
  - : Updates tax amount of the line item setting the provided value. Depending on the way how the tax is calculated
      (based on net or gross price), the corresponding gross or net price is updated accordingly. For tax calculation
      based on net price, the gross price is calculated by adding the tax to the net price. For tax calculation based
      on gross price, the net price is calculated by subtracting the tax from the gross price.
      
      
      If null is passed as tax amount, the item tax and resulting net or gross price are set to N/A.
      
      
      Note that tax rate is not calculated and it is not updated.
      
      
      If tax items are already set (e.g. via [setTaxes(Collection)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItem.md#settaxescollection)), calling this will clear them.


    **Parameters:**
    - tax - the tax amount of the line item to set


---


