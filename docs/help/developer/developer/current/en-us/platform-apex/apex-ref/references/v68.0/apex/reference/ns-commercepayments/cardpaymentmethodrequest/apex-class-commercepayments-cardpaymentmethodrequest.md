---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aa61d6acce743944d51bcc2443aec4cb51f5c2747a612b9aede1cfd2bbf9aca7
title: CardPaymentMethodRequest Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-commercepayments/cardpaymentmethodrequest/apex-class-commercepayments-cardpaymentmethodrequest.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-commercepayments-cardpaymentmethodrequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a4c90ed73fed69ddb571ce710d268a269ab7d00fce234ef9dbe02c8f664aaf70
products:
  - Salesforce Platform
---

# CardPaymentMethodRequest Class

Sends data related to a card payment method to a gateway adapter during a service call.

## Namespace

[CommercePayments](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-commercepayments.md)

## Usage

This class contains details about the card used as a payment method for authorization, sale, or tokenization transaction requests. The gateway adapter reads the fields of this class object while constructing a transaction JSON request to send to the payment gateway. The object of this class is available as the `cardPaymentMethod` field in the [`SaleApiPaymentMethodRequest Class`](https://developer.salesforce.com/docs/platform/apex-ref/references/saleapipaymentmethodrequest/apex-class-commercepayments-saleapipaymentmethodrequest.md#saleapipaymentmethodrequest-class), [`AuthApiPaymentMethodRequest Class`](https://developer.salesforce.com/docs/platform/apex-ref/references/authapipaymentmethodrequest/apex-class-commercepayments-authapipaymentmethodrequest.md#authapipaymentmethodrequest-class), and [`PaymentMethodTokenizationRequest Class`](https://developer.salesforce.com/docs/platform/apex-ref/references/paymentmethodtokenizationrequest/apex-class-commercepayments-paymentmethodtokenizationrequest.md#paymentmethodtokenizationrequest-class).


## Example

This code sample retrieves the` cardPaymentMethodRequest` object from the `paymentMethod` class.


```apex
commercepayments.CardPaymentMethodRequest cardPaymentMethod = paymentMethod.cardPaymentMethod;
```

-   **[CardPaymentMethodRequest Constructors](#cardpaymentmethodrequest-constructors)**  

-   **[CardPaymentMethodRequest Properties](#cardpaymentmethodrequest-properties)**  

-   **[CardPaymentMethodRequest Methods](#cardpaymentmethodrequest-methods)**  


## CardPaymentMethodRequest Constructors

The following are constructors for `CardPaymentMethodRequest`.

-   **[CardPaymentMethodRequest(cardCategory)](#cardpaymentmethodrequestcardcategory)**  


    Sets the `cardCategory` value for the card payment method request.


### CardPaymentMethodRequest(cardCategory)

Sets the `cardCategory` value for the card payment method request.

#### Signature

`global CardPaymentMethodRequest(commercepayments.CardCategory cardCategory)`



#### Parameters

-   **_cardCategory_**: Type: [CardCategory](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-enum-commercepayments-cardcategory.md) Defines whether the card payment method is a credit card or a debit card.

## CardPaymentMethodRequest Properties

The following are properties for `CardPaymentMethodRequest`.

-   **[accountId](#accountid)**  


    Customer account for this payment method.

-   **[autoPay](#autopay)**  


    Indicates whether a token is being requested so that the payment method can be used for recurring payments.

-   **[cardCategory](#cardcategory)**  


    Indicates whether a card payment method is for a credit card or debit card.

-   **[cardHolderFirstName](#cardholderfirstname)**  


    The first name of the cardholder for the card payment method.

-   **[cardHolderLastName](#cardholderlastname)**  


    The last name of the cardholder for the card payment method.

-   **[cardHolderName](#cardholdername)**  


    Full name of the cardholder on the card payment method.

-   **[cardNumber](#cardnumber)**  


    System-defined unique ID for the card payment method.

-   **[cardType](#cardtype)**  


    Defines the credit card bank. Possible values are `AmericanExpress`, `DinersClub`, `JCB`, `Maestro`, `MasterCard`, and`Visa`.

-   **[cvv](#cvv)**  


    The card security code for the credit or debit card on a card payment method.

-   **[email](#email)**  


    Email address of the cardholder for the credit or debit card on a card payment method.

-   **[expiryMonth](#expirymonth)**  


    Expiration month for the credit or debit card on a card payment method.

-   **[expiryYear](#expiryyear)**  


    Expiration year of the credit or debit card for the card payment method.

-   **[inputCardType](#inputcardtype)**  


    Input field for the card type. This field doesn’t store the card type directly, but instead populates CardBin, LastFour, and DisplayCardNumber based on the value entered in `inputCardType`.

-   **[startMonth](#startmonth)**  


    The credit or debit card becomes valid on the first day of the `startMonth` in the `startYear`

-   **[startYear](#startyear)**  


    Year during which the credit or debit card becomes valid.


### accountId

Customer account for this payment method.

#### Signature

`global String accountId {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### autoPay

Indicates whether a token is being requested so that the payment method can be used for recurring payments.

#### Signature

`global Boolean autoPay {get; set;}`



#### Property Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### cardCategory

Indicates whether a card payment method is for a credit card or debit card.

#### Signature

`global commercepayments.CardCategory cardCategory {get; set;}`



#### Property Value

Type: [CardCategory](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-enum-commercepayments-cardcategory.md)

### cardHolderFirstName

The first name of the cardholder for the card payment method.

#### Signature

`global String cardHolderFirstName {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### cardHolderLastName

The last name of the cardholder for the card payment method.

#### Signature

`global String cardHolderLastName {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### cardHolderName

Full name of the cardholder on the card payment method.

#### Signature

`global String cardHolderName {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### cardNumber

System-defined unique ID for the card payment method.

#### Signature

`global String cardNumber {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### cardType

Defines the credit card bank. Possible values are `AmericanExpress`, `DinersClub`, `JCB`, `Maestro`, `MasterCard`, and`Visa`.

#### Signature

`global commercepayments.CardType cardType {get; set;}`



#### Property Value

Type: CardType

### cvv

The card security code for the credit or debit card on a card payment method.

#### Signature

`global String cvv {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### email

Email address of the cardholder for the credit or debit card on a card payment method.

#### Signature

`global String email {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### expiryMonth

Expiration month for the credit or debit card on a card payment method.

#### Signature

`global Integer expiryMonth {get; set;}`



#### Property Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

### expiryYear

Expiration year of the credit or debit card for the card payment method.

#### Signature

`global Integer expiryYear {get; set;}`



#### Property Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

### inputCardType

Input field for the card type. This field doesn’t store the card type directly, but instead populates CardBin, LastFour, and DisplayCardNumber based on the value entered in `inputCardType`.

#### Signature

`global String inputCardType {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### startMonth

The credit or debit card becomes valid on the first day of the `startMonth` in the `startYear`

#### Signature

`global Integer startMonth {get; set;}`



#### Property Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

### startYear

Year during which the credit or debit card becomes valid.

#### Signature

`global Integer startYear {get; set;}`



#### Property Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

## CardPaymentMethodRequest Methods

The following are methods for `CardPaymentMethodRequest`.

-   **[equals(obj)](#equalsobj)**  


    Maintains the integrity of lists of type `CardPaymentMethodRequest` by determining the equality of external objects in a list. This method is dynamic and based on the equals method in Java.

-   **[hashCode()](#hashcode)**  


    Maintains the integrity of lists of type `CardPaymentMethodRequest`.

-   **[toString()](#tostring)**  


    Converts a date to a string.


### equals(obj)

Maintains the integrity of lists of type `CardPaymentMethodRequest` by determining the equality of external objects in a list. This method is dynamic and based on the equals method in Java.

#### Signature

`global Boolean equals(Object obj)`



#### Parameters

-   **_obj_**: Type: Object External object whose key is to be validated.

#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### hashCode()

Maintains the integrity of lists of type `CardPaymentMethodRequest`.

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

