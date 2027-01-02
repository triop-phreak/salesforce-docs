---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c206e845ac7face96eb66355b30db856e3310da4a04dd6c9e0eae7cc7c82dd45
title: PaymentMethodTokenizationResponse Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-commercepayments/paymentmethodtokenizationresponse/apex-class-commercepayments-paymentmethodtokenizationresponse.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-commercepayments-paymentmethodtokenizationresponse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8b83832f3049b7520804600461ae13f3c7ab831b4c8f75882dde108fd3507225
products:
  - Salesforce Platform
---

# PaymentMethodTokenizationResponse Class

Gateway response sent by payment gateway adapters for the payment method tokenization request. The response includes the payment method’s token ID value.

## Namespace

[CommercePayments](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-commercepayments.md)

## Usage

The constructor of this class takes no arguments. For example:

`CommercePayments.PaymentMethodTokenizationResponse pmtr = new CommercePayments.PaymentMethodTokenizationResponse();`

After the payment gateway processes a tokenization request, the fields of `PaymentMethodTokenizationResponse` receive and store information from the gateway's response. The gateway's response shows whether the tokenization request was successful, the token value, and any additional messages or information about the tokenization process. You can then pass an instance of `PaymentMethodTokenizationResponse` to an authorization response or a sale response. This class is mapped to a response class in the Java layer.

## Example

This constructor builds a new instance of the `PaymentMethodTokenizationResponse` class.


```apex
commercepayments.PaymentMethodTokenizationResponse tokenizeResponse = new commercepayments.PaymentMethodTokenizationResponse();
```

`PaymentMethodTokenizationResponse` contains only setter methods. Each setter accepts a value from the payment gateway and use it to set an attribute of `PaymentMethodTokenizationResponse`.

The most important method in `PaymentMethodTokenizationResponse` is `setGatewayTokenEncrypted`, which uses [Salesforce encryption](https://help.salesforce.com/s/articleView?id=platform.fields_about_encrypted_fields.htm&type=5) to set an encrypted token value for a payment method. The `setGatewayTokenEncrypted` method is available in Salesforce API v52.0 and later. We recommend using it to ensure your tokenized payment method values are encrypted and secure. While the `setGatewayToken` method (available in earlier API versions) also returns a payment method token, the tokenized value isn't encrypted.

If the instantiated class already has a gateway token, `setGatewayTokenEncrypted` throws an error.


```apex
     /** @description Method to set Gateway token to persist in Encrypted Text */
     global void setGatewayTokenEncrypted(String gatewayTokenEncrypted) {
         if (gatewayTokenSet)  {
             throwTokenError();
         }
         this.delegate.setGatewayTokenEncrypted(gatewayTokenEncrypted);
         gatewayTokenEncryptedSet = true;
     }
```

A typical instantiation of `PaymentMethodTokenizationResponse` sets the encrypted gateway token alongside the other tokenization response values sent by the gateway.


```apex
     public commercepayments.GatewayResponse createTokenizeResponse(commercepayments.PaymentMethodTokenizationRequest tokenizeRequest) {
         commercepayments.PaymentMethodTokenizationResponse tokenizeResponse = new commercepayments.PaymentMethodTokenizationResponse();
         tokenizeResponse.setGatewayTokenEncrypted(gatewayTokenEncrypted);
         tokenizeResponse.setGatewayTokenDetails(gatewayTokenDetails);
         tokenizeResponse.setGatewayAvsCode(gatewayAvsCode);
         tokenizeResponse.setGatewayMessage(gatewayMessage);
         tokenizeResponse.setGatewayResultCode(gatewayResultCode);
         tokenizeResponse.setGatewayResultCodeDescription(gatewayResultCodeDescription);
         tokenizeResponse.setSalesforceResultCodeInfo(SUCCESS_SALESFORCE_RESULT_CODE_INFO);
         tokenizeResponse.setGatewayDate(system.now());
         return tokenizeResponse;
     }
```

After you've built a PaymentMethodTokenizationResponse object and set the encrypted gateway token, pass the object to the `setPaymentMethodTokenizationResponse` method of an authorization response or a sale response.

-   **Authorization Response**:

    
    ```apex
         public commercepayments.GatewayResponse createAuthResponse(commercepayments.AuthorizationRequest authRequest) {
             commercepayments.AuthorizationResponse authResponse = new commercepayments.AuthorizationResponse();
             commercepayments.PaymentMethodTokenizationResponse paymentMethodTokenizationResponse = new commercepayments.PaymentMethodTokenizationResponse();
             if(authRequest.amount!=null )
             {
                 authResponse.setAmount(authRequest.amount);
             }
             else
             {
                 throw new SalesforceValidationException('Required Field Missing : Amount');
             }
     
             authResponse.setGatewayResultCode('00');
             authResponse.setGatewayResultCodeDescription('Transaction Normal');
             authResponse.setGatewayAuthCode('SF'+getRandomNumber(6));
             authResponse.setGatewayReferenceNumber(getRandomNumber(10));
             authResponse.setSalesforceResultCodeInfo(SUCCESS_SALESFORCE_RESULT_CODE_INFO);
             authResponse.setGatewayDate(system.now());
             paymentMethodTokenizationResponse.setGatewayTokenEncrypted(gatewayTokenEncrypted);
             authResponse.setPaymentMethodTokenizationResponse(paymentMethodTokenizationResponse);
             return authResponse;
         }
    ```

-   **Sale Response**:

    
    ```apex
         public commercepayments.GatewayResponse createSaleResponse(commercepayments.SaleRequest saleRequest) {
             commercepayments.SaleResponse saleResponse = new commercepayments.SaleResponse();
             commercepayments.PaymentMethodTokenizationResponse paymentMethodTokenizationResponse = new commercepayments.PaymentMethodTokenizationResponse();
             if(saleRequest.amount!=null )
             {
                 saleResponse.setAmount(saleRequest.amount);
             }
             else
             {
                  throw new SalesforceValidationException('Required Field Missing : Amount');
             }
     
             system.debug('Response - success');
             saleResponse.setGatewayDate(system.now());
             saleResponse.setGatewayResultCode('00');
             saleResponse.setGatewayResultCodeDescription('Transaction Normal');
             saleResponse.setGatewayReferenceNumber('SF'+getRandomNumber(6));
             saleResponse.setSalesforceResultCodeInfo(SUCCESS_SALESFORCE_RESULT_CODE_INFO);
             paymentMethodTokenizationResponse.setGatewayTokenEncrypted(gatewayTokenEncrypted);
             saleResponse.setPaymentMethodTokenizationResponse(paymentMethodTokenizationResponse);
             return saleResponse;
         }
    ```


-   **[PaymentMethodTokenizationResponse Methods](#paymentmethodtokenizationresponse-methods)**  


## PaymentMethodTokenizationResponse Methods

The following are methods for `PaymentMethodTokenizationResponse`.

-   **[setAmount(amount)](#setamountamount)**  


    Sets the amount for payment tokenization. Can be positive, negative, or zero.

-   **[setAsync(async)](#setasyncasync)**  


    Indicates whether the gateway response is received asynchronously (`true`) or not (`false`). When set to `true`, the saved payment method remains in a pending state until the async notification is received.

-   **[setBankName(bankName)](#setbanknamebankname)**  


    Sets the bank name for payment tokenization.

-   **[setChecksum(checksum)](#setchecksumchecksum)**  


    Sets the unique hash of the payment method that the gateway returned.

-   **[setCustomerReference(customerReference)](#setcustomerreferencecustomerreference)**  


    Sets the customer reference number that the gateway returned.

-   **[setGatewayAvsCode(gatewayAvsCode)](#setgatewayavscodegatewayavscode)**  


    Sets the AVS (address verification system) result code information that the gateway returned. Maximum length of 64 characters.

-   **[setGatewayDate(gatewayDate)](#setgatewaydategatewaydate)**  


    Sets the date that the tokenization occurred. Some gateways don’t send this value.

-   **[setGatewayMessage(gatewayMessage)](#setgatewaymessagegatewaymessage)**  


    Sets error messages that the gateway returned for the tokenization request. Maximum length of 255 characters.

-   **[setGatewayReferenceDetails(gatewayReferenceDetails)](#setgatewayreferencedetailsgatewayreferencedetails)**  


    Sets any additional reference details that the gateway returned.

-   **[setGatewayReferenceNumber(gatewayReferenceNumber)](#setgatewayreferencenumbergatewayreferencenumber)**  


    Sets the reference number that the gateway returned.

-   **[setGatewayResultCode(gatewayResultCode)](#setgatewayresultcodegatewayresultcode)**  


    Sets a gateway-specific result code. The code may be mapped to a Salesforce-specific result code. Maximum length of 64 characters.

-   **[setGatewayResultCodeDescription(gatewayResultCodeDescription)](#setgatewayresultcodedescriptiongatewayresultcodedescription)**  


    Sets a description of the gateway-specific result code that a payment gateway returned. Maximum length of 1000 characters.

-   **[setGatewayToken(gatewayToken)](#setgatewaytokengatewaytoken)**  


    Sets the gateway token value that the gateway returned.

-   **[setGatewayTokenDetails(gatewayTokenDetails)](#setgatewaytokendetailsgatewaytokendetails)**  


    Sets any additional information that the gateway returned about the payment token.

-   **[setGatewayTokenEncrypted(gatewayTokenEncrypted)](#setgatewaytokenencryptedgatewaytokenencrypted)**  


    Sets the value of the `gatewayTokenEncrypted` field on a CardPaymentMethod or DigitalWallet object.

-   **[setSalesforceResultCodeInfo(salesforceResultCodeInfo)](#setsalesforceresultcodeinfosalesforceresultcodeinfo)**  


    Sets the Salesforce-specific result code information. Payment gateways have many response codes for payment calls. Salesforce uses the result code information to map payment gateway codes to a predefined set of standard Salesforce result codes.


### `setAmount(amount)`

Sets the amount for payment tokenization. Can be positive, negative, or zero.

#### Signature

`public void setAmount(Double amount)`



#### Parameters

-   **_amount_**: Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/double/apex-methods-system-double.md#double-class)

#### Return Value

Type: void

### `setAsync(async)`

Indicates whether the gateway response is received asynchronously (`true`) or not (`false`). When set to `true`, the saved payment method remains in a pending state until the async notification is received.

#### Signature

`public void setAsync(Boolean async)`



#### Parameters

-   **_async_**: Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

#### Return Value

Type: void

### `setBankName(bankName)`

Sets the bank name for payment tokenization.

#### Signature

`public void setBankName(String bankName)`



#### Parameters

-   **_bankName_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

#### Return Value

Type: void

### `setChecksum(checksum)`

Sets the unique hash of the payment method that the gateway returned.

#### Signature

`public void setChecksum(String checksum)`



#### Parameters

-   **_checksum_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

#### Return Value

Type: void

### `setCustomerReference(customerReference)`

Sets the customer reference number that the gateway returned.

#### Signature

`public void setCustomerReference(String customerReference)`



#### Parameters

-   **_customerReference_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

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

Sets the date that the tokenization occurred. Some gateways don’t send this value.

#### Signature

`global void setGatewayDate(Datetime gatewayDate)`



#### Parameters

-   **_gatewayDate_**: Type: [Datetime](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/datetime/apex-methods-system-datetime.md#datetime-class)

#### Return Value

Type: void

### setGatewayMessage(gatewayMessage)

Sets error messages that the gateway returned for the tokenization request. Maximum length of 255 characters.

#### Signature

`global void setGatewayMessage(String gatewayMessage)`



#### Parameters

-   **_gatewayMessage_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

#### Return Value

Type: void

### `setGatewayReferenceDetails(gatewayReferenceDetails)`

Sets any additional reference details that the gateway returned.

#### Signature

`public void setGatewayReferenceDetails(String gatewayReferenceDetails)`



#### Parameters

-   **_gatewayReferenceDetails_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

#### Return Value

Type: void

### `setGatewayReferenceNumber(gatewayReferenceNumber)`

Sets the reference number that the gateway returned.

#### Signature

`public void setGatewayReferenceNumber(String gatewayReferenceNumber)`



#### Parameters

-   **_gatewayReferenceNumber_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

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

-   **_gatewayResultCodeDescription_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) Provides additional information about the result code and why the gateway returned the specific code. Descriptions will vary between different gateways.

#### Return Value

Type: void

### setGatewayToken(gatewayToken)

Sets the gateway token value that the gateway returned.

#### Signature

`global void setGatewayToken(String gatewayToken)`



#### Parameters

-   **_gatewayToken_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) The gateway token that the payment gateway sends following a tokenization request. For the CardPaymentMethod and DigitalWallet objects, use the _gatewyTokenEncrypted_ parameter, which encrypts the token value.

#### Return Value

Type: void

### setGatewayTokenDetails(gatewayTokenDetails)

Sets any additional information that the gateway returned about the payment token.

#### Signature

`global void setGatewayTokenDetails(String gatewayTokenDetails)`



#### Parameters

-   **_gatewayTokenDetails_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

#### Return Value

Type: void

### `setGatewayTokenEncrypted(gatewayTokenEncrypted)`

Sets the value of the `gatewayTokenEncrypted` field on a CardPaymentMethod or DigitalWallet object.

#### Signature

`global void setGatewayTokenEncrypted(String gatewayTokenEncrypted)`



#### Parameters

-   **_gatewayTokenEncrypted_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) The gateway token that the payment gateway sends following a tokenization request. Salesforce Payments uses [Salesforce encryption](https://help.salesforce.com/s/articleView?id=platform.fields_about_encrypted_fields.htm&type=5) to encrypt the token value.

#### Return Value

Type: void

### setSalesforceResultCodeInfo(salesforceResultCodeInfo)

Sets the Salesforce-specific result code information. Payment gateways have many response codes for payment calls. Salesforce uses the result code information to map payment gateway codes to a predefined set of standard Salesforce result codes.

#### Signature

`global void setSalesforceResultCodeInfo(commercepayments.SalesforceResultCodeInfo salesforceResultCodeInfo)`



#### Parameters

-   **_salesforceResultCodeInfo_**: Type: [SalesforceResultCodeInfo](https://developer.salesforce.com/docs/platform/apex-ref/references/salesforceresultcodeinfo/apex-class-commercepayments-salesforceresultcodeinfo.md#salesforceresultcodeinfo) Description of the Salesforce result code value.

#### Return Value

Type: void

