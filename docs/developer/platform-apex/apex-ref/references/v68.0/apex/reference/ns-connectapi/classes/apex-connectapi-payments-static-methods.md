---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0c5e51a324735fd7b0298d1af75e2b9a3cae8a5c3e8aee8500f4e0ee2870c26a
title: Payments Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/classes/apex-connectapi-payments-static-methods.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-payments-static-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 11a20eac2d769a17de8e42bc9ca1b98d5e3d31f4d788173cb897005358fdb143
products:
  - Salesforce Platform
---

# Payments Class

Authorize a payment, capture an authorized payment, and refund an authorized payment.

## Namespace

[ConnectApi](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-classes-connect-api.md)

## Payments Methods

These methods are for `Payments`. All methods are static.

To access Payments methods, you need these permissions.

-   Salesforce Order Management License
-   PaymentsAPIUser user permission. This permission is available with the Salesforce Order Management License. Your Salesforce admin assigns it to your profile.

-   **[authorize(authorizePayment)](#authorizeauthorizepayment)**  


    Authorize a payment.

-   **[postAuth(postAuthorizePayment)](#postauthpostauthorizepayment)**  


    Confirms that the merchant is ready to capture payment of an existing pre-authorized transaction.

-   **[reverseAuthorization(AuthReversalInput, authorizationId)](#reverseauthorizationauthreversalinput-authorizationid)**  


    Reverses a payment authorization.

-   **[capture(AuthCaptureInput, authorizationId)](#captureauthcaptureinput-authorizationid)**  


    Capture an authorized payment.

-   **[refund(ReferencedRefundInput, paymentId)](#refundreferencedrefundinput-paymentid)**  


    Refund an authorized payment.

-   **[sale(sale)](#salesale)**  


    Captures a payment without any prior authorization and creates a payment entity. The payment sale transaction is a combination of an [Authorize](#authorizeauthorizepayment) transaction and [Capture](#captureauthcaptureinput-authorizationid) transaction. This payment sale method allows merchants to request that the funds are transferred to the merchant account in a single command, with no further action (such as charging a credit card) from the merchant.

-   **[tokenizePaymentMethod(tokenizePaymentMethodInput)](#tokenizepaymentmethodtokenizepaymentmethodinput)**  


    Method to take the input parameters of the payment method you want to tokenize and then pass them to the payment gateway's tokenization service. The results of the tokenization request are returned as a response from the payment gateway.


### `authorize(authorizePayment)`

Authorize a payment.

#### API Version

51.0

#### Requires Chatter

No

#### Signature

`global static ConnectApi.AuthorizationResponse authorize(ConnectApi.AuthorizationRequest authorizePayment)`



#### Parameters

- _authorizePayment_

    - : Type: [`ConnectApi.AuthorizationRequest`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-authorization.md)

      Represents a payment authorization.

#### Return Value

Type: [`ConnectApi.AuthorizationResponse`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-authorization-output.md)

### `postAuth(postAuthorizePayment)`

Confirms that the merchant is ready to capture payment of an existing pre-authorized transaction.

#### API Version

54.0

#### Requires Chatter

No

#### Signature

`global static ConnectApi.PostAuthorizationResponse postAuth(ConnectApi.PostAuthRequest postAuthorizePayment)`



#### Parameters

- _postAuthorizePayment_

    - : Type: [`ConnectApi.PostAuthRequest`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-post-auth.md)

      Information about the payment, payment method, and payment gateway from the original payment authorization.

#### Return Value

Type: [`ConnectApi.PostAuthorizationResponse`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-post-auth-output.md)

### `reverseAuthorization(AuthReversalInput, authorizationId)`

Reverses a payment authorization.

#### API Version

51.0

#### Requires Chatter

No

#### Signature

`global static ConnectApi.AuthorizationReversalResponse reverseAuthorization(ConnectApi.AuthorizationReversalRequest AuthReversalInput, String authorizationId)`



#### Parameters

- _AuthReversalInput_

    - : Type: [`ConnectApi.AuthorizationReversalRequest`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-auth-reversal.md)

      Input information for the payment authorization reversal.

- _authorizationId_

    - : Type: String

      The ID of the payment authorization to be reversed.

#### Return Value

Type: [`ConnectApi.AuthorizationReversalResponse`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-auth-reversal-output.md)

### `capture(AuthCaptureInput, authorizationId)`

Capture an authorized payment.

#### API Version

50.0

#### Requires Chatter

No

#### Signature

`global static ConnectApi.CaptureResponse capture(ConnectApi.CaptureRequest AuthCaptureInput, String authorizationId)`



#### Parameters

- _AuthCaptureInput_

    - : Type: [`ConnectApi.CaptureRequest`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-capture.md)

      A `ConnectApi.CaptureRequest` object with information about the payment capture.

- _authorizationId_

    - : Type: String

      ID of the payment authorization. Required.

#### Return Value

Type: [`ConnectApi.CaptureResponse`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-capture-output.md)

### `refund(ReferencedRefundInput, paymentId)`

Refund an authorized payment.

To access Payments methods, you need these permissions.

-   Salesforce Order Management License
-   PaymentsAPIUser user permission. This permission is available with the Salesforce Order Management License. Your Salesforce admin assigns it to your profile.

#### API Version

50.0

#### Requires Chatter

No

#### Signature

`global static ConnectApi.ReferencedRefundResponse refund(ConnectApi.ReferencedRefundRequest ReferencedRefundInput, String paymentId)`



#### Parameters

- _ReferencedRefundInput_

    - : Type: [`ConnectApi.ReferencedRefundRequest`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-referenced-refund.md)

      A `ConnectApi.ReferencedRefundRequest` object with information about the refund.

- _paymentId_

    - : Type: String

      ID of the payment to be refunded. Required.

#### Return Value

Type: [`ConnectApi.ReferencedRefundResponse`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-refund-service-output.md)

### `sale(sale)`

Captures a payment without any prior authorization and creates a payment entity. The payment sale transaction is a combination of an [Authorize](#authorizeauthorizepayment) transaction and [Capture](#captureauthcaptureinput-authorizationid) transaction. This payment sale method allows merchants to request that the funds are transferred to the merchant account in a single command, with no further action (such as charging a credit card) from the merchant.

#### API Version

54.0

#### Requires Chatter

No

#### Signature

`global static ConnectApi.SaleResponse sale(ConnectApi.SaleRequest sale)`



#### Parameters

- _sale_

    - : Type: [`ConnectApi.SaleRequest`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-sale.md)

      Payment sale input class.

#### Return Value

Type: [`ConnectApi.SaleResponse`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-sale-output.md)



### `tokenizePaymentMethod(tokenizePaymentMethodInput)`

Method to take the input parameters of the payment method you want to tokenize and then pass them to the payment gateway's tokenization service. The results of the tokenization request are returned as a response from the payment gateway.

#### API Version

52.0

#### Requires Chatter

No

#### Signature

`global static ConnectApi.PaymentMethodTokenizationResponse tokenizePaymentMethod(ConnectApi.PaymentMethodTokenizationRequest tokenizePaymentMethodInput)`



#### Parameters

- _tokenizePaymentMethodInput_

    - : Type: [`ConnectApi.PaymentMethodTokenizationRequest`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-payment-method-tokenization.md)

      Information about the payment method to be tokenized.

#### Return Value

Type: [`ConnectApi.PaymentMethodTokenizationResponse`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-payment-method-tokenization-output.md)

#### Usage

Accepts input parameters representing a payment method and passes them in a tokenization request to the payment gateway. The results of the tokenization request are returned as a response from the payment gateway. If the tokenization was successful, the response contains the tokenized value and details about the tokenization process. Otherwise, the response contains an error message and details about the error.

#### Example


```apex
ConnectApi.PaymentMethodTokenizationRequest request = new ConnectApi.PaymentMethodTokenizationRequest();
request.paymentGatewayId = ‘0b0xx0000001Ja5AAE’;
ConnectApi.CardPaymentMethodRequest cpmRequest = new ConnectApi.CardPaymentMethodRequest();
cpmRequest.cardHolderName = ‘Jo Manager’;
cpmRequest.expiryMonth = 11;
cpmRequest.expiryYear = 2222;
cpmRequest.cardNumber = ‘4111111111111111’;
cpmRequest.cvv = ‘111’;
cpmRequest.cardCategory = ConnectApi.CardCategory.CreditCard;
cpmRequest.cardType = ConnectApi.CardType.Visa.name();
request.cardPaymentMethod = cpmRequest;
ConnectApi.PaymentMethodTokenizationResponse response = ConnectApi.Payments.tokenizePaymentMethod(request);
```

