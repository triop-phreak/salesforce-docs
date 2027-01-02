---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d18cf59b79dd7c4edf4eb9f8d8c0b93dca4aed1be19d553cfc3cf43ed1bd6058
title: AuthorizationRequest Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-commercepayments/authorizationrequest/apex-class-commercepayments-authorizationrequest.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-commercepayments-authorizationrequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0d3baefff677f355f2ed86d1851bd3a1dfe5aa7979638d91e2337675c2cb5b9d
products:
  - Salesforce Platform
---

# AuthorizationRequest Class

Sends information about an authorization request to a gateway adapter during a service call. This class extends the `BaseRequest` class and inherits all its methods.

## Namespace

[CommercePayments](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-commercepayments.md)

## Usage

This class contains information about a transaction authorization request. The gateway adapter reads fields from this class while constructing an authorization JSON request to send to the payment gateway. An object of this class is available by calling `getPaymentRequest()` in the [`PaymentGatewayContext Class`](https://developer.salesforce.com/docs/platform/apex-ref/references/paymentgatewaycontext/apex-class-commercepayments-paymentgatewaycontext.md#paymentgatewaycontext-class).

## Example

Creating a `buildAuthRequest` class to store information about the authorization request.


```apex
private String buildAuthRequest(commercepayments.AuthorizationRequest authRequest) {
        // Multiply amount by 100.0 to convert to cents
        String requestBody = createRequestBody(String.ValueOf((authRequest.amount*100.0).intValue()), authRequest);
        return requestBody;

        private String createRequestBody(String amount, commercepayments.AuthorizationRequest authRequest) {
        JSONGenerator jsonGeneratorInstance = JSON.createGenerator(true);
        String currencyIso = authRequest.currencyIsoCode;
        commercepayments.AuthApiPaymentMethodRequest paymentMethod = authRequest.paymentMethod;
        commercepayments.GatewayErrorResponse error;
        // Write data to the JSON string.
        jsonGeneratorInstance.writeStartObject();
        jsonGeneratorInstance.writeStringField('merchantAccount', '{!$Credential.Username}');
        jsonGeneratorInstance.writeStringField('reference', authRequest.comments == null ? 'randomstring' : authRequest.comments);

        if(currencyIso == null) {
            currencyIso = UserInfo.getDefaultCurrency();
        }

        jsonGeneratorInstance.writeFieldName('amount');
        jsonGeneratorInstance.writeStartObject();
        jsonGeneratorInstance.writeStringField('value', amount);
        jsonGeneratorInstance.writeStringField('currency', currencyIso);
        jsonGeneratorInstance.writeEndObject();

        commercepayments.CardPaymentMethodRequest cardPaymentMethod;
        if(paymentMethod != null) {
            cardPaymentMethod = paymentMethod.cardPaymentMethod;
            if (cardPaymentMethod != null) {
                if (cardPaymentMethod.CardCategory != null) {
                    if (commercepayments.CardCategory.CreditCard == cardPaymentMethod.CardCategory) {
                        jsonGeneratorInstance.writeFieldName('card');
                        jsonGeneratorInstance.writeStartObject();
                        if (cardPaymentMethod.cvv != null)
                            jsonGeneratorInstance.writeStringField('cvc', String.ValueOf(cardPaymentMethod.cvv));
                        if (cardPaymentMethod.cardholdername != null)
                            jsonGeneratorInstance.writeStringField('holderName', cardPaymentMethod.cardholdername);
                        if (cardPaymentMethod.cardnumber != null)
                            jsonGeneratorInstance.writeStringField('number', cardPaymentMethod.cardnumber);
                        if (cardPaymentMethod.expiryMonth != null && cardPaymentMethod.expiryYear != null ) {
                            String expMonth = ((String.ValueOf(cardPaymentMethod.expiryMonth)).length() == 1 ? '0' : '') + String.ValueOf(cardPaymentMethod.expiryMonth);
                            jsonGeneratorInstance.writeStringField('expiryMonth', expMonth);
                            jsonGeneratorInstance.writeStringField('expiryYear', String.ValueOf(cardPaymentMethod.expiryYear));
                        }
                        jsonGeneratorInstance.writeEndObject();
                    } else {
                    //Support for other card type
                    }
                } else {
                    throw new SampleValidationException('Required Field Missing : CardCategory');
                }
            } else {
                throw new SampleValidationException('Required Field Missing : CardPaymentMethod');
            }
        } else {
            throw new SampleValidationException('Required Field Missing : PaymentMethod');
        }
        jsonGeneratorInstance.writeEndObject();
        return jsonGeneratorInstance.getAsString();
    }
```

-   **[AuthorizationRequest Constructors](#authorizationrequest-constructors)**  

-   **[AuthorizationRequest Properties](#authorizationrequest-properties)**  

-   **[AuthorizationRequest Methods](#authorizationrequest-methods)**  


## AuthorizationRequest Constructors

The following are constructors for `AuthorizationRequest`.

-   **[AuthorizationRequest(amount)](#authorizationrequestamount)**  


    Constructor for building the amount in an authorization request. This constructor is intended for test usage and throws an exception if used outside of the Apex test context.


### AuthorizationRequest(amount)

Constructor for building the amount in an authorization request. This constructor is intended for test usage and throws an exception if used outside of the Apex test context.

#### Signature

`global AuthorizationRequest(Double amount)`



#### Parameters

-   **_amount_**:

    Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/double/apex-methods-system-double.md#double-class)

    The amount of the authorization.


## AuthorizationRequest Properties

The following are properties for `AuthorizationRequest`.

-   **[accountId](#accountid)**  


    The customer account where the authorization is performed.

-   **[amount](#amount)**  


    The total amount of the authorization. Can be positive or negative.

-   **[comments](#comments)**  


    Comments about the authorization. Users can enter comments to provide additional information.

-   **[currencyIsoCode](#currencyisocode)**  


    The ISO currency code for the authorization request.

-   **[paymentMethod](#paymentmethod)**  


    The payment method used to process the authorization in the authorization request.

-   **[paymentMethodData](#paymentmethoddata)**  


    Payment method data used in the authorize payment request.


### accountId

The customer account where the authorization is performed.

#### Signature

`global String accountId {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### amount

The total amount of the authorization. Can be positive or negative.

#### Signature

`global Double amount {get; set;}`



#### Property Value

Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/double/apex-methods-system-double.md#double-class)

### comments

Comments about the authorization. Users can enter comments to provide additional information.

#### Signature

`global String comments {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### currencyIsoCode

The ISO currency code for the authorization request.

#### Signature

`global String currencyIsoCode {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### paymentMethod

The payment method used to process the authorization in the authorization request.

#### Signature

`global AuthApiPaymentMethodRequest paymentMethod {get; set;}`



#### Property Value

Type: [AuthApiPaymentMethodRequest](https://developer.salesforce.com/docs/platform/apex-ref/references/authapipaymentmethodrequest/apex-class-commercepayments-authapipaymentmethodrequest.md#authapipaymentmethodrequest-class)

### `paymentMethodData`

Payment method data used in the authorize payment request.

This field is populated when `AuthorizationInput` specifies a saved payment method. Accessible using `paymentMethodData` on `AuthorizationRequest`. The map contains these fields from `SavedPaymentMethod`: `GatewayToken`, `Type`, `GatewayReference`, and `StandardEntryCode` for direct gateway interaction without querying the database. This field is supported only for saved payment methods of type card.

#### Signature

`public Map<String,String> paymentMethodData {get; set;}`



#### Property Value

Type: Map\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class),[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)>

## AuthorizationRequest Methods

The following are methods for `AuthorizationRequest`.

-   **[equals(obj)](#equalsobj)**  


    Maintains the integrity of lists of type `AuthorizationRequest` by determining the equality of external objects in a list. This method is dynamic and based on the equals method in Java.

-   **[hashCode()](#hashcode)**  


    Maintains the integrity of lists of type `AuthorizationRequest` by determining the uniqueness of the external object in a list.

-   **[toString()](#tostring)**  


    Converts a date to a string.


### equals(obj)

Maintains the integrity of lists of type `AuthorizationRequest` by determining the equality of external objects in a list. This method is dynamic and based on the equals method in Java.

#### Signature

`global Boolean equals(Object obj)`



#### Parameters

-   **_obj_**:

    Type:

    Object External object whose key is to be validated.


#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### hashCode()

Maintains the integrity of lists of type `AuthorizationRequest` by determining the uniqueness of the external object in a list.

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

