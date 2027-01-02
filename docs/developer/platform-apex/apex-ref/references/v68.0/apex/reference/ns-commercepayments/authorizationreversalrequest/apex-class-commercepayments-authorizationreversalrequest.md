---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 659f60f5ad5553c48ed33c9f9418abddab5a32d8e9d6124b4e440fb95f0b1cf7
title: AuthorizationReversalRequest Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-commercepayments/authorizationreversalrequest/apex-class-commercepayments-authorizationreversalrequest.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-commercepayments-authorizationreversalrequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b0aa78d8969e5f94912d7cb80492faf34c9095d7e06b8a3961c7dae0d89ab92e
products:
  - Salesforce Platform
---

# AuthorizationReversalRequest Class

Sends information about an authorization reversal request to a gateway adapter during a service call.

## Namespace

[CommercePayments](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-commercepayments.md)

## Example

Add your reversal classes to your payment gateway adapter. We recommend adding `AuthorizationReversal` as a possible requestType value when calling processRequest on the gateway’s response.


```apex
global commercepayments.GatewayResponse processRequest(commercepayments.paymentGatewayContext gatewayContext) {
        commercepayments.RequestType requestType = gatewayContext.getPaymentRequestType();
        commercepayments.GatewayResponse response;
        
        try {
        //add other requestType values here
        //..
        else if (requestType == commercepayments.RequestType.AuthorizationReversal) {
                response = createAuthReversalResponse((commercepayments.AuthorizationReversalRequest)gatewayContext.getPaymentRequest());}
        
        return response;
        

```

Then, add a class that sets the amount of the authorization reversal request, as well as gateway information and the Salesforce result code.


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

-   **[AuthorizationReversalRequest Constructors](#authorizationreversalrequest-constructors)**  

-   **[AuthorizationReversalRequest Properties](#authorizationreversalrequest-properties)**  

-   **[AuthorizationReversalRequest Methods](#authorizationreversalrequest-methods)**  


## AuthorizationReversalRequest Constructors

The following are constructors for `AuthorizationReversalRequest`.

-   **[AuthorizationReversalRequest(amount, authorizationId)](#authorizationreversalrequestamount-authorizationid)**  


    Constructor for building the amount in an authorization reversal request. This constructor is intended for test usage and throws an exception if used outside of the Apex test context.


### AuthorizationReversalRequest(amount, authorizationId)

Constructor for building the amount in an authorization reversal request. This constructor is intended for test usage and throws an exception if used outside of the Apex test context.

#### Signature

`global AuthorizationReversalRequest(Double amount, String authorizationId)`



#### Parameters

-   **_amount_**:

    Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/double/apex-methods-system-double.md#double-class)

    The amount of the authorization reversal request.

-   **_authorizationId_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The authorization request to be reversed.


## AuthorizationReversalRequest Properties

The following are properties for `AuthorizationReversalRequest`.

-   **[accountId](#accountid)**  


    References the customer account for the transaction where the authorization reversal was performed.

-   **[amount](#amount)**  


    The total amount of the authorization reversal request. Can be positive or negative.

-   **[paymentAuthorizationId](#paymentauthorizationid)**  


    References the payment authorization to be reversed.


### accountId

References the customer account for the transaction where the authorization reversal was performed.

#### Signature

`global String accountId {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### amount

The total amount of the authorization reversal request. Can be positive or negative.

#### Signature

`global Double amount {get; set;}`



#### Property Value

Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/double/apex-methods-system-double.md#double-class)

### paymentAuthorizationId

References the payment authorization to be reversed.

#### Signature

`global String paymentAuthorizationId {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

## AuthorizationReversalRequest Methods

The following are methods for `AuthorizationReversalRequest`.

-   **[equals(obj)](#equalsobj)**  


    Maintains the integrity of lists of type `AuthorizationReversalRequest` by determining the equality of external objects in a list. This method is dynamic and based on the equals method in Java.

-   **[hashCode()](#hashcode)**  


    Maintains the integrity of lists of type `AuthorizationReversalRequest` by determining the uniqueness of the external object in a list.

-   **[toString()](#tostring)**  


    Converts a date to a string.


### equals(obj)

Maintains the integrity of lists of type `AuthorizationReversalRequest` by determining the equality of external objects in a list. This method is dynamic and based on the equals method in Java.

#### Signature

`global Boolean equals(Object obj)`



#### Parameters

-   **_obj_**:

    Type:

    Object External object whose key is to be validated.


#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### hashCode()

Maintains the integrity of lists of type `AuthorizationReversalRequest` by determining the uniqueness of the external object in a list.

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

