---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fcfa1c79d4bdb975522d581e6675e26c40df74e4b1b795d66b04c503d31cbfd8
title: SaleResponse Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-commercepayments/saleresponse/apex-class-commercepayments-saleresponse.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-commercepayments-saleresponse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1c5ef386dd268d2eab96e693aa062d2636e6518457369b629da8b3d15567539c
products:
  - Salesforce Platform
---

# SaleResponse Class

Response sent by payment gateway adapters for a sales service.

## Namespace

[CommercePayments](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-commercepayments.md)

## Usage

The constructor of this class takes no arguments. For example:

`CommercePayments.SaleResponse slr CommercePayments.SaleResponse();`

This class contains details about a customer card that was used as a payment method for Authorization, Sale, or Tokenization request. The gateway adapter reads the fields of this class while constructing a transaction JSON request, which it then sends to the payment gateway. The object of this class is made available by the `cardPaymentMethod` field in [`SaleApiPaymentMethodRequest`](https://developer.salesforce.com/docs/platform/apex-ref/references/saleapipaymentmethodrequest/apex-class-commercepayments-saleapipaymentmethodrequest.md#saleapipaymentmethodrequest-class) and [`AuthApiPaymentMethodRequest`](https://developer.salesforce.com/docs/platform/apex-ref/references/authapipaymentmethodrequest/apex-class-commercepayments-authapipaymentmethodrequest.md#authapipaymentmethodrequest-class).

## Example

This code sample builds a `SaleResponse` object.


```apex
commercepayments.SaleResponse saleResponse = new commercepayments.SaleResponse();
saleResponse.setGatewayReferenceDetails("refDetailString");
saleResponse.setGatewayResultCode("res_code");
saleResponse.setGatewayResultCodeDescription("");
saleResponse.setGatewayReferenceNumber("");
saleResponse.setSalesforceResultCodeInfo(getSalesforceResultCodeInfo(commercepayments.SalesforceResultCode.SUCCESS.name()));
```

-   **[SaleResponse Methods](#saleresponse-methods)**  


## SaleResponse Methods

The following are methods for `SaleResponse`.

-   **[setAmount(amount)](#setamountamount)**  


    Sets the transaction amount. Must be a non-negative value.

-   **[setAsync(async)](#setasyncasync)**  


    Indicates whether the gateway response is received asynchronously (`true`) or not (`false`). When set to `true`, the sale payment record remains in a pending state until the async notification is received.

-   **[setGatewayAvsCode(gatewayAvsCode)](#setgatewayavscodegatewayavscode)**  


    Sets the AVS (address verification system) result code information that the gateway returned. Maximum length of 64 characters.

-   **[setGatewayDate(gatewayDate)](#setgatewaydategatewaydate)**  


    Sets the date that the sale occurred. Some gateways don’t send this value.

-   **[setGatewayMessage(gatewayMessage)](#setgatewaymessagegatewaymessage)**  


    Sets error messages that the gateway returned for the sale request. Maximum length of 255 characters.

-   **[setGatewayReferenceDetails(gatewayReferenceDetails)](#setgatewayreferencedetailsgatewayreferencedetails)**  


    Sets additional data that you can use for subsequent sales. You can use any data that isn’t normalized in financial entities. This field has a maximum length of 1000 characters and can store data as JSON or XML.

-   **[setGatewayReferenceNumber(gatewayReferenceNumber)](#setgatewayreferencenumbergatewayreferencenumber)**  


    Sets the unique gateway reference number for the transaction that the gateway returned. Maximum length of 255 characters.

-   **[setGatewayResultCode(gatewayResultCode)](#setgatewayresultcodegatewayresultcode)**  


    Sets a gateway-specific result code. The code may be mapped to a Salesforce-specific result code. Maximum length of 64 characters.

-   **[setGatewayResultCodeDescription(gatewayResultCodeDescription)](#setgatewayresultcodedescriptiongatewayresultcodedescription)**  


    Sets a description of the gateway-specific result code that a payment gateway returned. Maximum length of 1000 characters.

-   **[setPaymentMethodTokenizationResponse(paymentMethodTokenizationResponse)](#setpaymentmethodtokenizationresponsepaymentmethodtokenizationresponse)**  


    Sets information from the gateway about the tokenized payment method.

-   **[setRetryCategory(retryCategory)](#setretrycategoryretrycategory)**  


    Sets the retry category returned by the payment gateway for the failed payment for a batch flow.

-   **[setRetryDecision(retryDecision)](#setretrydecisionretrydecision)**  


    Sets the retry decision.

-   **[setSalesforceResultCodeInfo(salesforceResultCodeInfo)](#setsalesforceresultcodeinfosalesforceresultcodeinfo)**  


    Sets the Salesforce-specific result code information. Payment gateways have many response codes for payment calls. Salesforce uses the result code information to map payment gateway codes to a predefined set of standard Salesforce result codes.


### setAmount(amount)

Sets the transaction amount. Must be a non-negative value.

#### Signature

`global void setAmount(Double amount)`



#### Parameters

-   **_amount_**: Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/double/apex-methods-system-double.md#double-class) The amount of the transaction.

#### Return Value

Type: void

### `setAsync(async)`

Indicates whether the gateway response is received asynchronously (`true`) or not (`false`). When set to `true`, the sale payment record remains in a pending state until the async notification is received.

#### Signature

`public void setAsync(Boolean async)`



#### Parameters

-   **_async_**: Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

#### Return Value

Type: void

### setGatewayAvsCode(gatewayAvsCode)

Sets the AVS (address verification system) result code information that the gateway returned. Maximum length of 64 characters.

#### Signature

`global void setGatewayAvsCode(String gatewayAvsCode)`



#### Parameters

-   **_gatewayAvsCode_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) Used to verify the address mapped to a payment method when the payments platform requests tokenization from the payment gateway.

#### Return Value

Type: void

### setGatewayDate(gatewayDate)

Sets the date that the sale occurred. Some gateways don’t send this value.

#### Signature

`global void setGatewayDate(Datetime gatewayDate)`



#### Parameters

-   **_gatewayDate_**: Type: [Datetime](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/datetime/apex-methods-system-datetime.md#datetime-class)

#### Return Value

Type: void

### setGatewayMessage(gatewayMessage)

Sets error messages that the gateway returned for the sale request. Maximum length of 255 characters.

#### Signature

`global void setGatewayMessage(String gatewayMessage)`



#### Parameters

-   **_gatewayMessage_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

#### Return Value

Type: void

### setGatewayReferenceDetails(gatewayReferenceDetails)

Sets additional data that you can use for subsequent sales. You can use any data that isn’t normalized in financial entities. This field has a maximum length of 1000 characters and can store data as JSON or XML.

#### Signature

`global void setGatewayReferenceDetails(String gatewayReferenceDetails)`



#### Parameters

-   **_gatewayReferenceDetails_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

#### Return Value

Type: void

### setGatewayReferenceNumber(gatewayReferenceNumber)

Sets the unique gateway reference number for the transaction that the gateway returned. Maximum length of 255 characters.

#### Signature

`global void setGatewayReferenceNumber(String gatewayReferenceNumber)`



#### Parameters

-   **_gatewayReferenceNumber_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) Unique authorization ID created by the payment gateway.

#### Return Value

Type: void

### setGatewayResultCode(gatewayResultCode)

Sets a gateway-specific result code. The code may be mapped to a Salesforce-specific result code. Maximum length of 64 characters.

#### Signature

`global void setGatewayResultCode(String gatewayResultCode)`



#### Parameters

-   **_gatewayResultCode_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) Gateway-specific result code. Must be used to map a Salesforce-specific result code.

#### Return Value

Type: void

### setGatewayResultCodeDescription(gatewayResultCodeDescription)

Sets a description of the gateway-specific result code that a payment gateway returned. Maximum length of 1000 characters.

#### Signature

`global void setGatewayResultCodeDescription(String gatewayResultCodeDescription)`



#### Parameters

-   **_gatewayResultCodeDescription_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) Description of the gateway’s result code. Use this field to learn more about why the gateway returned a certain result code.

#### Return Value

Type: void

### setPaymentMethodTokenizationResponse(paymentMethodTokenizationResponse)

Sets information from the gateway about the tokenized payment method.

#### Signature

`global void setPaymentMethodTokenizationResponse(commercepayments.PaymentMethodTokenizationResponse paymentMethodTokenizationResponse)`



#### Parameters

-   **_paymentMethodTokenizationResponse_**: Type: [PaymentMethodTokenizationResponse](https://developer.salesforce.com/docs/platform/apex-ref/references/paymentmethodtokenizationresponse/apex-class-commercepayments-paymentmethodtokenizationresponse.md#paymentmethodtokenizationresponse-class) Gateway response sent by payment gateway adapters for the payment method tokenization request. The response includes the payment method’s token ID value.

#### Return Value

Type: void

### `setRetryCategory(retryCategory)`

Sets the retry category returned by the payment gateway for the failed payment for a batch flow.

#### Signature

`public void setRetryCategory(commercepayments.RetryCategory retryCategory)`



#### Parameters

-   **_retryCategory_**: Type: commercepayments.[RetryCategory](https://developer.salesforce.com/docs/platform/apex-ref/references/retrycategory/apex-enum-commercepayments-retrycategory.md) Specifies the payment failure category used to determine retry eligibility.

#### Return Value

Type: void

### `setRetryDecision(retryDecision)`

Sets the retry decision.

#### Signature

`public void setRetryDecision(commercepayments.RetryDecision retryDecision)`



#### Parameters

-   **_retryDecision_**: Type: commercepayments.[RetryDecision](https://developer.salesforce.com/docs/platform/apex-ref/references/retrydecision/apex-enum-commercepayments-retrydecision.md) Determines whether the payment operation can be retried based on the retry category.

#### Return Value

Type: void

### setSalesforceResultCodeInfo(salesforceResultCodeInfo)

Sets the Salesforce-specific result code information. Payment gateways have many response codes for payment calls. Salesforce uses the result code information to map payment gateway codes to a predefined set of standard Salesforce result codes.

#### Signature

`global void setSalesforceResultCodeInfo(commercepayments.SalesforceResultCodeInfo salesforceResultCodeInfo)`



#### Parameters

-   **_salesforceResultCodeInfo_**: Type: [SalesforceResultCodeInfo](https://developer.salesforce.com/docs/platform/apex-ref/references/salesforceresultcodeinfo/apex-class-commercepayments-salesforceresultcodeinfo.md#salesforceresultcodeinfo) Sets the Salesforce-specific result code information. Payment gateways have many response codes for payment calls. Salesforce uses the result code information to map payment gateway codes to a predefined set of standard Salesforce result codes.

#### Return Value

Type: void

