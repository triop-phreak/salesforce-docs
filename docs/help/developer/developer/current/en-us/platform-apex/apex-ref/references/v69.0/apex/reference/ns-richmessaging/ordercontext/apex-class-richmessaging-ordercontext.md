---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3c07e60ddf73253a5dc0b92d68eb0f039feff4240b467c7a23e644c906c876d5
title: OrderContext Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-richmessaging/ordercontext/apex-class-richmessaging-ordercontext.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-richmessaging-ordercontext.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0467fe1260292b487d9be2c599c9f8b90793b66a9c4388a3f3096d057dcbc65a
products:
  - Salesforce Platform
---

# OrderContext Class

Represents the context information of an order.

## Namespace

[RichMessaging](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-richmessaging.md)

-   **[OrderContext Properties](#ordercontext-properties)**  


## OrderContext Properties

The following are properties for `OrderContext`.

-   **[orderType](#ordertype)**  


    The type of the order.

-   **[orderTypeValue](#ordertypevalue)**  


    The order type variable of the order.

-   **[paymentCheckoutBehavior](#paymentcheckoutbehavior)**  


    The checkout behavior for the payment.

-   **[paymentCheckoutBehaviorValue](#paymentcheckoutbehaviorvalue)**  


    The payment checkout behavior variable of the order.

-   **[orderExpiration](#orderexpiration)**  


    The expiration information for the order.

-   **[orderExpirationValue](#orderexpirationvalue)**  


    The order expiration variable for the order.

-   **[paymentMethodHints](#paymentmethodhints)**  


    The list of payment method hints for the order.

-   **[paymentMethodHintsValue](#paymentmethodhintsvalue)**  


    The payment method hints variable for the order.

-   **[orderBeneficiary](#orderbeneficiary)**  


    The beneficiary information of the order.

-   **[orderBeneficiaryValue](#orderbeneficiaryvalue)**  


    The order beneficiary variable for the order.

-   **[paymentInitiation](#paymentinitiation)**  


    The payment initiation information for the order.

-   **[paymentInitiationValue](#paymentinitiationvalue)**  


    The payment initiation variable for the order.


### `orderType`

The type of the order.

#### Signature

`public String orderType {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `orderTypeValue`

The order type variable of the order.

#### Signature

`public RichMessaging.OrderType orderTypeValue {get; set;}`



#### Property Value

Type: [RichMessaging.OrderType](https://developer.salesforce.com/docs/platform/apex-ref/references/ordertype/apex-enum-richmessaging-ordertype.md)

### `paymentCheckoutBehavior`

The checkout behavior for the payment.

#### Signature

`public String paymentCheckoutBehavior {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `paymentCheckoutBehaviorValue`

The payment checkout behavior variable of the order.

#### Signature

`public RichMessaging.PaymentCheckoutBehavior paymentCheckoutBehaviorValue {get; set;}`



#### Property Value

Type: [RichMessaging.PaymentCheckoutBehavior](https://developer.salesforce.com/docs/platform/apex-ref/references/paymentcheckoutbehavior/apex-enum-richmessaging-paymentcheckoutbehavior.md)

### `orderExpiration`

The expiration information for the order.

#### Signature

`public RichMessaging.OrderExpiration orderExpiration {get; set;}`



#### Property Value

Type: [RichMessaging.OrderExpiration](https://developer.salesforce.com/docs/platform/apex-ref/references/orderexpiration/apex-class-richmessaging-orderexpiration.md#orderexpiration-class)

### `orderExpirationValue`

The order expiration variable for the order.

#### Signature

`public RichMessaging.OrderExpiration orderExpirationValue {get; set;}`



#### Property Value

Type: [RichMessaging.OrderExpiration](https://developer.salesforce.com/docs/platform/apex-ref/references/orderexpiration/apex-class-richmessaging-orderexpiration.md#orderexpiration-class)

### `paymentMethodHints`

The list of payment method hints for the order.

#### Signature

`public List<String> paymentMethodHints {get; set;}`



#### Property Value

Type: List\<String>

### `paymentMethodHintsValue`

The payment method hints variable for the order.

#### Signature

`public List<RichMessaging.PaymentMethodHint> paymentMethodHintsValue {get; set;}`



#### Property Value

Type: List\<[RichMessaging.PaymentMethodHint](https://developer.salesforce.com/docs/platform/apex-ref/references/paymentmethodhint/apex-enum-richmessaging-paymentmethodhint.md)>

### `orderBeneficiary`

The beneficiary information of the order.

#### Signature

`public RichMessaging.OrderBeneficiary orderBeneficiary {get; set;}`



#### Property Value

Type: [RichMessaging.OrderBeneficiary](https://developer.salesforce.com/docs/platform/apex-ref/references/orderbeneficiary/apex-class-richmessaging-orderbeneficiary.md#orderbeneficiary-class)

### `orderBeneficiaryValue`

The order beneficiary variable for the order.

#### Signature

`public RichMessaging.OrderBeneficiary orderBeneficiaryValue {get; set;}`



#### Property Value

Type: [RichMessaging.OrderBeneficiary](https://developer.salesforce.com/docs/platform/apex-ref/references/orderbeneficiary/apex-class-richmessaging-orderbeneficiary.md#orderbeneficiary-class)

### `paymentInitiation`

The payment initiation information for the order.

#### Signature

`public RichMessaging.PaymentInitiation paymentInitiation {get; set;}`



#### Property Value

Type: [RichMessaging.PaymentInitiation](https://developer.salesforce.com/docs/platform/apex-ref/references/paymentinitiation/apex-class-richmessaging-paymentinitiation.md#paymentinitiation-class)

### `paymentInitiationValue`

The payment initiation variable for the order.

#### Signature

`public RichMessaging.PaymentInitiation paymentInitiationValue {get; set;}`



#### Property Value

Type: [RichMessaging.PaymentInitiation](https://developer.salesforce.com/docs/platform/apex-ref/references/paymentinitiation/apex-class-richmessaging-paymentinitiation.md#paymentinitiation-class)

