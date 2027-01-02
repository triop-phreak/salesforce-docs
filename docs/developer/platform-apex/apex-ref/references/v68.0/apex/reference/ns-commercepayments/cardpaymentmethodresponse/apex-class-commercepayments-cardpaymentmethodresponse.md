---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8bc082b4390f8d66269876ec0992aaf01a5ab593eab36a1307013e55cb74947e
title: CardPaymentMethodResponse Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-commercepayments/cardpaymentmethodresponse/apex-class-commercepayments-cardpaymentmethodresponse.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-commercepayments-cardpaymentmethodresponse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 505140e68b6144b3899eab17f6c2bdca0a89f41f4153d5285844f2d3c77686f9
products:
  - Salesforce Platform
---

# CardPaymentMethodResponse Class

This class contains details about the card payment method.

## Namespace

[CommercePayments](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-commercepayments.md)

-   **[CardPaymentMethodResponse Methods](#cardpaymentmethodresponse-methods)**  


## CardPaymentMethodResponse Methods

The following are methods for `CardPaymentMethodResponse`.

-   **[setAccountId(accountId)](#setaccountidaccountid)**  


    Sets the Salesforce payments account to which this payment method is linked.

-   **[setAutoPay(autoPay)](#setautopayautopay)**  


    Sets whether a token for recurring payments is being requested or not.

-   **[setCardBin(cardBin)](#setcardbincardbin)**  


    Sets the card Bank Identification Number (BIN).

-   **[setCardCategory(cardCategory)](#setcardcategorycardcategory)**  


    Sets the card category.

-   **[setCardHolderFirstName(cardHolderFirstName)](#setcardholderfirstnamecardholderfirstname)**  


    Sets the first name of the card holder.

-   **[setCardHolderLastName(cardHolderLastName)](#setcardholderlastnamecardholderlastname)**  


    Sets the last name of the card holder.

-   **[setCardHolderName(cardHolderName)](#setcardholdernamecardholdername)**  


    Sets the name of the card holder.

-   **[setCardLastFour(cardLastFour)](#setcardlastfourcardlastfour)**  


    Sets the last four digits of the card.

-   **[setCardType(cardType)](#setcardtypecardtype)**  


    Specifies the type of the credit card issuer.

-   **[setCardTypeCategory(cardTypeCategory)](#setcardtypecategorycardtypecategory)**  


    Sets the credit card issuer.

-   **[setComments(comments)](#setcommentscomments)**  


    Sets the notes added by a user for card payment.

-   **[setDisplayCardNumber(displayCardNumber)](#setdisplaycardnumberdisplaycardnumber)**  


    Sets the display card number.

-   **[setEmail(email)](#setemailemail)**  


    Sets the email address of the card holder.

-   **[setExpiryMonth(expiryMonth)](#setexpirymonthexpirymonth)**  


    Sets the month of expiry of the card.

-   **[setExpiryYear(expiryYear)](#setexpiryyearexpiryyear)**  


    Sets the year of expiry of the card.

-   **[setNickName(nickName)](#setnicknamenickname)**  


    Sets the nickname of the card.

-   **[setStartMonth(startMonth)](#setstartmonthstartmonth)**  


    Sets the month the card becomes active.

-   **[setStartYear(startYear)](#setstartyearstartyear)**  


    Sets the year the card becomes active.


### `setAccountId(accountId)`

Sets the Salesforce payments account to which this payment method is linked.

#### Signature

`public void setAccountId(Id accountId)`



#### Parameters

-   **_accountId_**: Type: [Id](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/id/apex-methods-system-id.md#id-class) Salesforce Payments account to which this payment method is linked.

#### Return Value

Type: void

### `setAutoPay(autoPay)`

Sets whether a token for recurring payments is being requested or not.

#### Signature

`public void setAutoPay(Boolean autoPay)`



#### Parameters

-   **_autoPay_**: Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class) Indicates whether a token for recurring payments is being requested (`true`) or not (`false`). The token lets the payment method be used for recurring payments.

#### Return Value

Type: void

### `setCardBin(cardBin)`

Sets the card Bank Identification Number (BIN).

#### Signature

`public void setCardBin(String cardBin)`



#### Parameters

-   **_cardBin_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) Bank Identification Number (BIN). The BIN is the first 4-6 numbers on a payment card that identifies the card issuer.

#### Return Value

Type: void

### `setCardCategory(cardCategory)`

Sets the card category.

#### Signature

`public void setCardCategory(commercepayments.CardCategory cardCategory)`



#### Parameters

-   **_cardCategory_**: Type: [CommercePayments.CardCategory](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-enum-commercepayments-cardcategory.md) Specifies whether it is a credit card or debit card.

#### Return Value

Type: void

### `setCardHolderFirstName(cardHolderFirstName)`

Sets the first name of the card holder.

#### Signature

`public void setCardHolderFirstName(String cardHolderFirstName)`



#### Parameters

-   **_cardHolderFirstName_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) First name of the card holder.

#### Return Value

Type: void

### `setCardHolderLastName(cardHolderLastName)`

Sets the last name of the card holder.

#### Signature

`public void setCardHolderLastName(String cardHolderLastName)`



#### Parameters

-   **_cardHolderLastName_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) Last name of the card holder.

#### Return Value

Type: void

### `setCardHolderName(cardHolderName)`

Sets the name of the card holder.

#### Signature

`public void setCardHolderName(String cardHolderName)`



#### Parameters

-   **_cardHolderName_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) Card holder name.

#### Return Value

Type: void

### `setCardLastFour(cardLastFour)`

Sets the last four digits of the card.

#### Signature

`public void setCardLastFour(String cardLastFour)`



#### Parameters

-   **_cardLastFour_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) Last four digits of the card.

#### Return Value

Type: void

### `setCardType(cardType)`

Specifies the type of the credit card issuer.

#### Signature

`public void setCardType(String cardType)`



#### Parameters

-   **_cardType_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) Type of the credit card issuer.

#### Return Value

Type: void

### `setCardTypeCategory(cardTypeCategory)`

Sets the credit card issuer.

#### Signature

`public void setCardTypeCategory(commercepayments.CardType cardTypeCategory)`



#### Parameters

-   **_cardTypeCategory_**: Type: [CommercePayments.CardType](https://developer.salesforce.com/docs/platform/apex-ref/references/cardtype/apex-enum-commercepayments-cardtype.md) Credit card issuer.

#### Return Value

Type: void

### `setComments(comments)`

Sets the notes added by a user for card payment.

#### Signature

`public void setComments(String comments)`



#### Parameters

-   **_comments_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) Details about a record added by a user, maximum is 1000 characters.

#### Return Value

Type: void

### `setDisplayCardNumber(displayCardNumber)`

Sets the display card number.

#### Signature

`public void setDisplayCardNumber(String displayCardNumber)`



#### Parameters

-   **_displayCardNumber_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) Displayed card number.

#### Return Value

Type: void

### `setEmail(email)`

Sets the email address of the card holder.

#### Signature

`public void setEmail(String email)`



#### Parameters

-   **_email_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) Email address of the card holder.

#### Return Value

Type: void

### `setExpiryMonth(expiryMonth)`

Sets the month of expiry of the card.

#### Signature

`public void setExpiryMonth(Integer expiryMonth)`



#### Parameters

-   **_expiryMonth_**: Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class) Month of expiry of the card.

#### Return Value

Type: void

### `setExpiryYear(expiryYear)`

Sets the year of expiry of the card.

#### Signature

`public void setExpiryYear(Integer expiryYear)`



#### Parameters

-   **_expiryYear_**: Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class) Year of expiry of the card.

#### Return Value

Type: void

### `setNickName(nickName)`

Sets the nickname of the card.

#### Signature

`public void setNickName(String nickName)`



#### Parameters

-   **_nickName_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) Card nickname.

#### Return Value

Type: void

### `setStartMonth(startMonth)`

Sets the month the card becomes active.

#### Signature

`public void setStartMonth(Integer startMonth)`



#### Parameters

-   **_startMonth_**: Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class) Determines from which month the card becomes active.

#### Return Value

Type: void

### `setStartYear(startYear)`

Sets the year the card becomes active.

#### Signature

`public void setStartYear(Integer startYear)`



#### Parameters

-   **_startYear_**: Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class) Determines from which year the card becomes active.

#### Return Value

Type: void

