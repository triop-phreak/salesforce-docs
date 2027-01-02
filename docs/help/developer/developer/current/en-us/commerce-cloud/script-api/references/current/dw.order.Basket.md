---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3ccc0f4f4d0213815150b000f63f83a5679bc15341ea2389b6c6b6775566beb8
title: Class Basket
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.order.Basket.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Basket.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e5ce4745db2a18ee3fafafe65a7a0c645ff76c6795034ffca6d5de0a6240de75
products:
  - B2C Commerce
---

# Class Basket

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.object.PersistentObject](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.PersistentObject.md)
    - [dw.object.ExtensibleObject](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.ExtensibleObject.md)
      - [dw.order.LineItemCtnr](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md)
        - [dw.order.Basket](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Basket.md)

The Basket class represents a shopping cart.


## Property Summary

| Property                                                                                          | Description                                                                                                                                    |
| ------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| [agentBasket](#agentbasket): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`                         | Returns if the basket was created by an agent.                                                                                                 |
| [inventoryReservationExpiry](#inventoryreservationexpiry): [Date](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Date.md) `(read-only)` | Returns the timestamp when the inventory for this basket expires.                                                                              |
| [orderBeingEdited](#orderbeingedited): [Order](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Order.md) `(read-only)`                   | Returns the order that this basket represents if the basket is being used to edit an order, otherwise this method  returns null.               |
| [orderNoBeingEdited](#ordernobeingedited): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`             | Returns the number of the order that this basket represents if the basket is being used to edit an order,  otherwise this method returns null. |
| [taxRoundedAtGroup](#taxroundedatgroup): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`             | Use this method to check if the Basket was calculated with grouped taxation calculation.                                                       |
| [temporary](#temporary): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`                             | Returns if the basket is temporary.                                                                                                            |

## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

| Method                                                                                                                              | Description                                                                                                                                                                                                                                         |
| ----------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [getInventoryReservationExpiry](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Basket.md#getinventoryreservationexpiry)()                                                 | Returns the timestamp when the inventory for this basket expires.                                                                                                                                                                                   |
| [getOrderBeingEdited](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Basket.md#getorderbeingedited)()                                                                     | Returns the order that this basket represents if the basket is being used to edit an order, otherwise this method  returns null.                                                                                                                    |
| [getOrderNoBeingEdited](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Basket.md#getordernobeingedited)()                                                                 | Returns the number of the order that this basket represents if the basket is being used to edit an order,  otherwise this method returns null.                                                                                                      |
| [isAgentBasket](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Basket.md#isagentbasket)()                                                                                 | Returns if the basket was created by an agent.                                                                                                                                                                                                      |
| [isTaxRoundedAtGroup](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Basket.md#istaxroundedatgroup)()                                                                     | Use this method to check if the Basket was calculated with grouped taxation calculation.                                                                                                                                                            |
| [isTemporary](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Basket.md#istemporary)()                                                                                     | Returns if the basket is temporary.                                                                                                                                                                                                                 |
| [releaseInventory](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Basket.md#releaseinventory)()                                                                           | <p>  Release all inventory previously reserved for this basket.                                                                                                                                                                                     |
| [reserveInventory](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Basket.md#reserveinventory)()                                                                           | <p>  Reserves inventory for all items in this basket for 10 minutes.                                                                                                                                                                                |
| [reserveInventory](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Basket.md#reserveinventorynumber)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md))                                         | <p>  Reserve inventory for all items in this basket for 10 minutes.                                                                                                                                                                                 |
| [reserveInventory](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Basket.md#reserveinventorynumber-boolean)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)) | <p>  Reserve inventory for all items in this basket for 10 minutes.                                                                                                                                                                                 |
| [setBusinessType](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Basket.md#setbusinesstypenumber)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md))                                           | Set the type of the business this order has been placed in.<br/>  Possible values are [LineItemCtnr.BUSINESS_TYPE_B2C](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#business_type_b2c) or [LineItemCtnr.BUSINESS_TYPE_B2B](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#business_type_b2b). |
| [setChannelType](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Basket.md#setchanneltypenumber)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md))                                             | Set the channel type in which sales channel this order has been created.                                                                                                                                                                            |
| ~~[setCustomerNo](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Basket.md#setcustomernostring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))~~                                           | Sets the customer number of the customer associated with this container.                                                                                                                                                                            |
| [startCheckout](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Basket.md#startcheckout)()                                                                                 | Register a "start checkout" event for the current basket.                                                                                                                                                                                           |
| [updateCurrency](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Basket.md#updatecurrency)()                                                                               | Updates the basket currency if different to session currency, otherwise does nothing.                                                                                                                                                               |

### Methods inherited from class LineItemCtnr

[addNote](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#addnotestring-string), [createBillingAddress](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#createbillingaddress), [createBonusProductLineItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#createbonusproductlineitembonusdiscountlineitem-product-productoptionmodel-shipment), [createCouponLineItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#createcouponlineitemstring), [createCouponLineItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#createcouponlineitemstring-boolean), [createGiftCertificateLineItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#creategiftcertificatelineitemnumber-string), [createGiftCertificatePaymentInstrument](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#creategiftcertificatepaymentinstrumentstring-money), [createPaymentInstrument](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#createpaymentinstrumentstring-money), [createPaymentInstrumentFromWallet](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#createpaymentinstrumentfromwalletcustomerpaymentinstrument-money), [createPriceAdjustment](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#createpriceadjustmentstring), [createPriceAdjustment](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#createpriceadjustmentstring-discount), [createProductLineItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#createproductlineitemproduct-productoptionmodel-shipment), [createProductLineItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#createproductlineitemproductlistitem-shipment), [createProductLineItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#createproductlineitemstring-shipment), [createProductLineItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#createproductlineitemstring-quantity-shipment), [createShipment](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#createshipmentstring), [createShippingPriceAdjustment](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#createshippingpriceadjustmentstring), [getAdjustedMerchandizeTotalGrossPrice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#getadjustedmerchandizetotalgrossprice), [getAdjustedMerchandizeTotalNetPrice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#getadjustedmerchandizetotalnetprice), [getAdjustedMerchandizeTotalPrice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#getadjustedmerchandizetotalprice), [getAdjustedMerchandizeTotalPrice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#getadjustedmerchandizetotalpriceboolean), [getAdjustedMerchandizeTotalTax](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#getadjustedmerchandizetotaltax), [getAdjustedShippingTotalGrossPrice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#getadjustedshippingtotalgrossprice), [getAdjustedShippingTotalNetPrice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#getadjustedshippingtotalnetprice), [getAdjustedShippingTotalPrice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#getadjustedshippingtotalprice), [getAdjustedShippingTotalTax](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#getadjustedshippingtotaltax), [getAllGiftCertificateLineItems](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#getallgiftcertificatelineitems), [getAllLineItems](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#getalllineitems), [getAllProductLineItems](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#getallproductlineitems), [getAllProductLineItems](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#getallproductlineitemsstring), [getAllProductQuantities](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#getallproductquantities), [getAllShippingPriceAdjustments](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#getallshippingpriceadjustments), [getBillingAddress](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#getbillingaddress), [getBonusDiscountLineItems](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#getbonusdiscountlineitems), [getBonusLineItems](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#getbonuslineitems), [getBusinessType](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#getbusinesstype), [getChannelType](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#getchanneltype), [getCouponLineItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#getcouponlineitemstring), [getCouponLineItems](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#getcouponlineitems), [getCurrencyCode](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#getcurrencycode), [getCustomer](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#getcustomer), [getCustomerEmail](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#getcustomeremail), [getCustomerName](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#getcustomername), [getCustomerNo](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#getcustomerno), [getDefaultShipment](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#getdefaultshipment), [getEtag](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#getetag), [getGiftCertificateLineItems](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#getgiftcertificatelineitems), [getGiftCertificateLineItems](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#getgiftcertificatelineitemsstring), [getGiftCertificatePaymentInstruments](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#getgiftcertificatepaymentinstruments), [getGiftCertificatePaymentInstruments](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#getgiftcertificatepaymentinstrumentsstring), [getGiftCertificateTotalGrossPrice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#getgiftcertificatetotalgrossprice), [getGiftCertificateTotalNetPrice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#getgiftcertificatetotalnetprice), [getGiftCertificateTotalPrice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#getgiftcertificatetotalprice), [getGiftCertificateTotalTax](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#getgiftcertificatetotaltax), [getMerchandizeTotalGrossPrice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#getmerchandizetotalgrossprice), [getMerchandizeTotalNetPrice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#getmerchandizetotalnetprice), [getMerchandizeTotalPrice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#getmerchandizetotalprice), [getMerchandizeTotalTax](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#getmerchandizetotaltax), [getNotes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#getnotes), [getPaymentInstrument](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#getpaymentinstrument), [getPaymentInstruments](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#getpaymentinstruments), [getPaymentInstruments](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#getpaymentinstrumentsstring), [getPriceAdjustmentByPromotionID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#getpriceadjustmentbypromotionidstring), [getPriceAdjustments](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#getpriceadjustments), [getProductLineItems](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#getproductlineitems), [getProductLineItems](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#getproductlineitemsstring), [getProductQuantities](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#getproductquantities), [getProductQuantities](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#getproductquantitiesboolean), [getProductQuantityTotal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#getproductquantitytotal), [getShipment](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#getshipmentstring), [getShipments](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#getshipments), [getShippingPriceAdjustmentByPromotionID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#getshippingpriceadjustmentbypromotionidstring), [getShippingPriceAdjustments](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#getshippingpriceadjustments), [getShippingTotalGrossPrice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#getshippingtotalgrossprice), [getShippingTotalNetPrice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#getshippingtotalnetprice), [getShippingTotalPrice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#getshippingtotalprice), [getShippingTotalTax](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#getshippingtotaltax), [getTaxTotalsPerTaxRate](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#gettaxtotalspertaxrate), [getTotalGrossPrice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#gettotalgrossprice), [getTotalNetPrice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#gettotalnetprice), [getTotalTax](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#gettotaltax), [isExternallyTaxed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#isexternallytaxed), [isTaxRoundedAtGroup](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#istaxroundedatgroup), [removeAllPaymentInstruments](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#removeallpaymentinstruments), [removeBonusDiscountLineItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#removebonusdiscountlineitembonusdiscountlineitem), [removeCouponLineItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#removecouponlineitemcouponlineitem), [removeGiftCertificateLineItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#removegiftcertificatelineitemgiftcertificatelineitem), [removeNote](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#removenotenote), [removePaymentInstrument](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#removepaymentinstrumentpaymentinstrument), [removePriceAdjustment](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#removepriceadjustmentpriceadjustment), [removeProductLineItem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#removeproductlineitemproductlineitem), [removeShipment](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#removeshipmentshipment), [removeShippingPriceAdjustment](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#removeshippingpriceadjustmentpriceadjustment), [setCustomerEmail](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#setcustomeremailstring), [setCustomerName](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#setcustomernamestring), [updateOrderLevelPriceAdjustmentTax](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#updateorderlevelpriceadjustmenttax), [updateTotals](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#updatetotals), [verifyPriceAdjustmentLimits](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#verifypriceadjustmentlimits)
### Methods inherited from class ExtensibleObject

[describe](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.ExtensibleObject.md#describe), [getCustom](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.ExtensibleObject.md#getcustom)
### Methods inherited from class PersistentObject

[getCreationDate](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.PersistentObject.md#getcreationdate), [getLastModified](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.PersistentObject.md#getlastmodified), [getUUID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.PersistentObject.md#getuuid)
### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Property Details

### agentBasket
- agentBasket: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : Returns if the basket was created by an agent.
      
      
      An agent basket is created by an agent on behalf of the customer in comparison to a storefront basket which is
      created by the customer e.g. in the storefront. An agent basket can be created with
      [BasketMgr.createAgentBasket()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.BasketMgr.md#createagentbasket).



---

### inventoryReservationExpiry
- inventoryReservationExpiry: [Date](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Date.md) `(read-only)`
  - : Returns the timestamp when the inventory for this basket expires.
      
      
      It will return `null` for the following reasons:
      
      - No reservation for the basket was done
      - Reservation is outdated meaning the timestamp is in the past
      
      
      
      
      
      Please note that the expiry timestamp will not always be valid for the whole basket. It will not be valid for
      new items added or items whose quantity has changed after the reservation was done.



---

### orderBeingEdited
- orderBeingEdited: [Order](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Order.md) `(read-only)`
  - : Returns the order that this basket represents if the basket is being used to edit an order, otherwise this method
      returns null. Baskets created via [BasketMgr.createBasketFromOrder(Order)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.BasketMgr.md#createbasketfromorderorder) will create a reference
      to the order that was used to create this basket (please check limitations around basket accessibility in
      [BasketMgr.createBasketFromOrder(Order)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.BasketMgr.md#createbasketfromorderorder)).



---

### orderNoBeingEdited
- orderNoBeingEdited: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the number of the order that this basket represents if the basket is being used to edit an order,
      otherwise this method returns null. Baskets created via [BasketMgr.createBasketFromOrder(Order)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.BasketMgr.md#createbasketfromorderorder)
      will create a reference to the order that was used to create this basket (please check limitations around basket
      accessibility in [BasketMgr.createBasketFromOrder(Order)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.BasketMgr.md#createbasketfromorderorder)).



---

### taxRoundedAtGroup
- taxRoundedAtGroup: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : Use this method to check if the Basket was calculated with grouped taxation calculation.
      
      
      If the tax is rounded on group level, the tax is applied to the summed-up tax basis for each tax rate.



---

### temporary
- temporary: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : Returns if the basket is temporary.
      
      
      Temporary baskets are separate from shopper storefront and agent baskets, and are intended for use to perform
      calculations or create an order without disturbing a shopper's open storefront basket. A temporary basket can be
      created with [BasketMgr.createTemporaryBasket()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.BasketMgr.md#createtemporarybasket).



---

## Method Details

### getInventoryReservationExpiry()
- getInventoryReservationExpiry(): [Date](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Date.md)
  - : Returns the timestamp when the inventory for this basket expires.
      
      
      It will return `null` for the following reasons:
      
      - No reservation for the basket was done
      - Reservation is outdated meaning the timestamp is in the past
      
      
      
      
      
      Please note that the expiry timestamp will not always be valid for the whole basket. It will not be valid for
      new items added or items whose quantity has changed after the reservation was done.


    **Returns:**
    - the inventory reservation expiry timestamp or `null`


---

### getOrderBeingEdited()
- getOrderBeingEdited(): [Order](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Order.md)
  - : Returns the order that this basket represents if the basket is being used to edit an order, otherwise this method
      returns null. Baskets created via [BasketMgr.createBasketFromOrder(Order)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.BasketMgr.md#createbasketfromorderorder) will create a reference
      to the order that was used to create this basket (please check limitations around basket accessibility in
      [BasketMgr.createBasketFromOrder(Order)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.BasketMgr.md#createbasketfromorderorder)).


    **Returns:**
    - the order that this basket represents if the basket is being used to edit an order, otherwise this method
              returns null.



---

### getOrderNoBeingEdited()
- getOrderNoBeingEdited(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the number of the order that this basket represents if the basket is being used to edit an order,
      otherwise this method returns null. Baskets created via [BasketMgr.createBasketFromOrder(Order)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.BasketMgr.md#createbasketfromorderorder)
      will create a reference to the order that was used to create this basket (please check limitations around basket
      accessibility in [BasketMgr.createBasketFromOrder(Order)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.BasketMgr.md#createbasketfromorderorder)).


    **Returns:**
    - the number of the order that this basket represents if the basket is being used to edit an order,
              otherwise this method returns null.



---

### isAgentBasket()
- isAgentBasket(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Returns if the basket was created by an agent.
      
      
      An agent basket is created by an agent on behalf of the customer in comparison to a storefront basket which is
      created by the customer e.g. in the storefront. An agent basket can be created with
      [BasketMgr.createAgentBasket()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.BasketMgr.md#createagentbasket).


    **Returns:**
    - `true` if the basket was created by an agent otherwise `false`


---

### isTaxRoundedAtGroup()
- isTaxRoundedAtGroup(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Use this method to check if the Basket was calculated with grouped taxation calculation.
      
      
      If the tax is rounded on group level, the tax is applied to the summed-up tax basis for each tax rate.


    **Returns:**
    - `true` if the Basket was calculated with grouped taxation


---

### isTemporary()
- isTemporary(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Returns if the basket is temporary.
      
      
      Temporary baskets are separate from shopper storefront and agent baskets, and are intended for use to perform
      calculations or create an order without disturbing a shopper's open storefront basket. A temporary basket can be
      created with [BasketMgr.createTemporaryBasket()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.BasketMgr.md#createtemporarybasket).


    **Returns:**
    - `true` if the basket is temporary otherwise `false`


---

### releaseInventory()
- releaseInventory(): [Status](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Status.md)
  - : 
      
      Release all inventory previously reserved for this basket. This is not needed for a normal workflow.
      You can call `dw.order.Basket.reserveInventory()` one time after every basket change.
      For performance and scaling reasons, avoid calling `dw.order.Basket.releaseInventory()`
      before `dw.order.Basket.reserveInventory()`. The `reserveInventory` function works in
      an optimized way to release inventory reservations that are no longer relevant.
      
      
      
      
      The method implements its own transaction handling. Calling the method from inside a transaction is disallowed
      and results in an exception being thrown. This behavior differs when calling the method from an **OCAPI
       hook**. OCAPI hooks handle transactions themselves, so in this case there is also no need to do any transaction
      handling, but to ensure the shortest possible locking of the inventory this method should only be called _as
       the last step_ in the OCAPI hook.


    **Returns:**
    - a Status instance with - Status.OK if release inventory was successful, otherwise Status.ERROR.


---

### reserveInventory()
- reserveInventory(): [Status](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Status.md)
  - : 
      
      Reserves inventory for all items in this basket for 10 minutes. Any reservations created by previous calls of
      this method are replaced.
      
      
      
      
      Sample workflow for subsequent basket reservations:
      
      
      
      
      1. Request: Add item to basket and reserve the basket.
      
      
      
      
      
      ```
         transaction.begin()
         basket.createProductLineItem("sku1",2,basket.defaultShipment)
         basket.commit()
         basket.reserveInventory()
         // The reservation {sku1:2} is complete.
      ```
      
      
      
      
      
      2. Request: Add item to basket.
      
      
      
      
      
      ```
         transaction.begin()
         basket.createProductLineItem("sku2",2,basket.defaultShipment)
         basket.commit()
         basket.reserveInventory()
         // The reservation {sku1:2, sku2:2} is complete. The previous reservation was overwritten.
      ```
      
      
      
      
      
      3. Request: Remove item from basket.
      
      
      
      
      
      ```
         transaction.begin()
         basket.removeProductLineItem(item1)
         basket.commit()
         basket.reserveInventory()
         // The reservation {sku2:2} is complete. The previous reservation was
         // overwritten and a quantity of 2 is released for sku1.
      ```
      
      
      
      
      
      The method can be used to reserve basket items before checkout to ensure that inventory is still available at the
      time an order is created from the basket using [OrderMgr.createOrder(Basket)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderMgr.md#createorderbasket). If all or some
      basket items are not reserved before creating an order, [OrderMgr.createOrder(Basket)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderMgr.md#createorderbasket) will
      validate item availability and will fail if any item is unavailable. Calling this method in the same request as
      [OrderMgr.createOrder(Basket)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderMgr.md#createorderbasket) is unnecessary and discouraged for performance reasons.
      
      
      
      
      The maximum quantity that can be reserved at one time is equal to the ATS (Available To Sell) quantity. (See
      [ProductInventoryRecord.getATS()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductInventoryRecord.md#getats).)
      
      
      
      
      When using B2C Commerce inventory, reserving basket inventory does not reduce ATS. In this case, converting the
      basket to an order reduces ATS by the reserved amount. For example, consider a product with an ATS quantity of 5
      and no reservations. If a basket reserves a quantity of 3, then other baskets still see an ATS of 5 but can only
      reserve a quantity of 2.
      
      
      
      
      When using Omnichannel Inventory, reserving basket inventory reduces ATS. In this case, converting the basket to
      an order doesn't reduce ATS. In the previous example, after the first basket reserved a quantity of 3, other
      baskets would see an ATS of 2.
      
      
      
      
      Reservations can only be made for products with an inventory record. The reservation of product bundles is
      controlled by the _Use Bundle Inventory Only_ setting on the inventory list. The setting allows inventory to
      be reserved for just the bundle or for the bundle and its bundled products.
      
      
      
      
      The following conditions must be met for the method to succeed:
      
      - an inventory list must be assigned to the current site
      - all products in the basket must exist, and must not be of type Master or ProductSet
      - each product line item must have a valid quantity
      - each product must have an inventory record, or the inventory list must define that products without inventory  record are available by default
      - the reservation must succeed for each item as described above.
      
      
      
      
      
      The method implements its own transaction handling. Calling the method from inside a transaction is disallowed
      and results in an exception being thrown. This behavior differs when calling the method from an **OCAPI
       hook**. OCAPI hooks handle transactions themselves, so in this case there is also no need to do any transaction
      handling, but to ensure the shortest possible locking of the inventory this method should only be called _as
       the last step_ in the OCAPI hook.
      
      
      
      
      If the reservation fails with an ERROR status, existing valid reservations for the basket will remain unchanged
      but no new reservations will be made. This might lead to a partially reserved basket.
      
      
      
      
      Behaves same as `reserveInventory( null, false );`.
      
      
      
      
      This method must not be used with
      
      - the **CreateOrder2**pipelet, or
      - [OrderMgr.createOrder(Basket)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderMgr.md#createorderbasket), or
      - [OrderMgr.createOrder(Basket, String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderMgr.md#createorderbasket-string)
      
      in the same request.


    **Returns:**
    - a Status instance with - Status.OK if all items could be reserved, otherwise Status.ERROR meaning no
              items were reserved.



---

### reserveInventory(Number)
- reserveInventory(reservationDurationInMinutes: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [Status](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Status.md)
  - : 
      
      Reserve inventory for all items in this basket for 10 minutes. Any reservations created by previous calls of
      this method are replaced.
      
      
      
      
      Sample workflow for subsequent basket reservations:
      
      
      
      
      1. Request: Add item to basket and reserve the basket.
      
      
      
      
      
      ```
         transaction.begin()
         basket.createProductLineItem("sku1",2,basket.defaultShipment)
         basket.commit()
         basket.reserveInventory()
         // The reservation {sku1:2} is complete.
      ```
      
      
      
      
      
      2. Request: Add item to basket.
      
      
      
      
      
      ```
         transaction.begin()
         basket.createProductLineItem("sku2",2,basket.defaultShipment)
         basket.commit()
         basket.reserveInventory()
         // The reservation {sku1:2, sku2:2} is complete. The previous reservation was overwritten.
      ```
      
      
      
      
      
      3. Request: Remove item from basket.
      
      
      
      
      
      ```
         transaction.begin()
         basket.removeProductLineItem(item1)
         basket.commit()
         basket.reserveInventory()
         // The reservation {sku2:2} is complete. The previous reservation was
         // overwritten and a quantity of 2 is released for sku1.
      ```
      
      
      
      
      
      The method can be used to reserve basket items before checkout to ensure that inventory is still available at the
      time an order is created from the basket using [OrderMgr.createOrder(Basket)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderMgr.md#createorderbasket). If all or some
      basket items are not reserved before creating an order, [OrderMgr.createOrder(Basket)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderMgr.md#createorderbasket) will
      validate item availability and will fail if any item is unavailable. Calling this method in the same request as
      [OrderMgr.createOrder(Basket)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderMgr.md#createorderbasket) is unnecessary and discouraged for performance reasons.
      
      
      
      
      The maximum quantity that can be reserved at one time is equal to the ATS (Available To Sell) quantity. (See
      [ProductInventoryRecord.getATS()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductInventoryRecord.md#getats).)
      
      
      
      
      When using B2C Commerce inventory, reserving basket inventory does not reduce ATS. In this case, converting the
      basket to an order reduces ATS by the reserved amount. For example, consider a product with an ATS quantity of 5
      and no reservations. If a basket reserves a quantity of 3, then other baskets still see an ATS of 5 but can only
      reserve a quantity of 2.
      
      
      
      
      When using Omnichannel Inventory, reserving basket inventory reduces ATS. In this case, converting the basket to
      an order doesn't reduce ATS. In the previous example, after the first basket reserved a quantity of 3, other
      baskets would see an ATS of 2.
      
      
      
      
      Reservations can only be made for products with an inventory record. The reservation of product bundles is
      controlled by the _Use Bundle Inventory Only_ setting on the inventory list. The setting allows inventory to
      be reserved for just the bundle or for the bundle and its bundled products.
      
      
      
      
      The following conditions must be met for the method to succeed:
      
      - an inventory list must be assigned to the current site
      - all products in the basket must exist, and must not be of type Master or ProductSet
      - each product line item must have a valid quantity
      - each product must have an inventory record, or the inventory list must define that products without inventory  record are available by default
      - the reservation must succeed for each item as described above.
      
      
      
      
      
      The method implements its own transaction handling. Calling the method from inside a transaction is disallowed
      and results in an exception being thrown. This behavior differs when calling the method from an **OCAPI
       hook**. OCAPI hooks handle transactions themselves, so in this case there is also no need to do any transaction
      handling, but to ensure the shortest possible locking of the inventory this method should only be called _as
       the last step_ in the OCAPI hook.
      
      
      
      
      [getInventoryReservationExpiry()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Basket.md#getinventoryreservationexpiry) can be used to determine when the expiration will expire.
      
      
      
      
      If the reservation fails with an ERROR status, existing valid reservations for the basket will remain unchanged
      but no new reservations will be made. This might lead to a partially reserved basket.
      
      
      
      
      Behaves same as `reserveInventory( reservationDurationInMinutes, false );`.
      
      
      
      
      This method must not be used with
      
      - the **CreateOrder2**pipelet, or
      - [OrderMgr.createOrder(Basket)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderMgr.md#createorderbasket), or
      - [OrderMgr.createOrder(Basket, String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderMgr.md#createorderbasket-string)
      
      in the same request.


    **Parameters:**
    - reservationDurationInMinutes - reservation duration in minutes, specifying how long the reservation will             last. The maximum value for the reservation duration is 240 minutes.

    **Returns:**
    - a Status instance with - Status.OK if all items could be reserved, otherwise Status.ERROR meaning no
              items were reserved.



---

### reserveInventory(Number, Boolean)
- reserveInventory(reservationDurationInMinutes: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), removeIfNotAvailable: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)): [Status](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Status.md)
  - : 
      
      Reserve inventory for all items in this basket for 10 minutes. Any reservations created by previous calls of
      this method are replaced.
      
      
      
      
      Sample workflow for subsequent basket reservations:
      
      
      
      
      1. Request: Add item to basket and reserve the basket.
      
      
      
      
      
      ```
         transaction.begin()
         basket.createProductLineItem("sku1",2,basket.defaultShipment)
         basket.commit()
         basket.reserveInventory()
         // The reservation {sku1:2} is complete
      ```
      
      
      
      
      
      2. Request: Add item to basket.
      
      
      
      
      
      ```
         transaction.begin()
         basket.createProductLineItem("sku2",2,basket.defaultShipment)
         basket.commit()
         basket.reserveInventory()
         // The reservation {sku1:2, sku2:2} is complete. The previous reservation was overwritten.
      ```
      
      
      
      
      
      3. Request: Remove item from basket.
      
      
      
      
      
      ```
         transaction.begin()
         basket.removeProductLineItem(item1)
         basket.commit()
         basket.reserveInventory()
         // The reservation {sku2:2} is complete. The previous reservation was
         // overwritten and a quantity of 2 is released for sku1.
      ```
      
      
      
      
      
      The method can be used to reserve basket items before checkout to ensure that inventory is still available at the
      time an order is created from the basket using [OrderMgr.createOrder(Basket)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderMgr.md#createorderbasket). If all or some
      basket items are not reserved before creating an order, [OrderMgr.createOrder(Basket)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderMgr.md#createorderbasket) will
      validate item availability and will fail if any item is unavailable. Calling this method in the same request as
      [OrderMgr.createOrder(Basket)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderMgr.md#createorderbasket) is unnecessary and discouraged for performance reasons.
      
      
      
      
      The maximum quantity that can be reserved at one time is equal to the ATS (Available To Sell) quantity. (See
      [ProductInventoryRecord.getATS()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductInventoryRecord.md#getats).)
      
      
      
      
      When using B2C Commerce inventory, reserving basket inventory does not reduce ATS. In this case, converting the
      basket to an order reduces ATS by the reserved amount. For example, consider a product with an ATS quantity of 5
      and no reservations. If a basket reserves a quantity of 3, then other baskets still see an ATS of 5 but can only
      reserve a quantity of 2.
      
      
      
      
      When using Omnichannel Inventory, reserving basket inventory reduces ATS. In this case, converting the basket to
      an order doesn't reduce ATS. In the previous example, after the first basket reserved a quantity of 3, other
      baskets would see an ATS of 2.
      
      
      
      
      Reservations can only be made for products with an inventory record. The reservation of product bundles is
      controlled by the _Use Bundle Inventory Only_ setting on the inventory list. The setting allows inventory to
      be reserved for just the bundle or for the bundle and its bundled products.
      
      
      
      
      The following conditions must be met for the method to succeed:
      
      - an inventory list must be assigned to the current site
      - all products in the basket must exist, and must not be of type Master or ProductSet
      - each product line item must have a valid quantity
      - each product must have an inventory record, or the inventory list must define that products without inventory  record are available by default
      - the reservation must succeed for each item as described above or `removeIfNotAvailable`is set to  `true`
      
      
      
      
      
      The method implements its own transaction handling. Calling the method from inside a transaction is disallowed
      and results in an exception being thrown. This behavior differs when calling the method from an **OCAPI
       hook**. OCAPI hooks handle transactions themselves, so in this case there is also no need to do any transaction
      handling, but to ensure the shortest possible locking of the inventory this method should only be called _as
       the last step_ in the OCAPI hook.
      
      
      
      
      [getInventoryReservationExpiry()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Basket.md#getinventoryreservationexpiry) can be used to determine when the expiration will expire.
      
      
      
      
      If the reservation fails with an ERROR status, existing valid reservations for the basket will remain unchanged
      but no new reservations will be made. This might lead to a partially reserved basket.
      
      
      
      
      If the reservation succeeds with an OK status and `removeIfNotAvailable` is `true`, basket
      line items quantities might have been changed or line items might have been removed. The returned
      [Status](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Status.md) object will contain information about the changes. Possible values for
      [StatusItem.getCode()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.StatusItem.md#getcode) are:
      
      - BUNDLE\_REMOVED - a bundle item was removed completely
      - ITEM\_REMOVED - a product line item was removed completely
      - ITEM\_QUANTITY\_REDUCED - the quantity of a line item was reduced
      
      [StatusItem.getDetails()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.StatusItem.md#getdetails) will contain for each item the **sku** and **uuid** of the item
      which was changed/removed.
      
      
      
      
      This method must not be used with
      
      - the **CreateOrder2**pipelet, or
      - [OrderMgr.createOrder(Basket)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderMgr.md#createorderbasket), or
      - [OrderMgr.createOrder(Basket, String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderMgr.md#createorderbasket-string)
      
      in the same request.


    **Parameters:**
    - reservationDurationInMinutes - reservation duration in minutes, specifying how long the reservation will             last. The maximum value for the reservation duration is 240 minutes.
    - removeIfNotAvailable - if `true` is specified it will not fail if not the full quantity of the             items can be reserved. Item quantity will be reduced to the quantity that could be reserved. Item will             be removed if not at least quantity 1 for the item could be reserved. Different to that if a bundle             line item cannot be reserved completely it will be removed including dependent line item (bundled             items).

    **Returns:**
    - a Status instance with - Status.OK meaning reservation process was successful. In case of
              `removeIfNotAvailable` is true, status might contain status items
              ([Status.getItems()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Status.md#getitems)) for each item that needed to be changed or removed. In the worst
              case this could result in an empty basket and no items reserved. A Status instance with - Status.ERROR
              will be returned if `removeIfNotAvailable` is false and not all items could be reserved fully
              or any unexpected error occurred.



---

### setBusinessType(Number)
- setBusinessType(aType: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): void
  - : Set the type of the business this order has been placed in.
      
      Possible values are [LineItemCtnr.BUSINESS_TYPE_B2C](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#business_type_b2c) or [LineItemCtnr.BUSINESS_TYPE_B2B](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#business_type_b2b).


    **Parameters:**
    - aType - the business type to set for this basket


---

### setChannelType(Number)
- setChannelType(aType: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): void
  - : Set the channel type in which sales channel this order has been created. This can be used to distinguish order
      placed through e.g. Storefront, Call Center or Marketplace.
      
      Possible values are [LineItemCtnr.CHANNEL_TYPE_STOREFRONT](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#channel_type_storefront),
      [LineItemCtnr.CHANNEL_TYPE_CALLCENTER](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#channel_type_callcenter), [LineItemCtnr.CHANNEL_TYPE_MARKETPLACE](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#channel_type_marketplace),
      [LineItemCtnr.CHANNEL_TYPE_DSS](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#channel_type_dss), [LineItemCtnr.CHANNEL_TYPE_STORE](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#channel_type_store),
      [LineItemCtnr.CHANNEL_TYPE_PINTEREST](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#channel_type_pinterest), [LineItemCtnr.CHANNEL_TYPE_TWITTER](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#channel_type_twitter),
      [LineItemCtnr.CHANNEL_TYPE_FACEBOOKADS](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#channel_type_facebookads), [LineItemCtnr.CHANNEL_TYPE_SUBSCRIPTIONS](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#channel_type_subscriptions),
      [LineItemCtnr.CHANNEL_TYPE_ONLINERESERVATION](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#channel_type_onlinereservation),
      [LineItemCtnr.CHANNEL_TYPE_INSTAGRAMCOMMERCE](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#channel_type_instagramcommerce), [LineItemCtnr.CHANNEL_TYPE_GOOGLE](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#channel_type_google),
      [LineItemCtnr.CHANNEL_TYPE_YOUTUBE](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#channel_type_youtube), [LineItemCtnr.CHANNEL_TYPE_TIKTOK](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#channel_type_tiktok),
      [LineItemCtnr.CHANNEL_TYPE_SNAPCHAT](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#channel_type_snapchat), [LineItemCtnr.CHANNEL_TYPE_WHATSAPP](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#channel_type_whatsapp) The
      value for [LineItemCtnr.CHANNEL_TYPE_CUSTOMERSERVICECENTER](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#channel_type_customerservicecenter) and
      [LineItemCtnr.CHANNEL_TYPE_CHATGPT](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#channel_type_chatgpt) and [LineItemCtnr.CHANNEL_TYPE_GEMINI](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#channel_type_gemini) and
      [LineItemCtnr.CHANNEL_TYPE_META_UCP](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#channel_type_meta_ucp) and [LineItemCtnr.CHANNEL_TYPE_TIKTOK_UCP](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#channel_type_tiktok_ucp) are
      also available, but it can not be set by the scripting API, it is set only internally.


    **Parameters:**
    - aType - the channel type to set for this basket


---

### setCustomerNo(String)
- ~~setCustomerNo(customerNo: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void~~
  - : Sets the customer number of the customer associated with this container.
      
      
      Note this method has little effect as it only sets the customer number and it does _not re-link the basket with
       a customer profile&lt;/&gt; object, nor is the number copied into the [Order](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Order.md) should one be created from
       the basket. Use [Order.setCustomer(Customer)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Order.md#setcustomercustomer) instead for a registered customer. For a
       guest customer the customerNo is usually generated during order creation and the attribute is set at order level.


    **Parameters:**
    - customerNo - the customer number of the customer associated with this container.

    **Deprecated:**
**warning:** The method has been deprecated. Please use [Order.setCustomer(Customer)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Order.md#setcustomercustomer)
            instead for registered customer. For guest customer the customerNo is usually generated during order
            creation and the attribute is set at order level.

---

### startCheckout()
- startCheckout(): void
  - : Register a "start checkout" event for the current basket. This event is tracked for AB test statistics
      but otherwise has no effect on the basket. The system will register at most one checkout per basket per session.



---

### updateCurrency()
- updateCurrency(): void
  - : Updates the basket currency if different to session currency, otherwise does nothing.
      
      
      Use [Session.setCurrency(Currency)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Session.md#setcurrencycurrency) to set the currency for the session. To reflect the session
      currency change to the basket you need to update the basket with this method. This ensures that any upcoming
      basket recalculation, which is based on the session currency, matches the basket currency.
      
      
      
      
      ```
      ...
          if (basket.getBillingAddress().getCountryCode() == 'DE'){
            var newCurrency : Currency = Currency.getCurrency('EUR');
            session.setCurrency( newCurrency );
            basket.updateCurrency();
          }
          customBasketRecalculate();
      ...
      ```



---


