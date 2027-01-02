---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d21325e72323ec8e677a4c84989f731f6b756c98e9e3fe6fa31f196611b2b8cf
title: AuthorizationReversalResponse Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-commercepayments/authorizationreversalresponse/apex-class-commercepayments-authorizationreversalresponse.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-commercepayments-authorizationreversalresponse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fcc4e793da09e2a826f0b75e914c14c87717efe7b2ba49a6b903aab0ca409c6e
products:
  - Salesforce Platform
---

# AuthorizationReversalResponse Class

Response sent by the payment gateway following a payment authorization reversal service.

## Namespace

[CommercePayments](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-commercepayments.md)

## Usage

The constructor of this class takes no arguments. For example:

`CommercePayments.AuthorizationReversalResponse authRevRes = new CommercePayments.AuthorizationResponse();`

Contains information about the payment gateway’s response following an authorization reversal transaction. The gateway adapter uses the payment gateway’s response to populate the `AuthorizationReversalResponse` fields. The payments platform uses the information from this class to construct the authorization gateway response shown to the user.

## Example

This class builds an authorization reversal response that contains the amount of the original reversal request, gateway information, and the Salesforce result code.


```apex
global commercepayments.GatewayResponse createAuthReversalResponse(commercepayments.AuthorizationReversalRequest authReversalRequest) {
        commercepayments.AuthorizationReversalResponse authReversalResponse = new commercepayments.AuthorizationReversalResponse();
        if(authReversalRequest.amount!=null )
        {
            authReversalResponse.setAmount(authReversalRequest.amount);
        }
        else
        {
             throw new SalesforceValidationException('Required Field Missing : Amount');             
        }
   
        system.debug('Response - success');
        authReversalResponse.setGatewayDate(system.now());
        authReversalResponse.setGatewayResultCode('00');
        authReversalResponse.setGatewayResultCodeDescription('Transaction Normal');
        authReversalResponse.setGatewayReferenceNumber('SF'+getRandomNumber(6));
        authReversalResponse.setSalesforceResultCodeInfo(SUCCESS_SALESFORCE_RESULT_CODE_INFO);
        return authReversalResponse;
    }
```

-   **[AuthorizationReversalResponse Methods](#authorizationreversalresponse-methods)**  


## AuthorizationReversalResponse Methods

The following are methods for `AuthorizationReversalResponse`.

-   **[setAmount(amount)](#setamountamount)**  


    Contains the amount of the authorization reversal. Must be a non-zero value.

-   **[setGatewayAvsCode(gatewayAvsCode)](#setgatewayavscodegatewayavscode)**  


    Sets the AVS (Address Verification System) result code that the gateway returned. Maximum length of 64 characters.

-   **[setGatewayDate(gatewayDate)](#setgatewaydategatewaydate)**  


    Sets the date that the authorization reversal request occurred in the payment gateway. Some gateways don't send this value.

-   **[setGatewayMessage(gatewayMessage)](#setgatewaymessagegatewaymessage)**  


    Sets error messages that the gateway returned for the authorization reversal request. Maximum length of 255 characters.

-   **[setGatewayReferenceDetails(gatewayReferenceDetails)](#setgatewayreferencedetailsgatewayreferencedetails)**  


    Stores data that you can use for subsequent authorizations. You can use any data that isn’t normalized in financial entities. This field has a maximum length of 1000 characters and can store data as JSON or XML.

-   **[setGatewayReferenceNumber(gatewayReferenceNumber)](#setgatewayreferencenumbergatewayreferencenumber)**  


    Sets a unique gateway reference number for the transaction that the gateway returned. Maximum length of 255 characters.

-   **[setGatewayResultCode(gatewayResultCode)](#setgatewayresultcodegatewayresultcode)**  


    Sets a gateway-specific result code. The code can be mapped to a Salesforce-specific result code. Maximum length of 64 characters.

-   **[setGatewayResultCodeDescription(gatewayResultCodeDescription)](#setgatewayresultcodedescriptiongatewayresultcodedescription)**  


    Sets a description of the gateway-specific result code that a payment gateway returned. Maximum length of 1000 characters.

-   **[setSalesforceResultCodeInfo(salesforceResultCodeInfo)](#setsalesforceresultcodeinfosalesforceresultcodeinfo)**  


    Sets the Salesforce-specific result code information. Payment gateways have many response codes for payment calls. Salesforce uses the result code information to map payment gateway codes to a predefined set of standard Salesforce result codes.


### setAmount(amount)

Contains the amount of the authorization reversal. Must be a non-zero value.

#### Signature

`global void setAmount(Double amount)`



#### Parameters

-   **_amount_**:

    Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/double/apex-methods-system-double.md#double-class)


#### Return Value

Type: void

### setGatewayAvsCode(gatewayAvsCode)

Sets the AVS (Address Verification System) result code that the gateway returned. Maximum length of 64 characters.

#### Signature

`global void setGatewayAvsCode(String gatewayAvsCode)`



#### Parameters

-   **_gatewayAvsCode_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Used to verify

    the address mapped to a payment method when the payments platform requests tokenization from the payment gateway.


#### Return Value

Type: void

### setGatewayDate(gatewayDate)

Sets the date that the authorization reversal request occurred in the payment gateway. Some gateways don't send this value.

#### Signature

`global void setGatewayDate(Datetime gatewayDate)`



#### Parameters

-   **_gatewayDate_**:

    Type: [Datetime](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/datetime/apex-methods-system-datetime.md#datetime-class)


#### Return Value

Type: void

### setGatewayMessage(gatewayMessage)

Sets error messages that the gateway returned for the authorization reversal request. Maximum length of 255 characters.

#### Signature

`global void setGatewayMessage(String gatewayMessage)`



#### Parameters

-   **_gatewayMessage_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)


#### Return Value

Type: void

### setGatewayReferenceDetails(gatewayReferenceDetails)

Stores data that you can use for subsequent authorizations. You can use any data that isn’t normalized in financial entities. This field has a maximum length of 1000 characters and can store data as JSON or XML.

#### Signature

`global void setGatewayReferenceDetails(String gatewayReferenceDetails)`



#### Parameters

-   **_gatewayReferenceDetails_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)


#### Return Value

Type: void

### setGatewayReferenceNumber(gatewayReferenceNumber)

Sets a unique gateway reference number for the transaction that the gateway returned. Maximum length of 255 characters.

#### Signature

`global void setGatewayReferenceNumber(String gatewayReferenceNumber)`



#### Parameters

-   **_gatewayReferenceNumber_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Unique reference ID created by the payment gateway.


#### Return Value

Type: void

### setGatewayResultCode(gatewayResultCode)

Sets a gateway-specific result code. The code can be mapped to a Salesforce-specific result code. Maximum length of 64 characters.

#### Signature

`global void setGatewayResultCode(String gatewayResultCode)`



#### Parameters

-   **_gatewayResultCode_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Gateway-specific result code.

    Must be used to map a Salesforce-specific result code.


#### Return Value

Type: void

### setGatewayResultCodeDescription(gatewayResultCodeDescription)

Sets a description of the gateway-specific result code that a payment gateway returned. Maximum length of 1000 characters.

#### Signature

`global void setGatewayResultCodeDescription(String gatewayResultCodeDescription)`



#### Parameters

-   **_gatewayResultCodeDescription_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Description of the gateway’s result code. Use this field to learn more about why the gateway returned a certain result code.


#### Return Value

Type: void

### setSalesforceResultCodeInfo(salesforceResultCodeInfo)

Sets the Salesforce-specific result code information. Payment gateways have many response codes for payment calls. Salesforce uses the result code information to map payment gateway codes to a predefined set of standard Salesforce result codes.

#### Signature

`global void setSalesforceResultCodeInfo(commercepayments.SalesforceResultCodeInfo salesforceResultCodeInfo)`



#### Parameters

-   **_salesforceResultCodeInfo_**:

    Type: SalesforceResultCodeInfo Description of

    the Salesforce result code value.


#### Return Value

Type: void

