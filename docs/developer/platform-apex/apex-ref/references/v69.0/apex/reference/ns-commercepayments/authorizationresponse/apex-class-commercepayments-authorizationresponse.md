---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5aafe2997e7a6f81a9e23dd22e1ca0b3c0b4dcdb2870fecb04c94d1256c76515
title: AuthorizationResponse Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-commercepayments/authorizationresponse/apex-class-commercepayments-authorizationresponse.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-commercepayments-authorizationresponse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 07bc2817a533a5387c7d30d4ac21b840e88f2f0df75b9c35012b74d3eb2b47b5
products:
  - Salesforce Platform
---

# AuthorizationResponse Class

Response sent by the payment gateway adapter for an authorization service.

## Namespace

[CommercePayments](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-commercepayments.md)

## Usage

The constructor of this class takes no arguments. For example:

`CommercePayments.AuthorizationResponse authr = new CommercePayments.AuthorizationResponse();`

Contains information about the payment gateway’s response following an authorization transaction. The gateway adapter uses the payment gateway’s response to populate the `AuthorizationResponse` fields. The payments platform uses the information from this class to construct the authorization gateway response shown to the user.

## Example


```apex
private commercepayments.GatewayResponse createAuthResponse(HttpResponse response, Double amount) {
        Map<String, Object> mapOfResponseValues = (Map
                            <String, Object>) JSON.deserializeUntyped(response.getBody());

        commercepayments.AuthorizationResponse authResponse = new commercepayments.AuthorizationResponse();

        String resultCode = (String)mapOfResponseValues.get('resultCode');

        if(resultCode != null){
            system.debug('Response - success');
            if(resultCode.equals('Authorised')){
                system.debug('status - authorised');
                authResponse.setGatewayAuthCode((String)mapOfResponseValues.get('authCode'));
                authResponse.setSalesforceResultCodeInfo(new commercepayments.SalesforceResultCodeInfo(commercepayments.SalesforceResultCode.Success));
            } else {
                //Sample returns 200 with refused status in some cases
                system.debug('status - refused');
                authResponse.setGatewayResultCodeDescription((String)mapOfResponseValues.get('refusalReason'));
                authResponse.setSalesforceResultCodeInfo(new commercepayments.SalesforceResultCodeInfo(commercepayments.SalesforceResultCode.Decline));
            }
            authResponse.setGatewayReferenceNumber((String)mapOfResponseValues.get('pspReference'));
            authResponse.setAmount(amount);
            authResponse.setGatewayDate(system.now());
            return authResponse;
        } else {
            system.debug('Response - failed');
            system.debug('Validation error');
            String statusCode = (String)mapOfResponseValues.get('errorType');
            String message = (String)mapOfResponseValues.get('message');
            commercepayments.GatewayErrorResponse error = new commercepayments.GatewayErrorResponse(statusCode, message);
            return error;
        }
    }
```

-   **[AuthorizationResponse Methods](#authorizationresponse-methods)**  


## AuthorizationResponse Methods

The following are methods for `AuthorizationResponse`.

-   **[setAmount(amount)](#setamountamount)**  


    Sets the amount of the authorization. Must be a non-zero value.

-   **[setAsync(async)](#setasyncasync)**  


    Indicates whether the gateway response is received asynchronously (`true`) or not (`false`). When set to `true`, the authorize payment method remains in a pending state until the async notification is received.

-   **[setAuthorizationExpirationDate(authExpDate)](#setauthorizationexpirationdateauthexpdate)**  


    Sets the expiration date of the authorization request.

-   **[setGatewayAuthCode(gatewayAuthCode)](#setgatewayauthcodegatewayauthcode)**  


    Sets the authorization code that the gateway returned. Maximum length of 64 characters.

-   **[setGatewayAvsCode(gatewayAvsCode)](#setgatewayavscodegatewayavscode)**  


    Sets the AVS (address verification system) result code information that the gateway returned. Maximum length of 64 characters.

-   **[setGatewayDate(gatewayDate)](#setgatewaydategatewaydate)**  


    Sets the date that the authorization occurred. Some gateways don’t send this value.

-   **[setGatewayMessage(gatewayMessage)](#setgatewaymessagegatewaymessage)**  


    Sets error messages that the gateway returned for the authorization request. Maximum length of 255 characters.

-   **[setGatewayReferenceDetails(gatewayReferenceDetails)](#setgatewayreferencedetailsgatewayreferencedetails)**  


    Stores data that you can use for subsequent authorizations. You can use any data that isn’t normalized in financial entities. This field has a maximum length of 1000 characters and can store data as JSON or XML.

-   **[setGatewayReferenceNumber(gatewayReferenceNumber)](#setgatewayreferencenumbergatewayreferencenumber)**  


    Sets the unique gateway reference number for the transaction that the gateway returned. Maximum length of 255 characters.

-   **[setGatewayResultCode(gatewayResultCode)](#setgatewayresultcodegatewayresultcode)**  


    Sets a gateway-specific result code. The code can be mapped to a Salesforce-specific result code. Maximum length of 64 characters.

-   **[setGatewayResultCodeDescription(gatewayResultCodeDescription)](#setgatewayresultcodedescriptiongatewayresultcodedescription)**  


    Sets a description of the gateway-specific result code that a payment gateway returned. Maximum length of 1000 characters.

-   **[setPaymentMethodTokenizationResponse(paymentMethodTokenizationResponse)](#setpaymentmethodtokenizationresponsepaymentmethodtokenizationresponse)**  


    Sets information from the gateway about the tokenized payment method.

-   **[setSalesforceResultCodeInfo(salesforceResultCodeInfo)](#setsalesforceresultcodeinfosalesforceresultcodeinfo)**  


    Sets the Salesforce-specific result code information. Payment gateways have many response codes for payment calls. Salesforce uses the result code information to map payment gateway codes to a predefined set of standard Salesforce result codes.


### setAmount(amount)

Sets the amount of the authorization. Must be a non-zero value.

#### Signature

`global void setAmount(Double amount)`



#### Parameters

-   **_amount_**:

    Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/double/apex-methods-system-double.md#double-class)


#### Return Value

Type: void

### `setAsync(async)`

Indicates whether the gateway response is received asynchronously (`true`) or not (`false`). When set to `true`, the authorize payment method remains in a pending state until the async notification is received.

#### Signature

`public void setAsync(Boolean async)`



#### Parameters

-   **_async_**:

    Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)


#### Return Value

Type: void

### setAuthorizationExpirationDate(authExpDate)

Sets the expiration date of the authorization request.

#### Signature

`global void setAuthorizationExpirationDate(Datetime authExpDate)`



#### Parameters

-   **_authExpDate_**:

    Type: [Datetime](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/datetime/apex-methods-system-datetime.md#datetime-class)


#### Return Value

Type: void

### setGatewayAuthCode(gatewayAuthCode)

Sets the authorization code that the gateway returned. Maximum length of 64 characters.

#### Signature

`global void setGatewayAuthCode(String gatewayAuthCode)`



#### Parameters

-   **_gatewayAuthCode_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The authorization code returned by the gateway.


#### Return Value

Type: void

### setGatewayAvsCode(gatewayAvsCode)

Sets the AVS (address verification system) result code information that the gateway returned. Maximum length of 64 characters.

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

Sets the date that the authorization occurred. Some gateways don’t send this value.

#### Signature

`global void setGatewayDate(Datetime gatewayDate)`



#### Parameters

-   **_gatewayDate_**:

    Type: [Datetime](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/datetime/apex-methods-system-datetime.md#datetime-class)


#### Return Value

Type: void

### setGatewayMessage(gatewayMessage)

Sets error messages that the gateway returned for the authorization request. Maximum length of 255 characters.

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

Sets the unique gateway reference number for the transaction that the gateway returned. Maximum length of 255 characters.

#### Signature

`global void setGatewayReferenceNumber(String gatewayReferenceNumber)`



#### Parameters

-   **_gatewayReferenceNumber_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Unique authorization ID created by the payment gateway.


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

### setPaymentMethodTokenizationResponse(paymentMethodTokenizationResponse)

Sets information from the gateway about the tokenized payment method.

#### Signature

`global void setPaymentMethodTokenizationResponse(commercepayments.PaymentMethodTokenizationResponse paymentMethodTokenizationResponse)`



#### Parameters

-   **_paymentMethodTokenizationResponse_**: [PaymentMethodTokenizationResponse](https://developer.salesforce.com/docs/platform/apex-ref/references/paymentmethodtokenizationresponse/apex-class-commercepayments-paymentmethodtokenizationresponse.md#paymentmethodtokenizationresponse-class) Gateway response sent by payment gateway adapters for the payment method tokenization request.

#### Return Value

Type: void

### setSalesforceResultCodeInfo(salesforceResultCodeInfo)

Sets the Salesforce-specific result code information. Payment gateways have many response codes for payment calls. Salesforce uses the result code information to map payment gateway codes to a predefined set of standard Salesforce result codes.

#### Signature

`global void setSalesforceResultCodeInfo(commercepayments.SalesforceResultCodeInfo salesforceResultCodeInfo)`



#### Parameters

-   **_salesforceResultCodeInfo_**:

    Type: [SalesforceResultCodeInfo](https://developer.salesforce.com/docs/platform/apex-ref/references/salesforceresultcodeinfo/apex-class-commercepayments-salesforceresultcodeinfo.md#salesforceresultcodeinfo)

    Description of the Salesforce result code value.


#### Return Value

Type: void

