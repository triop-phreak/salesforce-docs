---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f0930db2f3add8795b00713e2e0a6141a60115678d488ef7fc41f04cc1cf575f
title: ReferencedRefundRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-commercepayments/referencedrefundrequest/apex-class-commercepayments-referencedrefundrequest.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-commercepayments-referencedrefundrequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e7c1c2d9b80afcbc038ac6c80eecf070cb3087d5da6a27dfcff08c508a0bede5
products:
  - Salesforce Platform
---

# ReferencedRefundRequest

Access information about the referenced refund requests. Extends the `RefundRequest` class.

## Namespace

[CommercePayments](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-commercepayments.md)

## Example


```apex
global commercepayments.GatewayResponse processRequest(commercepayments.PaymentGatewayContext gatewayContext) {
    commercepayments.RequestType requestType = gatewayContext.getPaymentRequestType();
    if (requestType == commercepayments.RequestType.ReferencedRefund) {
        commercepayments.*ReferencedRefundRequest* refundRequest = (commercepayments.*ReferencedRefundRequest*) gatewayContext.getPaymentRequest();
    }
}
```

-   **[ReferencedRefundRequest Constructors](#referencedrefundrequest-constructors)**  

-   **[ReferencedRefundRequest Properties](#referencedrefundrequest-properties)**  

-   **[ReferencedRefundRequest Methods](#referencedrefundrequest-methods)**  


## ReferencedRefundRequest Constructors

The following are constructors for `ReferencedRefundRequest`.

-   **[ReferencedRefundRequest(amount, paymentId)](#referencedrefundrequestamount-paymentid)**  


    This constructor is intended for test usage and throws an exception if used outside of the Apex test context.


### ReferencedRefundRequest(amount, paymentId)

This constructor is intended for test usage and throws an exception if used outside of the Apex test context.

#### Parameters

-   **_amount_**:

    Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/double/apex-methods-system-double.md#double-class)

    The amount to be debited or captured.

-   **_paymentId_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The payment record.


## ReferencedRefundRequest Properties

The following are properties for `ReferencedRefundRequest`.

-   **[PaymentId](#paymentid)**  


    References a payment object.

-   **[accountId](#accountid)**  


    References an account.

-   **[amount](#amount)**  


    References an amount.


### PaymentId

References a payment object.

#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### accountId

References an account.

#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### amount

References an amount.

#### Property Value

Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/double/apex-methods-system-double.md#double-class)

## ReferencedRefundRequest Methods

The following are methods for `ReferencedRefundRequest`.

