---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 54ba28b8cb93f26bc4bf895899e42192b30a1ddec634b62f47915ba7d9b19a3d
title: Cart Validation using SPI
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/retail-cloud/guides/cart-validation-via-spi.md
canonical_url: https://developer.salesforce.com/docs/commerce/retail-cloud/guide/cart-validation-via-spi.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 225ec53cd43d4f78f13db8ad3efb6652812882c7a045d0ea370fbe09f11e7cbf
products:
  - Retail
---
# Cart Validation using SPI

Point of Sale Cart Validation SPI allows the POS app to send a cart to a merchant's external system for validation before order placement. The SPI also reserves inventory, ensuring that items are held for the customer until the order is confirmed. Triggered early in the order flow, this can help merchants manage stock and prevent fraud.

- Modern POS App Build: 10.7.1 or greater
- Platform Support: iPad & iPhone
- Offline Support: No

**note:** For details on this SPI, see [Cart Validation SPI](https://developer.salesforce.com/docs/commerce/retail-cloud/references/cart-validation-spi?meta=Summary) in the Point of Sale reference documentation.

For a comprehensive list of Point of Sale APIs and SPIs, see [Point of Sale API, SPI, and Webhook Overview](https://developer.salesforce.com/docs/commerce/retail-cloud/guide/retail-cloud-api-spi-webhook-specs.html).

## Configure Cart Validation SPI

1. In CMS, go to **Integrations** | **Custom Connectors**.

2. Click **Create**.

3. For Connector Type, select **SPI**.

4. For Endpoint Name, select **CART_VALIDATION**.

5. For API Endpoint, specify the external endpoint.

6. For Integration Type, select **HTTP_POST**.

7. Specify any required JSON headers. For example, `{"Content-Type":"application/json"}`. See [Point of Sale API, SPI, and Webhook Overview](https://developer.salesforce.com/docs/commerce/retail-cloud/guide/retail-cloud-api-spi-webhook-specs.html) for examples.

8. Configure the rest of the fields as needed.

9. Save your changes.

![Example of settings for the SPI.](https://developer.salesforce.com/docs/media/retail-cloud/rt-pos-orders-process-validate-cart-spi-settings.png)

## Configure Additional SPI and Omnichannel

This section covers optional configurations that can help with inventory tracking, tax calculation, and delivery flexibility. While not required for basic functionality, configuring these settings can unlock advanced features like store-level inventory visibility, SPI-based tax handling, and support for complex fulfillment scenarios.

### Configure Inventory SPI

1. Configure an inventory. See [Inventory Configuration](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_inventory_configuration.htm&type=5) in _Salesforce Help_.

2. Select **SPI** as the Provider.

3. Enable Track Store Inventory in the same Inventory Configuration.

### Configure Tax Engine SPI

1. Configure a tax engine. See [Integrate Tax Engines](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_3p_int_tax_overview.htm) in _Salesforce Help_.

2. Select **SPI** as the Tax Engine.

3. Configure the [Tax Calculation SPI](https://developer.salesforce.com/docs/commerce/retail-cloud/guide/tax-integration-via-spi.html).

### Configure Omni Settings

1.  Enable these [Omnichannel](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_enabling_omni_settings.htm) settings.

    - Enable Order Delivery Grouping

    - Allow Multiple Shipments Per Cart/Order

    - Allow Multiple Delivery and Pickup Dates Per Order

    - Allow Multiple Shipping Addresses Per Order

2.  Configure the [Delivery Group SPI](https://developer.salesforce.com/docs/commerce/retail-cloud/guide/retrieve-delivery-groups-via-spi.html).

## Sample Request and Response

The Cart Validation SPI is triggered just before an order is placed, validating the cart’s contents. It can also manage inventory, such as making reservations. There are two phases during the order placement process: phase 1 and phase 2.

Once a tender type is selected, the app makes the phase 1 call to Point of Sale backend services. During this phase, the POS app invokes the Cart Validation SPI. Because phase 1 occurs before payment is fully processed, inventory reservation also takes place at this stage. The SPI is called only once, even in multi-tender or remote Pay By Link scenarios. Regardless of the number or type of tenders, only one phase 1 call is made.

In this example, if a product’s quantity exceeds 4, a validation failure occurs, displaying an error that the product is out of inventory. For quantities below 4, the validation completes successfully and does not block the checkout flow. The quantity of 4 is just an example, and merchants can customize the validation rules, including the thresholds and error messages, according to their needs.

![The POS shows a shopping cart with 4 selected as the quantity for a product.](https://developer.salesforce.com/docs/media/retail-cloud/rt-pos-orders-process-validate-cart-spi-pos-1.jpg)![The POS shows an error message indicating that the cart cannot be exported.](https://developer.salesforce.com/docs/media/retail-cloud/rt-pos-orders-process-validate-cart-spi-pos-2.png)

### Request

`POST/merchant/spi/sample/endpoint/sa/cartValidation`

The request includes all cart items and their associated details. The `cartItemList` contains information for each product in the cart. Key product identifiers such as `productId` and `variantGroupId` are paired with attributes like name, size, color, and quantity. Pricing fields include base price, discounts, subtotal, and total. Each item also includes fulfillment data, such as `fulfillmentType`, `fulfillmentSubType`, and delivery or pickup time slots. Tax information is provided at both item and unit levels, with support for VAT, exemptions, and detailed tax rate metadata. The request also accounts for price adjustments, including promotional discounts and manager-approved overrides.

Additionally, each item supports metadata such as sales associate attribution, return eligibility, required deposits, serial numbers, product condition, and optional notes or return reasons. These details ensure all validations—pricing, taxes, fulfillment, and returnability—are covered before proceeding to checkout.

#### Special Use Case – Delivery Groups

In the Delivery Group SPI, merchants can pass custom product attributes as part of the request. These attributes are defined in the CMS under **Store Management** | **Store Settings** | **Product**, by setting the Merchant-specific product attributes to be provided in SPI request (spiCustomProductAttributes). Merchants can enter a comma-separated list of case-insensitive fields from the product collection. For example, `variantGroupId`, `salePrice`, `manufacturer`, and `brand`. After configuration, these attributes are included in the Delivery Group SPI response.

Note that these custom attributes must be real fields in the product schema and configured at the store level. The overall request schema includes `cartId`, `editOrderId`, `cartItemList`, and `deliveryGroupList`.

```java
{
  "cartId": "string",
  "editOrderId": "string",
  "cartItemList": [
    {
      "productId": "string",
      "variantGroupId": "string",
      "name": "string",
      "price": 0,
      "quantity": 0,
      "orderItemId": "It can have values like 1, 2, 3, etc... which represents line item number within the order.",
      "imageURL": "string",
      "subTotal": 0,
      "discount": 0,
      "total": 0,
      "size": "39-42 or M or 38 etc...",
      "color": "Light Grey or Black etc...",
      "itemStatus": "COMPLETED",
      "gtin": "string",
      "fulfillmentType": "IN_STORE",
      "fulfillmentSubType": "DEFAULT",
      "salesAssociateAttributionList": [
        {
          "storeAssociateId": "string",
          "contributionPercentage": 0,
          "attributionNote": "string",
          "firstName": "string",
          "lastName": "string"
        }
      ],
      "epc": "string",
      "masterProductId": "string",
      "subProducts": [
        "string"
      ],
      "productClass": "string",
      "serialNumber": "string",
      "productCondition": "NEW",
      "reasons": [
        {
          "reasonCodeType": "TRANSACTION_DISCOUNT",
          "reasonCode": "string",
          "reasonText": "string"
        }
      ],
      "dateTimeSlot": {
        "slotId": "1234",
        "slotDate": 0,
        "selectedTimeSlot": "09:00 - 12:00",
        "dateTimeSlotType": "Delivery"
      },
      "priceCorrection": {
        "originalPrice": 0,
        "approvingManagerId": "string"
      },
      "deliveryGroupId": "string",
      "formAttributes": [
        [
          {
            "key": "color",
            "value": "red"
          }
        ]
      ],
      "pickupDetailId": "string",
      "productTax": {
        "totalTax": 0,
        "taxExemption": 0,
        "taxRateList": [
          {
            "countryCode": "US",
            "state": "string",
            "postalCode": "string",
            "taxType": "CLASS",
            "chargeType": "TAX",
            "nonRefundable": false,
            "taxRate": 7.25,
            "taxClass": "Tax Class for Shoes and Clothing - PS0001",
            "taxCode": "string",
            "taxAmount": 7.25,
            "perUnitTaxAmount": 1.25,
            "taxName": "string",
            "displayTaxName": "string",
            "corporateTaxId": "HST-74252RT0001",
            "printTaxName": "string",
            "externalTaxId": "string",
            "isExempt": false,
            "taxDescription": "string",
            "jurisdiction": "string",
            "registrationNumber": "string"
          }
        ],
        "vatRateList": [
          {
            "countryCode": "US",
            "state": "string",
            "postalCode": "string",
            "taxType": "CLASS",
            "chargeType": "TAX",
            "nonRefundable": false,
            "taxRate": 7.25,
            "taxClass": "Tax Class for Shoes and Clothing - PS0001",
            "taxCode": "string",
            "taxAmount": 7.25,
            "perUnitTaxAmount": 1.25,
            "taxName": "string",
            "displayTaxName": "string",
            "corporateTaxId": "HST-74252RT0001",
            "printTaxName": "string",
            "externalTaxId": "string",
            "isExempt": false,
            "taxDescription": "string",
            "jurisdiction": "string",
            "registrationNumber": "string"
          }
        ],
        "valueAddedTax": 0,
        "taxableAmount": 0
      },
      "priceAdjustmentList": [
        {
          "description": "string",
          "adjustment": "string",
          "id": "string",
          "price": 0,
          "priceAdjustmentType": "PRICE_OVERRIDE",
          "promoCode": "string",
          "auto": true,
          "discountValue": 0,
          "discountType": "AMOUNT"
        }
      ],
      "returnsEligibility": "ELIGIBLE_FOR_RETURNS",
      "returnsEligibilityText": "string",
      "pickupStoreId": "string",
      "fulfillmentStoreId": "string",
      "totalAdditionalCharge": 0,
      "tlogCustomProductAttributes": "string",
      "externalId": "string",
      "productBundleId": "string",
      "noteList": [
        {
          "cartId": "string",
          "noteId": "string",
          "noteText": "string",
          "transactionId": "string"
        }
      ],
      "registryId": "string",
      "requiredDeposit": 0,
      "paidDeposit": 0
    }
  ],
  "deliveryGroupList": [
    {
      "deliveryGroupId": "string",
      "fulfillmentType": "IN_STORE",
      "fulfillmentSubType": "DEFAULT",
      "shippingMethod": {
        "shippingMethodId": "001",
        "name": "Standard Shipping",
        "description": "string",
        "carrier": "UPS",
        "serviceLevel": "3-5 Days",
        "price": 0,
        "priceAfterShippingDiscount": 0,
        "sortOrder": 0,
        "taxRates": [
          {
            "countryCode": "US",
            "state": "string",
            "postalCode": "string",
            "taxType": "CLASS",
            "chargeType": "TAX",
            "nonRefundable": false,
            "taxRate": 7.25,
            "taxClass": "Tax Class for Shoes and Clothing - PS0001",
            "taxCode": "string",
            "taxAmount": 7.25,
            "perUnitTaxAmount": 1.25,
            "taxName": "string",
            "displayTaxName": "string",
            "corporateTaxId": "HST-74252RT0001",
            "printTaxName": "string",
            "externalTaxId": "string",
            "isExempt": false,
            "taxDescription": "string",
            "jurisdiction": "string",
            "registrationNumber": "string"
          }
        ],
        "vatRates": [
          {
            "countryCode": "US",
            "state": "string",
            "postalCode": "string",
            "taxType": "CLASS",
            "chargeType": "TAX",
            "nonRefundable": false,
            "taxRate": 7.25,
            "taxClass": "Tax Class for Shoes and Clothing - PS0001",
            "taxCode": "string",
            "taxAmount": 7.25,
            "perUnitTaxAmount": 1.25,
            "taxName": "string",
            "displayTaxName": "string",
            "corporateTaxId": "HST-74252RT0001",
            "printTaxName": "string",
            "externalTaxId": "string",
            "isExempt": false,
            "taxDescription": "string",
            "jurisdiction": "string",
            "registrationNumber": "string"
          }
        ],
        "shippingTax": 0,
        "shippingValueAddedTax": 0,
        "taxExemption": 0,
        "deliveryDate": 0,
        "deliveryTimeSlot": "09:00 - 12:00"
      },
      "shippingAddress": {
        "salutation": "string",
        "firstName": "string",
        "lastName": "string",
        "addressLine1": "string",
        "addressLine2": "string",
        "city": "string",
        "state": "string",
        "postalCode": "string",
        "countryCode": "string",
        "phone": "string",
        "storeId": "string",
        "addressType": "string",
        "emailAddress": "string",
        "country": "string"
      },
      "dateTimeSlot": {
        "slotId": "1234",
        "slotDate": 0,
        "selectedTimeSlot": "09:00 - 12:00",
        "dateTimeSlotType": "Delivery"
      },
      "fulfillmentAddress": {
        "salutation": "string",
        "firstName": "string",
        "lastName": "string",
        "addressLine1": "string",
        "addressLine2": "string",
        "city": "string",
        "state": "string",
        "postalCode": "string",
        "countryCode": "string",
        "phone": "string",
        "storeId": "string",
        "addressType": "string",
        "emailAddress": "string",
        "country": "string"
      }
    }
  ]
}

```

### Response

The response includes an error code and error message if there's a validation issue. The schema follows a standard response format, including fields such as `errorMessage`, `errorCode`, and `error`.

```java
{
  "errorMessage": "Invalid request. Please check the request and try again.",
  "errorCode": "INTERNAL_ERROR",
  "error": true
}

```


If the cart validation fails, any reserved inventory is released. Merchants must configure the Inventory Service SPI to make sure that all reserved inventory is properly reverted. For more information, see [Retail Cloud API, SPI, and Webhook Overview](https://developer.salesforce.com/docs/commerce/retail-cloud/guide/retail-cloud-api-spi-webhook-specs.html).

