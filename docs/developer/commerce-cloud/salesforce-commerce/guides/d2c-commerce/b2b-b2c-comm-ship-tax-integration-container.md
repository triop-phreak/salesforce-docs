---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1338592ce0340d7c45022cd5ee91281ff5b7123d9262d77800478f4aee6399a2
title: Shipping and Tax Integration
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/guides/d2c-commerce/b2b-b2c-comm-ship-tax-integration-container.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-b2c-comm-ship-tax-integration-container.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8368a662c0b23b89f2d45ec6a19b843e77a2181013855c14b590d80f04cd9604
products:
  - B2B Commerce
---
# Shipping and Tax Integration

A single API call fetches both shipping and tax costs for cart items in B2B stores.

**note:** In the Winter ‘24 release, we introduced Commerce extensions for pricing, inventory, shipping, taxes, and other services. While the checkout integrations framework is still supported, we recommend extensions over integrations because they offer more targeted customizations for your B2B or B2C store. Plus, they’re available for more Commerce domains. See [Get Started With Salesforce Commerce Extensions](https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/extensions.html).

## Shipping and Tax API

Because shipping and tax providers require the same inputs to make their respective calculations, a single API call fetches both shipping and tax costs for cart items.

An asynchronous shipping cost and tax API call to service providers is triggered when a shopper enters a shipping address.

![Diagram of shipping and tax integration.](https://developer.salesforce.com/media/d2c-commerce/shipping_tax_flow_2.png)

Here’s the structure of RetrieveDeliveryMethod, the triggering shipping and tax calculation API call.

```
{
   “id” : ID : // the cart delivery group id
   “deliveryMethods” :  DeliveryMethodCollectionRepresentation :
   “deliveryAddress” : AddressRepresentation : // selected delivery address
   “cartItems” : CartItemCollectionRepresentation :
}

```

Here’s a sample DeliveryGroupRepresentation.

```
{
   “id”:”2Dg456789012345678AAA”,
   "cartItems":{
       Total: 1,
       carItems:
       [
         {
           "cartItemId":"0a9456789012345678AAA",
           "productId":"01txx0000006i44AAA",
           "name":"shower bar",
           "listPrice":"29.95",
           "salesPrice":"20.00",
           "totalTax":"1.85",
           "totalAmount":"1",
           "totalPrice":"31.80",
           "totalAdjustmentAmount":"31.80"
         }
       ]
   },
   "deliveryMethods":{
     “total: 2”,
     “items” :
     [
       {
         "id":"2Dm456789012345678AAA",
         "shippingFee":14.00,
         "currencyCode":"USD",
         "carrier":"UPS",
         "classOfService":"Next Day Shipping",
         “timeOfArrival” : “2020-11-05T13:15:30Z”
         "selected":true
       },
       {
         "id":"2Dm123789012345678EAA",
         "shippingFee":9.00,
         "currencyCode":"USD",
         "carrier":"UPS",
         "classOfService":"Three Day Shipping",
         “timeOfArrival” : “2020-11-07T16:15:30Z”
         "selected":false
       }
     ]},
   "shippingAddress":{
      "AddressType":"Shipping",
      "City":"Boston",
      "Country":"USA",
      "Id":"81Wxx0000000001EAA",
      "IsPrimary":true,
      "Name":"Home Address",
      "PostalCode":"01234",
      "State":"MA",
      "Street":"1 Milk Street"
   }
}
```

## Shipping Reference Package

A reference shipping integration package supports both B2B Commerce implementations. You can use it as a template to create your own shipping calculation package.

Clone or download the [Shipping Reference Integration Package](https://github.com/forcedotcom/commerce-on-lightning/tree/main/examples/b2c/checkout/integrations) package.

## Tax Reference Package

A reference tax integration package supports both B2B Commerce and implementations. You can use it as a template to create your own tax calculation package.

Clone or download the [Tax Reference Integration Package](https://github.com/forcedotcom/commerce-on-lightning/tree/main/examples/b2c/checkout/integrations) package.
