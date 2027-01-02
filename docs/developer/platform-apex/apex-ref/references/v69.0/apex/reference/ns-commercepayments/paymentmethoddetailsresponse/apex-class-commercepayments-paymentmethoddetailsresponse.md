---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4760e3cf49a222f445c34678c081e628b01c04cb142b623e4fa30c504b3c7b46
title: PaymentMethodDetailsResponse Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-commercepayments/paymentmethoddetailsresponse/apex-class-commercepayments-paymentmethoddetailsresponse.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-commercepayments-paymentmethoddetailsresponse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4a05ee19a6803b7550dff633866cc3923884d545ce77547f38c5964fcfaf59a3
products:
  - Salesforce Platform
---

# PaymentMethodDetailsResponse Class

This class contains the details about the payment method.

## Namespace

[CommercePayments](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-commercepayments.md)

## Example


```apex

commercepayments.AlternativePaymentMethodResponse alternativePaymentMethodResponse = new commercepayments.AlternativePaymentMethodResponse();
alternativePaymentMethodResponse.setEmail('alternativePaymentMethod');
alternativePaymentMethodResponse.setEmail('foo@foo.com');
alternativePaymentMethodResponse.setGatewayToken('NMoPoIOnTZSaRaWcV7gUUXe');
alternativePaymentMethodResponse.setGatewayTokenDetails('gateway token details');
commercepayments.PaymentMethodDetailsResponse response = new commercepayments.PaymentMethodDetailsResponse();
response.setAlternativePaymentMethod(alternativePaymentMethodResponse);
```

-   **[PaymentMethodDetailsResponse Methods](#paymentmethoddetailsresponse-methods)**  


## PaymentMethodDetailsResponse Methods

The following are methods for `PaymentMethodDetailsResponse`.

-   **[setAlternativePaymentMethod(alternativePaymentMethod)](#setalternativepaymentmethodalternativepaymentmethod)**  


    Sets the alternative payment method details.

-   **[setCardPaymentMethod(cardPaymentMethod)](#setcardpaymentmethodcardpaymentmethod)**  


    Sets the details about the card payment method.


### `setAlternativePaymentMethod(alternativePaymentMethod)`

Sets the alternative payment method details.

#### Signature

`public void setAlternativePaymentMethod(commercepayments.AlternativePaymentMethodResponse alternativePaymentMethod)`



#### Parameters

-   **_alternativePaymentMethod_**: Type: [CommercePayments.AlternativePaymentMethodResponse](https://developer.salesforce.com/docs/platform/apex-ref/references/alternativepaymentmethodresponse/apex-class-commercepayments-alternativepaymentmethodresponse.md#alternativepaymentmethodresponse-class) Details of the alternative payment method.

#### Return Value

Type: void

### `setCardPaymentMethod(cardPaymentMethod)`

Sets the details about the card payment method.

#### Signature

`public void setCardPaymentMethod(commercepayments.CardPaymentMethodResponse cardPaymentMethod)`



#### Parameters

-   **_cardPaymentMethod_**: Type: [CommercePayments.CardPaymentMethodResponse](https://developer.salesforce.com/docs/platform/apex-ref/references/cardpaymentmethodresponse/apex-class-commercepayments-cardpaymentmethodresponse.md#cardpaymentmethodresponse-class) Details about the card payment method.

#### Return Value

Type: void

