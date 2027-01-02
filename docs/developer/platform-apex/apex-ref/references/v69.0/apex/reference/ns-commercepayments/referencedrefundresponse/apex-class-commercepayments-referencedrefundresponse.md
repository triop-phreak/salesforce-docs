---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e17bead8ed61a33e239799935365b893681b72bc80f7a49a8702d039d38f274a
title: ReferencedRefundResponse Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-commercepayments/referencedrefundresponse/apex-class-commercepayments-referencedrefundresponse.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-commercepayments-referencedrefundresponse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0b07be8dfd87634906891205d987ac442857e86ec0b59e08b6777cb78cded8ed
products:
  - Salesforce Platform
---

# ReferencedRefundResponse Class

The payment gateway adapter sends this response for the `ReferencedRefund` request type.

## Namespace

[CommercePayments](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-commercepayments.md)

## Usage

The constructor of this class takes no arguments. For example:

`CommercePayments.ReferencedRefundResponse refr = new CommercePayments.ReferencedRefundResponse();`

-   **[ReferencedRefundResponse Methods](#referencedrefundresponse-methods)**  


## ReferencedRefundResponse Methods

The following are methods for `ReferencedRefundResponse`.

-   **[setAmount(amount)](#setamountamount)**  


    Sets the transaction amount. The value must be a postive number.

-   **[setAsync(async)](#setasyncasync)**  


    Sets whether the payment capture or authorization is asynchronous (`True`) or synchronous (`False`). If `True`, then the payment refund record created has a status of `Pending`.

-   **[setGatewayAvsCode(gatewayAvsCode)](#setgatewayavscodegatewayavscode)**  


    Sets the payment gateway’s address verification system (AVS) code.

-   **[setGatewayDate(gatewayDate)](#setgatewaydategatewaydate)**  


    Sets the payment gateway’s date.

-   **[setGatewayMessage(gatewayMessage)](#setgatewaymessagegatewaymessage)**  


    Sets information or messages that the gateway returned.

-   **[setGatewayReferenceDetails(gatewayReferenceDetails)](#setgatewayreferencedetailsgatewayreferencedetails)**  


    Sets the payment gateway’s reference details.

-   **[setGatewayReferenceNumber(gatewayReferenceNumber)](#setgatewayreferencenumbergatewayreferencenumber)**  


    Sets the payment gateway’s reference number.

-   **[setGatewayResultCode(gatewayResultCode)](#setgatewayresultcodegatewayresultcode)**  


    Sets the payment gateway’s result code.

-   **[setGatewayResultCodeDescription(gatewayResultCodeDescription)](#setgatewayresultcodedescriptiongatewayresultcodedescription)**  


    Sets the payment gateway’s result code description.

-   **[setSalesforceResultCodeInfo(salesforceResultCodeInfo)](#setsalesforceresultcodeinfosalesforceresultcodeinfo)**  


    Set the Salesforce result code info.


### setAmount(amount)

Sets the transaction amount. The value must be a postive number.

#### Signature

`global void setAmount(Double amount)`



#### Parameters

-   **_amount_**: Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/double/apex-methods-system-double.md#double-class) The amount to be debited or captured.

#### Return Value

Type: void

### `setAsync(async)`

Sets whether the payment capture or authorization is asynchronous (`True`) or synchronous (`False`). If `True`, then the payment refund record created has a status of `Pending`.

#### Signature

`public void setAsync(Boolean async)`



#### Parameters

-   **_async_**: Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

#### Return Value

Type: void

### setGatewayAvsCode(gatewayAvsCode)

Sets the payment gateway’s address verification system (AVS) code.

#### Signature

`global void setGatewayAvsCode(String gatewayAvsCode)`



#### Parameters

-   **_gatewayAvsCode_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) Code sent by gateways that use an address verification system.

#### Return Value

Type: void

### setGatewayDate(gatewayDate)

Sets the payment gateway’s date.

#### Signature

`global void setGatewayDate(Datetime gatewayDate)`



#### Parameters

-   **_gatewayDate_**: Type: [Datetime](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/datetime/apex-methods-system-datetime.md#datetime-class) Date and time of the gateway communication.

#### Return Value

Type: void

### setGatewayMessage(gatewayMessage)

Sets information or messages that the gateway returned.

#### Signature

`global void setGatewayMessage(String gatewayMessage)`



#### Parameters

-   **_gatewayMessage_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) Information or error messages returned by the gateway.

#### Return Value

Type: void

### setGatewayReferenceDetails(gatewayReferenceDetails)

Sets the payment gateway’s reference details.

#### Signature

`global void setGatewayReferenceDetails(String gatewayReferenceDetails)`



#### Parameters

-   **_gatewayReferenceDetails_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) Information about the gateway communication.

#### Return Value

Type: void

### setGatewayReferenceNumber(gatewayReferenceNumber)

Sets the payment gateway’s reference number.

#### Signature

`global void setGatewayReferenceNumber(String gatewayReferenceNumber)`



#### Parameters

-   **_gatewayReferenceNumber_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) Unique transaction ID created by the payment gateway.

#### Return Value

Type: void

### setGatewayResultCode(gatewayResultCode)

Sets the payment gateway’s result code.

#### Signature

`global void setGatewayResultCode(String gatewayResultCode)`



#### Parameters

-   **_gatewayResultCode_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) The gateway result code. Must be mapped to a Salesforce result code.

#### Return Value

Type: void

### setGatewayResultCodeDescription(gatewayResultCodeDescription)

Sets the payment gateway’s result code description.

#### Signature

`global void setGatewayResultCodeDescription(String gatewayResultCodeDescription)`



#### Parameters

-   **_gatewayResultCodeDescription_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) Description of the `GatewayResultCode`. Provides more information about the result code returned by the gateway.

#### Return Value

Type: void

### setSalesforceResultCodeInfo(salesforceResultCodeInfo)

Set the Salesforce result code info.

#### Signature

`global void setSalesforceResultCodeInfo(commercepayments.SalesforceResultCodeInfo salesforceResultCodeInfo)`



#### Parameters

-   **_salesforceResultCodeInfo_**: Type: [commercepayments.SalesforceResultCodeInfo](https://developer.salesforce.com/docs/platform/apex-ref/references/salesforceresultcodeinfo/apex-class-commercepayments-salesforceresultcodeinfo.md#salesforceresultcodeinfo) Describes the Salesforce result code value.

#### Return Value

Type: void

