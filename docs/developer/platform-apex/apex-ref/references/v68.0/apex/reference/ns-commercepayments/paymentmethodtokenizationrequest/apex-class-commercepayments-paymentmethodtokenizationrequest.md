---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f4997d27feb590c7833b69c8f73e8ca23e0752479a3f8d3315e316847dd0ace2
title: PaymentMethodTokenizationRequest Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-commercepayments/paymentmethodtokenizationrequest/apex-class-commercepayments-paymentmethodtokenizationrequest.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-commercepayments-paymentmethodtokenizationrequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 69a7cea2c0e791967ec018954230701a965a885049ceecf7c7096a616aced6af
products:
  - Salesforce Platform
---

# PaymentMethodTokenizationRequest Class

Stores data about a request to tokenize a card payment method. The tokenization process occurs in the payment gateway. This process replaces sensitive customer data, such as a card number or CVV, with unique identification symbols. The symbols are used while the data is handled by Salesforce, the payment gateway, and the customer bank, allowing Salesforce to store the token without storing sensitive customer data.

## Namespace

[CommercePayments](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-commercepayments.md)

## Usage

The constructor of this class takes no arguments. For example:

`CommercePayments.PaymentMethodTokenizationRequest pmtr = new CommercePayments.PaymentMethodTokenizationRequest();`

This class holds all the required details about the tokenize request. Gateway adapters read the information in this class while constructing a tokenization JSON request, which is sent to the payment gateway.

## Example

The following code is used within your payment gateway adapter Apex class.

Use the `GatewayResponse` class's `processRequest` method to build responses based on the request type that it receives from an instance of [`PaymentGatewayContext`](https://developer.salesforce.com/docs/platform/apex-ref/references/paymentgatewaycontext/apex-class-commercepayments-paymentgatewaycontext.md#paymentgatewaycontext-class). If the request type is Tokenize, [`GatewayResponse`](https://developer.salesforce.com/docs/platform/apex-ref/references/gatewayresponse/apex-interface-commercepayments-gatewayresponse.md#gatewayresponse-interface) calls the `createTokenizeResponse` method and passes an instance of the `PaymentMethodTokenizationRequest` class. The passed `PaymentMethodTokenizationRequest` object contains the address and cardPaymentMethod information that the payment gateway needs to manage the tokenization process. For example:


```apex
global commercepayments.GatewayResponse processRequest(commercepayments.paymentGatewayContext gatewayContext) {
         commercepayments.RequestType requestType = gatewayContext.getPaymentRequestType();
         commercepayments.GatewayResponse response;
         try
         {
             if (requestType == commercepayments.RequestType.Tokenize) {
                     response = createTokenizeResponse((commercepayments.PaymentMethodTokenizationRequest)gatewayContext.getPaymentRequest());
             }
             //Add other else if statements for different request types as needed.
             return response;
         }
         catch(SalesforceValidationException e)
         {
              commercepayments.GatewayErrorResponse error = new commercepayments.GatewayErrorResponse('400', e.getMessage());
              return error;
         }
     }
 
```

Configure the `createTokenizeResponse` method to accept an instance of `PaymentMethodTokenizationRequest`. Then, build an instance of `PaymentMethodTokenizationResponse` based on the values received from the payment gateway.


```apex
     public commercepayments.GatewayResponse createTokenizeResponse(commercepayments.PaymentMethodTokenizationRequest tokenizeRequest) {
         commercepayments.PaymentMethodTokenizationResponse tokenizeResponse = new commercepayments.PaymentMethodTokenizationResponse();
         tokenizeResponse.setGatewayTokenEncrypted(encryptedValue);
         tokenizeResponse.setGatewayTokenDetails(tokenDetails);
         tokenizeResponse.setGatewayAvsCode(avsCode);
         tokenizeResponse.setGatewayMessage(gatewayMessage);
         tokenizeResponse.setGatewayResultCode(resultcode);
         tokenizeResponse.setGatewayResultCodeDescription(resultCodeDescription);
         tokenizeResponse.setSalesforceResultCodeInfo(resultCodeInfo);
         tokenizeResponse.setGatewayDate(system.now());
         return tokenizeResponse;
     }
```

The `tokenizeResponse` contains the results of the gateway's tokenization process, and if successful, the tokenized value.

-   **[PaymentMethodTokenizationRequest Constructors](#paymentmethodtokenizationrequest-constructors)**  

-   **[PaymentMethodTokenizationRequest Properties](#paymentmethodtokenizationrequest-properties)**  

-   **[PaymentMethodTokenizationRequest Methods](#paymentmethodtokenizationrequest-methods)**  


## PaymentMethodTokenizationRequest Constructors

The following are constructors for `PaymentMethodTokenizationRequest`.

-   **[PaymentMethodTokenizationRequest(paymentGatewayId)](#paymentmethodtokenizationrequestpaymentgatewayid)**  


    Payment gateway ID constructor used with `paymentMethodTokenizationRequest`. This constructor is intended for test usage and throws an exception if used outside of the Apex test context.

-   **[PaymentMethodTokenizationRequest()](#paymentmethodtokenizationrequest)**  


    The following are constructors for `PaymentMethodTokenizationRequest`.


### PaymentMethodTokenizationRequest(paymentGatewayId)

Payment gateway ID constructor used with `paymentMethodTokenizationRequest`. This constructor is intended for test usage and throws an exception if used outside of the Apex test context.

#### Signature

`global PaymentMethodTokenizationRequest(String paymentGatewayId)`



#### Parameters

-   **_paymentGatewayId_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The payment method’s payment gateway ID that will be tokenized.


### PaymentMethodTokenizationRequest()

The following are constructors for `PaymentMethodTokenizationRequest`.

#### Signature

`global PaymentMethodTokenizationRequest()`



## PaymentMethodTokenizationRequest Properties

The following are properties for `PaymentMethodTokenizationRequest`.

-   **[address](#address)**  


    The card payment method address to be tokenized.

-   **[bankPaymentMethod](#bankpaymentmethod)**  


    The bank payment method containing data to be tokenized.

-   **[cardPaymentMethod](#cardpaymentmethod)**  


    The card payment method containing data to be tokenized.

-   **[savedByMerchant](#savedbymerchant)**  


    Indicates whether the payment method to be tokenized is saved by the marchant (`true`) or not (`false`).


### address

The card payment method address to be tokenized.

#### Signature

`global commercepayments.AddressRequest address {get; set;}`



#### Property Value

Type: [AddressRequest](https://developer.salesforce.com/docs/platform/apex-ref/references/addressrequest/apex-class-commercepayments-addressrequest.md#addressrequest-class)

### `bankPaymentMethod`

The bank payment method containing data to be tokenized.

#### Signature

`public commercepayments.BankPaymentMethodRequest bankPaymentMethod {get; set;}`



#### Property Value

Type: commercepayments.[BankPaymentMethodRequest](https://developer.salesforce.com/docs/platform/apex-ref/references/bankpaymentmethodrequest/apex-class-commercepayments-bankpaymentmethodrequest.md#bankpaymentmethodrequest-class)

### cardPaymentMethod

The card payment method containing data to be tokenized.

#### Signature

`global commercepayments.CardPaymentMethodRequest cardPaymentMethod {get; set;}`



#### Property Value

Type: [CardPaymentMethodRequest](https://developer.salesforce.com/docs/platform/apex-ref/references/cardpaymentmethodrequest/apex-class-commercepayments-cardpaymentmethodrequest.md#cardpaymentmethodrequest-class)

### `savedByMerchant`

Indicates whether the payment method to be tokenized is saved by the marchant (`true`) or not (`false`).

#### Signature

`public Boolean savedByMerchant {get; set;}`



#### Property Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

## PaymentMethodTokenizationRequest Methods

The following are methods for `PaymentMethodTokenizationRequest`.

-   **[equals(obj)](#equalsobj)**  


    Maintains the integrity of lists of type `PaymentMethodTokenizationRequest` by determining the equality of external objects in a list. This method is dynamic and is based on the equals method in Java.

-   **[hashCode()](#hashcode)**  


    Maintains the integrity of lists of type `PaymentMethodTokenizationRequest` by determining the uniquness of the external object records in a list.

-   **[toString()](#tostring)**  


    Converts a date to a string.


### equals(obj)

Maintains the integrity of lists of type `PaymentMethodTokenizationRequest` by determining the equality of external objects in a list. This method is dynamic and is based on the equals method in Java.

#### Signature

`global Boolean equals(Object obj)`



#### Parameters

-   **_obj_**:

    Type:

    Object External object whose key is to be validated.


#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### hashCode()

Maintains the integrity of lists of type `PaymentMethodTokenizationRequest` by determining the uniquness of the external object records in a list.

#### Signature

`global Integer hashCode()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

### toString()

Converts a date to a string.

#### Signature

`global String toString()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

