---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f3ac3752d4679f310f0e48b879e8469f519a7cec365cfe7db02990f5e8bceaa0
title: AbstractResponse Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-commercepayments/abstractresponse/apex-class-commercepayments-abstractresponse.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-commercepayments-abstractresponse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5b420ee6ee1179290a8c46731fe26cf8edeaa93dcbd71ab3b2ce226db60573a7
products:
  - Salesforce Platform
---

# AbstractResponse Class

Contains the normalized response fields from payment gateways that are common to all the other gateway responses.

## Namespace

[CommercePayments](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-commercepayments.md)

## Usage

You must specify the `CommercePayments` namespace when creating an instance of this class. The constructor of this class takes no arguments. For example:

`CommercePayments.AbstractResponse abr = new CommercePayments.AbstractResponse();`

This class can’t be instantiated on its own. This class implements the GatewayResponse class. Other GatewayResponse classes extend this class to inherit common properties.

-   **[AbstractResponse Methods](#abstractresponse-methods)**  


## AbstractResponse Methods

The following are methods for `AbstractResponse`.

-   **[setGatewayAvsCode(gatewayAvsCode)](#setgatewayavscodegatewayavscode)**  


    Sets the AVS (address verification system) result code information that the gateway returned. Maximum length of 64 characters.

-   **[setGatewayDate(gatewayDate)](#setgatewaydategatewaydate)**  


    Sets the date that the transaction occurred. Some gateways don’t send this value.

-   **[setGatewayMessage(gatewayMessage)](#setgatewaymessagegatewaymessage)**  


    Sets error messages that the gateway returned for the payment request. Maximum length of 255 characters.

-   **[setGatewayResultCode(gatewayResultCode)](#setgatewayresultcodegatewayresultcode)**  


    Sets a gateway-specific result code. The code may be mapped to a Salesforce-specific result code. Maximum length of 64 characters.

-   **[setGatewayResultCodeDescription(gatewayResultCodeDescription)](#setgatewayresultcodedescriptiongatewayresultcodedescription)**  


    Sets a description of the gateway-specific result code that a payment gateway returned. Maximum length of 1000 characters.

-   **[setSalesforceResultCodeInfo(salesforceResultCodeInfo)](#setsalesforceresultcodeinfosalesforceresultcodeinfo)**  


    Sets the Salesforce-specific result code information. Payment gateways have many response codes for payment calls. Salesforce uses the result code information to map payment gateway codes to a predefined set of standard Salesforce result codes.

-   **[setRetryCategory(retryCategory)](#setretrycategoryretrycategory)**  


    Sets the retry category returned by the payment gateway for the failed payment in a batch flow.

-   **[setRetryDecision(retryDecision)](#setretrydecisionretrydecision)**  


    Sets the retry decision.


### setGatewayAvsCode(gatewayAvsCode)

Sets the AVS (address verification system) result code information that the gateway returned. Maximum length of 64 characters.

#### Signature

`global void setGatewayAvsCode(String gatewayAvsCode)`



#### Parameters

-   **_gatewayAvsCode_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Code sent by gateways that use

    an address verification system.


#### Return Value

Type: void

### setGatewayDate(gatewayDate)

Sets the date that the transaction occurred. Some gateways don’t send this value.

#### Signature

`global void setGatewayDate(Datetime gatewayDate)`



#### Parameters

-   **_gatewayDate_**:

    Type: [Datetime](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/datetime/apex-methods-system-datetime.md#datetime-class)

    Date and time of the gateway communication.


#### Return Value

Type: void

### setGatewayMessage(gatewayMessage)

Sets error messages that the gateway returned for the payment request. Maximum length of 255 characters.

#### Signature

`global void setGatewayMessage(String gatewayMessage)`



#### Parameters

-   **_gatewayMessage_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Information on error messages sent from

    the gateway.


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

### setSalesforceResultCodeInfo(salesforceResultCodeInfo)

Sets the Salesforce-specific result code information. Payment gateways have many response codes for payment calls. Salesforce uses the result code information to map payment gateway codes to a predefined set of standard Salesforce result codes.

#### Signature

`global void setSalesforceResultCodeInfo(commercepayments.SalesforceResultCodeInfo salesforceResultCodeInfo)`



#### Parameters

-   **_salesforceResultCodeInfo_**: Type: [commercepayments.SalesforceResultCodeInfo](https://developer.salesforce.com/docs/platform/apex-ref/references/salesforceresultcodeinfo/apex-class-commercepayments-salesforceresultcodeinfo.md#salesforceresultcodeinfo) Description of the Salesforce result code value.

#### Return Value

Type: void

### `setRetryCategory(retryCategory)`

Sets the retry category returned by the payment gateway for the failed payment in a batch flow.

#### Signature

`public void setRetryCategory(commercepayments.RetryCategory retryCategory)`



#### Parameters

-   **_retryCategory_**: Type: commercepayments.[RetryCategory](https://developer.salesforce.com/docs/platform/apex-ref/references/retrycategory/apex-enum-commercepayments-retrycategory.md) Specifies the payment failure category used to determine retry eligibility. Indicates the classification of the payment failure and whether the transaction is eligible for retry.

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

