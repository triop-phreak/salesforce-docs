---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b8fa149ddcf357237cb3800fbcbc5e65fb91ca7b06352e6d0b0ebe85f8f5f863
title: BankPaymentMethodRequest Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-commercepayments/bankpaymentmethodrequest/apex-class-commercepayments-bankpaymentmethodrequest.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-commercepayments-bankpaymentmethodrequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9404e13c7274af35c154b3e69c47f212e9b9aa261eb3a4d018b771b912c20bc9
products:
  - Salesforce Platform
---

# BankPaymentMethodRequest Class

Sends data related to a bank payment method to a gateway adapter during a service call.

## Namespace

[CommercePayments](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-commercepayments.md)

## Usage

Use the `BankPaymentMethodRequest` class to include bank payment details in a Tokenize request. The gateway adapter reads the fields from this class when constructing the tokenized JSON request for the payment gateway. You can create an instance of this class by calling `bankPaymentMethod ` on the `PaymentMethodTokenizationRequest` class.

## Example


```apex

private String buildTokenizationRequest(commercepayments.PaymentMethodTokenizationRequest tokenizeRequest) {
    commercepayments.BankPaymentMethodRequest bankPaymentMethod = tokenizeRequest.bankPaymentMethod;

    // Setup currency
    String currencyIso = UserInfo.getDefaultCurrency();

    String accountId;
    JSONGenerator jsonGeneratorInstance = JSON.createGenerator(true);
    jsonGeneratorInstance.writeStartObject();

    // Basic fields
    jsonGeneratorInstance.writeStringField('merchantAccount', '{!$Credential.Username}');
    jsonGeneratorInstance.writeStringField('reference', 'Tokenize_' + String.valueOf(Datetime.now().getTime()));

    // Payment method details (from encrypted form input)
    jsonGeneratorInstance.writeFieldName('paymentMethod');
    jsonGeneratorInstance.writeStartObject();

    if (bankPaymentMethod != null) {
        accountId = bankPaymentMethod.accountId;
        if (bankPaymentMethod.bankType.equals(commercepayments.BankType.Ach)) {
            currencyIso = 'USD';
            jsonGeneratorInstance.writeStringField('type', 'ach');
            jsonGeneratorInstance.writeStringField('bankAccountNumber', bankPaymentMethod.accountNumber);
            jsonGeneratorInstance.writeStringField('bankLocationId', bankPaymentMethod.bankCode);
            jsonGeneratorInstance.writeStringField('ownerName', bankPaymentMethod.accountHolderName);

        } else if (bankPaymentMethod.bankType.equals(commercepayments.BankType.SepaDebit)) {

            currencyIso = 'EUR';
            jsonGeneratorInstance.writeStringField('type', 'sepadirectdebit');
            jsonGeneratorInstance.writeStringField('iban', bankPaymentMethod.accountNumber);
            jsonGeneratorInstance.writeStringField('ownerName', bankPaymentMethod.accountHolderName);

        } else if (bankPaymentMethod.bankType.equals(commercepayments.BankType.Bacs)) {

            currencyIso = 'GBP';
            jsonGeneratorInstance.writeStringField('type', 'directdebit_GB');
            jsonGeneratorInstance.writeStringField('bankAccountNumber', bankPaymentMethod.accountNumber);
            jsonGeneratorInstance.writeStringField('bankLocationId', bankPaymentMethod.bankCode);
            jsonGeneratorInstance.writeStringField('holderName', bankPaymentMethod.accountHolderName);

        } else if (bankPaymentMethod.bankType.equals(commercepayments.BankType.Becs)) {

            currencyIso = 'AUD';
            jsonGeneratorInstance.writeStringField('type', 'directdebit_AU');
            jsonGeneratorInstance.writeStringField('bankAccountNumber', bankPaymentMethod.accountNumber);
            jsonGeneratorInstance.writeStringField('bsb', bankPaymentMethod.bankCode);
            jsonGeneratorInstance.writeStringField('ownerName', bankPaymentMethod.accountHolderName);

        } else {
            //Add support for other banks if required in future.
        }

        jsonGeneratorInstance.writeEndObject();
    }

    // Zero-dollar amount
    jsonGeneratorInstance.writeFieldName('amount');
    jsonGeneratorInstance.writeStartObject();
    jsonGeneratorInstance.writeNumberField('value', 0);
    jsonGeneratorInstance.writeStringField('currency', currencyIso);
    jsonGeneratorInstance.writeEndObject();

    // Save payment method for later
    jsonGeneratorInstance.writeStringField('shopperReference', accountId);
    jsonGeneratorInstance.writeBooleanField('storePaymentMethod', true);
    jsonGeneratorInstance.writeStringField('shopperInteraction', 'Ecommerce');
    jsonGeneratorInstance.writeStringField('recurringProcessingModel', 'UnscheduledCardOnFile');

    commercepayments.AddressRequest billingAddress = tokenizeRequest.address;

    if (billingAddress != null) {
        jsonGeneratorInstance.writeFieldName('billingAddress');
        jsonGeneratorInstance.writeStartObject();
        jsonGeneratorInstance.writeStringField('street', billingAddress.street);
        jsonGeneratorInstance.writeStringField('stateOrProvince', billingAddress.state);
        jsonGeneratorInstance.writeStringField('city', billingAddress.city);
        jsonGeneratorInstance.writeStringField('postalCode', billingAddress.postalCode);
        jsonGeneratorInstance.writeStringField('country', billingAddress.country);
        jsonGeneratorInstance.writeEndObject();

    }
    jsonGeneratorInstance.writeEndObject();
    return jsonGeneratorInstance.getAsString();
}
```

-   **[BankPaymentMethodRequest Properties](#bankpaymentmethodrequest-properties)**  

-   **[BankPaymentMethodRequest Methods](#bankpaymentmethodrequest-methods)**  


## BankPaymentMethodRequest Properties

The following are properties for `BankPaymentMethodRequest`.

-   **[accountHolderFirstName](#accountholderfirstname)**  


    The first name of the account holder for the bank payment method.

-   **[accountHolderLastName](#accountholderlastname)**  


    The last name of the account holder for the bank payment method.

-   **[accountHolderName](#accountholdername)**  


    The name of the account holder for the bank payment method.

-   **[accountHolderType](#accountholdertype)**  


    The type of the account holder.

-   **[accountId](#accountid)**  


    Salesforce Payments account ID associated with the bank payment method.

-   **[accountNumber](#accountnumber)**  


    The unique account number for the bank account.

-   **[accountType](#accounttype)**  


    The type for the bank account.

-   **[autoPay](#autopay)**  


    Indicates whether a token for recurring payments is being requested (true) or not (false). The token enables the payment method to be used for recurring payments.

-   **[bankCode](#bankcode)**  


    The routing number is a unique nine-digit code that identifies the bank.

-   **[bankType](#banktype)**  


    The bank type associated with the bank payment method.

-   **[comments](#comments)**  


    Additional details about the bank account.

-   **[email](#email)**  


    The email address of the bank account holder.

-   **[mandate](#mandate)**  


    Authorization from the account holder to debit their payment method.

-   **[nickName](#nickname)**  


    The nick name of the account holder.

-   **[standardEntryClassCode](#standardentryclasscode)**  


    The three-letter code that identifies the type of electronic payment transaction being processed within the Automated Clearing House (ACH) network.


### `accountHolderFirstName`

The first name of the account holder for the bank payment method.

#### Signature

`public String accountHolderFirstName {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `accountHolderLastName`

The last name of the account holder for the bank payment method.

#### Signature

`public String accountHolderLastName {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `accountHolderName`

The name of the account holder for the bank payment method.

#### Signature

`public String accountHolderName {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `accountHolderType`

The type of the account holder.

#### Signature

`public commercepayments.AccountHolderType accountHolderType {get; set;}`



#### Property Value

Type: commercepayments.[AccountHolderType](https://developer.salesforce.com/docs/platform/apex-ref/references/accountholdertype/apex-enum-commercepayments-accountholdertype.md)

### `accountId`

Salesforce Payments account ID associated with the bank payment method.

#### Signature

`public String accountId {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `accountNumber`

The unique account number for the bank account.

#### Signature

`public String accountNumber {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `accountType`

The type for the bank account.

#### Signature

`public commercepayments.AccountType accountType {get; set;}`



#### Property Value

Type: commercepayments.[AccountType](https://developer.salesforce.com/docs/platform/apex-ref/references/accounttype/apex-enum-commercepayments-accounttype.md)

### `autoPay`

Indicates whether a token for recurring payments is being requested (true) or not (false). The token enables the payment method to be used for recurring payments.

#### Signature

`public Boolean autoPay {get; set;}`



#### Property Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### `bankCode`

The routing number is a unique nine-digit code that identifies the bank.

#### Signature

`public String bankCode {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `bankType`

The bank type associated with the bank payment method.

#### Signature

`public commercepayments.BankType bankType {get; set;}`



#### Property Value

Type: commercepayments.[BankType](https://developer.salesforce.com/docs/platform/apex-ref/references/banktype/apex-enum-commercepayments-banktype.md)

### `comments`

Additional details about the bank account.

#### Signature

`public String comments {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `email`

The email address of the bank account holder.

#### Signature

`public String email {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `mandate`

Authorization from the account holder to debit their payment method.

#### Signature

`public String mandate {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `nickName`

The nick name of the account holder.

#### Signature

`public String nickName {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `standardEntryClassCode`

The three-letter code that identifies the type of electronic payment transaction being processed within the Automated Clearing House (ACH) network.

#### Signature

`public commercepayments.StandardEntryClassCode standardEntryClassCode {get; set;}`



#### Property Value

Type: commercepayments.[StandardEntryClassCode](https://developer.salesforce.com/docs/platform/apex-ref/references/standardentryclasscode/apex-enum-commercepayments-standardentryclasscode.md)

## BankPaymentMethodRequest Methods

The following are methods for `BankPaymentMethodRequest`.

-   **[equals(obj)](#equalsobj)**  


    Maintains the integrity of lists of type `BankPaymentMethodRequest` by determining the equality of external objects in a list. This method is dynamic and based on the equals method in Java.

-   **[hashCode()](#hashcode)**  


    Maintains the integrity of lists of type `BankPaymentMethodRequest`.

-   **[toString()](#tostring)**  


    Converts a date to a string.


### `equals(obj)`

Maintains the integrity of lists of type `BankPaymentMethodRequest` by determining the equality of external objects in a list. This method is dynamic and based on the equals method in Java.

#### Signature

`public Boolean equals(Object obj)`



#### Parameters

-   **_obj_**:

    Type: Object External object whose key is to be validated.


#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### `hashCode()`

Maintains the integrity of lists of type `BankPaymentMethodRequest`.

#### Signature

`public Integer hashCode()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

### `toString()`

Converts a date to a string.

#### Signature

`public String toString()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

