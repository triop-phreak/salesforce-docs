---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 26e48ad0a27e70873cc0b545d4fcadbf3a0d6a7846e5fac8e2f46026e36ff9c2
title: AuthApiPaymentMethodRequest Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-commercepayments/authapipaymentmethodrequest/apex-class-commercepayments-authapipaymentmethodrequest.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-commercepayments-authapipaymentmethodrequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 18a7b02364fc04f5559a341dbeb56bf798edc1901d4c56fe4c06aa2296f2b70c
products:
  - Salesforce Platform
---

# AuthApiPaymentMethodRequest Class

Sends information about a payment method to a gateway adapter during an authorization service call.

## Namespace

[CommercePayments](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-commercepayments.md)

## Usage

Contains information about the payment method that is used for an authorization request. It contains all available payment methods as fields, but populates only one field for each request. The gateway adapter uses this class when constructing an authorization request. An object of this class is available through the `paymentMethod` field on the [`AuthorizationRequest Class`](https://developer.salesforce.com/docs/platform/apex-ref/references/authorizationrequest/apex-class-commercepayments-authorizationrequest.md#authorizationrequest-class) object.

-   **[AuthApiPaymentMethodRequest Constructors](#authapipaymentmethodrequest-constructors)**  

-   **[AuthApiPaymentMethodRequest Properties](#authapipaymentmethodrequest-properties)**  


## AuthApiPaymentMethodRequest Constructors

The following are constructors for `AuthApiPaymentMethodRequest`.

-   **[AuthApiPaymentMethodRequest(cardPaymentMethodRequest)](#authapipaymentmethodrequestcardpaymentmethodrequest)**  


    Constructs a sample `cardPaymentMethodRequest`. This constructor is intended for test usage and throws an exception if used outside of the Apex test context.

-   **[AuthApiPaymentMethodRequest()](#authapipaymentmethodrequest)**  


    Constructor for `AuthApiPaymentMethodRequest`.


### AuthApiPaymentMethodRequest(cardPaymentMethodRequest)

Constructs a sample `cardPaymentMethodRequest`. This constructor is intended for test usage and throws an exception if used outside of the Apex test context.

#### Signature

`global AuthApiPaymentMethodRequest(commercepayments.CardPaymentMethodRequest cardPaymentMethodRequest)`



#### Parameters

-   **_cardPaymentMethodRequest_**: Type: [commercepayments.CardPaymentMethodRequest](https://developer.salesforce.com/docs/platform/apex-ref/references/cardpaymentmethodrequest/apex-class-commercepayments-cardpaymentmethodrequest.md#cardpaymentmethodrequest-class) Contains information about the card payment method. Used to send information to a gateway adapter during a service call.

### AuthApiPaymentMethodRequest()

Constructor for `AuthApiPaymentMethodRequest`.

#### Signature

`global AuthApiPaymentMethodRequest()`



## AuthApiPaymentMethodRequest Properties

The following are properties for `AuthApiPaymentMethodRequest`.

-   **[cardPaymentMethod](#cardpaymentmethod)**  


    The card payment method object used in a payment method request.


### cardPaymentMethod

The card payment method object used in a payment method request.

#### Signature

`global commercepayments.CardPaymentMethodRequest cardPaymentMethod {get; set;}`



#### Property Value

Type: [commercepayments.CardPaymentMethodRequest](https://developer.salesforce.com/docs/platform/apex-ref/references/cardpaymentmethodrequest/apex-class-commercepayments-cardpaymentmethodrequest.md#cardpaymentmethodrequest-class)

