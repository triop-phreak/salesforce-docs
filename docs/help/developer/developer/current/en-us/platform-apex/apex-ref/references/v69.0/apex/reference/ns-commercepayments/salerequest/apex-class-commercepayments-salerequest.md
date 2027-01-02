---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d204ea583bf0dd021c47f7e43bcfd6a7dfca47b0127ffd2f3f5e944ed520f24b
title: SaleRequest Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-commercepayments/salerequest/apex-class-commercepayments-salerequest.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-commercepayments-salerequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c3b4664aa1dfca1f6c678ebab4773de2ea32eda5efafba883db5ade4cf6ef704
products:
  - Salesforce Platform
---

# SaleRequest Class

Stores information about a sales request.

## Namespace

[CommercePayments](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-commercepayments.md)

## Usage

This class holds all the required details about a sale request. Gateway adapters read the fields of this class object while constructing a sale JSON request thatis sent to the payment gateway. The object of this class is made available through `commercepayments.paymentGatewayContext` by calling `getPaymentRequest()`.

## Example


```apex

     /**
     * Responsibilities:
     * - Set merchant and reference details
     * - Convert amount into minor units (e.g., cents)
     * - Map payment method types (card, ACH, SEPA, etc.)
     * - Include stored payment method token for recurring payments
     * - Optionally include enhanced Level 2/3 data
     *
     * @param saleRequest Input request containing payment and shopper details
     * @return JSON string payload for the payment gateway
     */
    private String buildSaleRequest(commercepayments.SaleRequest saleRequest) {

        // Resolve currency (fallback to user's default if missing)
        String currencyIso = saleRequest.currencyIsoCode;
        if (currencyIso == null) {
            currencyIso = UserInfo.getDefaultCurrency();
        }

        // Extract payment method
        commercepayments.SaleApiPaymentMethodRequest paymentMethod = saleRequest.paymentMethod;

        // Initialize JSON generator
        JSONGenerator jsonGeneratorInstance = JSON.createGenerator(true);
        jsonGeneratorInstance.writeStartObject();

        // Merchant configuration (from Named Credential)
        jsonGeneratorInstance.writeStringField('merchantAccount', '{!$Credential.Username}');

        // Unique reference using timestamp + random suffix
        jsonGeneratorInstance.writeStringField(
            'reference',
            String.valueOf(Datetime.now().getTime()) +
            String.valueOf(Math.random()).substring(2, 8)
        );

        // Amount block
        jsonGeneratorInstance.writeFieldName('amount');
        jsonGeneratorInstance.writeStartObject();
        jsonGeneratorInstance.writeStringField(
            'value',
            String.valueOf((saleRequest.amount * 100.0).intValue()) // convert to minor units
        );
        jsonGeneratorInstance.writeStringField('currency', currencyIso);
        jsonGeneratorInstance.writeEndObject();

        // Payment method block
        jsonGeneratorInstance.writeFieldName('paymentMethod');
        jsonGeneratorInstance.writeStartObject();

        String shopperReference;
        String type = 'scheme'; // default = card

        // Handle stored payment method data (tokenized payments)
        if (saleRequest.paymentMethodData != null) {

            String token = saleRequest.paymentMethodData.get('gatewayToken');
            String paymentMethodType = saleRequest.paymentMethodData.get('paymentMethodType');
            shopperReference = saleRequest.paymentMethodData.get('gatewayReference');

            // Map payment method types to gateway-specific values
            if ('us_bank_account'.equals(paymentMethodType)) {
                type = 'ach';
            } else if ('sepa_debit'.equals(paymentMethodType)) {
                type = 'sepadirectdebit';
            } else if ('au_becs_debit'.equals(paymentMethodType)) {
                type = 'directdebit_AU';
            } else if ('bacs_debit'.equals(paymentMethodType)) {
                type = 'directdebit_GB';
            }

            jsonGeneratorInstance.writeStringField('type', type);
            jsonGeneratorInstance.writeStringField('storedPaymentMethodId', token);
        }

        // Add enhanced scheme data ONLY for card payments
        // Note: Gateway might have validations on L2/L3 data so do test them out before using L2/L3 else transactions might fail
        if (enhancedPaymentData != null && 'scheme'.equals(type)) {
            jsonGeneratorInstance.writeFieldName('additionalData');
            jsonGeneratorInstance.writeStartObject();
            populateEnhancedSchemeData(jsonGeneratorInstance, enhancedPaymentData);
            jsonGeneratorInstance.writeEndObject(); // additionalData
        }

        jsonGeneratorInstance.writeEndObject(); // paymentMethod

        // Recurring / shopper configuration
        jsonGeneratorInstance.writeStringField('shopperInteraction', 'ContAuth');
        jsonGeneratorInstance.writeStringField('recurringProcessingModel', 'UnscheduledCardOnFile');
        jsonGeneratorInstance.writeStringField('shopperReference', shopperReference);

        // Immediate capture
        jsonGeneratorInstance.writeNumberField('captureDelayHours', 0);

        jsonGeneratorInstance.writeEndObject(); // root

        return jsonGeneratorInstance.getAsString();
    }

    /**
     * Populates Level 2 and Level 3 enhanced scheme data.
     *
     * @param jsonGeneratorInstance JSON generator
     * @param enhancedPaymentData Enhanced payment data input
     */
    private void populateEnhancedSchemeData(JSONGenerator jsonGeneratorInstance,
                                            commercepayments.EnhancedPaymentDataInput enhancedPaymentData) {

        // -------- Level 2 fields --------

        if (enhancedPaymentData.totalTaxAmount != null) {
            jsonGeneratorInstance.writeStringField(
                'enhancedSchemeData.totalTaxAmount',
                toMinorUnits(enhancedPaymentData.totalTaxAmount)
            );
        }

        if (enhancedPaymentData.shippingAmount != null) {
            jsonGeneratorInstance.writeStringField(
                'enhancedSchemeData.freightAmount',
                toMinorUnits(enhancedPaymentData.shippingAmount)
            );
        }

        if (enhancedPaymentData.discountAmount != null) {
            jsonGeneratorInstance.writeStringField(
                'enhancedSchemeData.discountAmount',
                toMinorUnits(enhancedPaymentData.discountAmount)
            );
        }

        if (enhancedPaymentData.invoiceNumber != null) {
            jsonGeneratorInstance.writeStringField(
                'enhancedSchemeData.customerReference',
                enhancedPaymentData.invoiceNumber
            );
        }

        // -------- Level 3 fields (line items) --------

        if (enhancedPaymentData.lineItems != null) {
            Integer index = 1;

            for (commercepayments.LineItemInput item : enhancedPaymentData.lineItems) {
                populateLineItemData(
                    jsonGeneratorInstance,
                    item,
                    'enhancedSchemeData.itemDetailLine' + index + '.'
                );
                index++;
            }
        }

        // Shipping / destination info
        if (enhancedPaymentData.shipFromZip != null) {
            jsonGeneratorInstance.writeStringField(
                'enhancedSchemeData.shipFromPostalCode',
                enhancedPaymentData.shipFromZip
            );
        }

        if (enhancedPaymentData.shipToZip != null) {
            jsonGeneratorInstance.writeStringField(
                'enhancedSchemeData.destinationPostalCode',
                enhancedPaymentData.shipToZip
            );
        }

        if (enhancedPaymentData.shipToCountry != null) {
            jsonGeneratorInstance.writeStringField(
                'enhancedSchemeData.destinationCountryCode',
                enhancedPaymentData.shipToCountry
            );
        }
    }

    /**
     * Populates Level 3 line item data.
     *
     * @param jsonGeneratorInstance JSON generator
     * @param item Line item input
     * @param prefix Field prefix for indexed items
     */
    private void populateLineItemData(JSONGenerator jsonGeneratorInstance,
                                      commercepayments.LineItemInput item,
                                      String prefix) {

        if (item.sku != null) {
            jsonGeneratorInstance.writeStringField(prefix + 'productCode', item.sku);
        }

        if (item.name != null) {
            jsonGeneratorInstance.writeStringField(prefix + 'description', item.name);
        }

        if (item.quantity != null) {
            jsonGeneratorInstance.writeStringField(prefix + 'quantity', String.valueOf(item.quantity));
        }

        // Unit price is always written
        jsonGeneratorInstance.writeStringField(
            prefix + 'unitPrice',
            toMinorUnits(item.unitPrice)
        );

        if (item.taxAmount != null) {
            jsonGeneratorInstance.writeStringField(
                prefix + 'taxAmount',
                toMinorUnits(item.taxAmount)
            );
        }

        if (item.discount != null) {
            jsonGeneratorInstance.writeStringField(
                prefix + 'discountAmount',
                toMinorUnits(item.discount)
            );
        }

        if (item.commodityCode != null) {
            jsonGeneratorInstance.writeStringField(prefix + 'commodityCode', item.commodityCode);
        }

        if (item.uom != null) {
            jsonGeneratorInstance.writeStringField(prefix + 'unitOfMeasure', item.uom);
        }
    }

    /**
     * Converts amount to minor units (e.g., dollars → cents).
     *
     * @param amount Decimal amount
     * @return String representation of minor units
     */
    private static String toMinorUnits(Decimal amount) {
        if (amount == null) return null;

        Decimal value = (amount * 100)
            .setScale(0, System.RoundingMode.HALF_UP);

        return String.valueOf(value.intValue());
    }
```

-   **[SaleRequest Constructors](#salerequest-constructors)**  

-   **[SaleRequest Properties](#salerequest-properties)**  

-   **[SaleRequest Methods](#salerequest-methods)**  


## SaleRequest Constructors

The following are constructors for `SaleRequest`.

-   **[SaleRequest(amount)](#salerequestamount)**  


    Constructor for defining an amount for the sale request. This constructor is intended for test usage and throws an exception if used outside of the Apex test context.


### SaleRequest(amount)

Constructor for defining an amount for the sale request. This constructor is intended for test usage and throws an exception if used outside of the Apex test context.

#### Signature

`global SaleRequest(Double amount)`



#### Parameters

-   **_amount_**:

    Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/double/apex-methods-system-double.md#double-class)

    Amount of the sale request.


## SaleRequest Properties

The following are properties for `SaleRequest`.

-   **[accountId](#accountid)**  


    Customer account ID for the sale request.

-   **[amount](#amount)**  


    Amount of the sale request. Can be positive only.

-   **[comments](#comments)**  


    Additional information about the sale request.

-   **[currencyIsoCode](#currencyisocode)**  


    Currency code for the sale request.

-   **[enhancedPaymentData](#enhancedpaymentdata)**  


    Represents enhanced payment data, including Level 2 and Level 3 fields.

-   **[paymentInitiationSourceId](#paymentinitiationsourceid)**  


    ID of the source that initiated the payment.

-   **[paymentMethod](#paymentmethod)**  


    Payment method used in the sale request.

-   **[paymentMethodData](#paymentmethoddata)**  


    Payment method data used in the sale request.

-   **[submittedByMerchant](#submittedbymerchant)**  


    Indicates whether the sale request is submitted by the marchant (`true`) or not (`false`).


### accountId

Customer account ID for the sale request.

#### Signature

`global String accountId {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### amount

Amount of the sale request. Can be positive only.

#### Signature

`global Double amount {get; set;}`



#### Property Value

Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/double/apex-methods-system-double.md#double-class)

### comments

Additional information about the sale request.

#### Signature

`global String comments {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### currencyIsoCode

Currency code for the sale request.

#### Signature

`global String currencyIsoCode {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `enhancedPaymentData`

Represents enhanced payment data, including Level 2 and Level 3 fields.

Supported only for third-party payment gateways; not supported for native payments.

#### Signature

`public commercepayments.EnhancedPaymentDataInput enhancedPaymentData {get; set;}`



#### Property Value

Type: commercepayments.[EnhancedPaymentDataInput](https://developer.salesforce.com/docs/platform/apex-ref/references/enhancedpaymentdatainput/apex-class-commercepayments-enhancedpaymentdatainput.md#enhancedpaymentdatainput-class)

### `paymentInitiationSourceId`

ID of the source that initiated the payment.

Supported only for third-party payment gateways; not supported for native payments. See [PaymentInitiationSource](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_paymentinitiationsource.htm) object documentation for more information.

#### Signature

`public String paymentInitiationSourceId {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### paymentMethod

Payment method used in the sale request.

#### Signature

`global commercepayments.SaleApiPaymentMethodRequest paymentMethod {get; set;}`



#### Property Value

Type: [SaleApiPaymentMethodRequest](https://developer.salesforce.com/docs/platform/apex-ref/references/saleapipaymentmethodrequest/apex-class-commercepayments-saleapipaymentmethodrequest.md#saleapipaymentmethodrequest-class)

### `paymentMethodData`

Payment method data used in the sale request.

This field is populated when `SaleInput` specifies a saved payment method. Accessible using `paymentMethodData` on `SaleRequest`. The map contains these fields from `SavedPaymentMethod`: `GatewayToken`, `Type`, `GatewayReference`, and `StandardEntryCode` for direct gateway interaction without querying the database.

#### Signature

`public Map<String,String> paymentMethodData {get; set;}`



#### Property Value

Type: Map\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class),[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)>

### `submittedByMerchant`

Indicates whether the sale request is submitted by the marchant (`true`) or not (`false`).

#### Signature

`public Boolean submittedByMerchant {get; set;}`



#### Property Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

## SaleRequest Methods

The following are methods for `SaleRequest`.

-   **[equals(obj)](#equalsobj)**  


    Compares this object with the specified object and returns `true` if both objects are equal; otherwise, returns `false`.

-   **[hashCode()](#hashcode)**  


    Maintains the integrity of lists of type `SaleRequest` by determining the uniqueness of the external object records in a list.

-   **[toString()](#tostring)**  


    Converts a date to a string.


### equals(obj)

Compares this object with the specified object and returns `true` if both objects are equal; otherwise, returns `false`.

#### Signature

`global Boolean equals(Object obj)`



#### Parameters

-   **_obj_**:

    Type: Object


#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### hashCode()

Maintains the integrity of lists of type `SaleRequest` by determining the uniqueness of the external object records in a list.

#### Signature

`global Integer hashCode()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

### toString()

Converts a date to a string.

#### Signature

`global String toString()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

