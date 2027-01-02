---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e64222ea13ab0cb1a751c7a89ca596dfc900845e9679a3bcbdc5c2c0c71d392c
title: AlternativePaymentMethodResponse Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-commercepayments/alternativepaymentmethodresponse/apex-class-commercepayments-alternativepaymentmethodresponse.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-commercepayments-alternativepaymentmethodresponse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8fed165986db7998693307d81615ed48804ae3c843280366bfd0d04afba86577
products:
  - Salesforce Platform
---

# AlternativePaymentMethodResponse Class

The class contains the response details of the alternative payment method.

## Namespace

[CommercePayments](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-commercepayments.md)

## Example


```apex

commercepayments.AlternativePaymentMethodResponse response = new commercepayments.AlternativePaymentMethodResponse();
response.setEmail('alternativePaymentMethod');
response.setEmail('foo@foo.com');
response.setGatewayToken('NMoPoIOnTZSaRaWcV7gUUXe');
response.setGatewayTokenDetails('gateway token details');
```

-   **[AlternativePaymentMethodResponse Methods](#alternativepaymentmethodresponse-methods)**  


## AlternativePaymentMethodResponse Methods

The following are methods for `AlternativePaymentMethodResponse`.

-   **[setAccountId(accountId)](#setaccountidaccountid)**  


    Sets the ID of the Salesforce payments account to which the payment method is linked.

-   **[setComments(comments)](#setcommentscomments)**  


    Sets the notes about the payment method added by users.

-   **[setEmail(email)](#setemailemail)**  


    Sets the email ID of the card holder.

-   **[setGatewayToken(gatewayToken)](#setgatewaytokengatewaytoken)**  


    Sets the token ID that a payment gateway generates when it first processes a payment.

-   **[setGatewayTokenDetails(gatewayTokenDetails)](#setgatewaytokendetailsgatewaytokendetails)**  


    Sets the details about the payment gateway token.

-   **[setName(name)](#setnamename)**  


    Sets the name that is assigned to the PaymentMethod object.


### `setAccountId(accountId)`

Sets the ID of the Salesforce payments account to which the payment method is linked.

#### Signature

`public void setAccountId(Id accountId)`



#### Parameters

-   **_accountId_**:

    Type: [Id](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/id/apex-methods-system-id.md#id-class)

    Salesforce payments account ID.


#### Return Value

Type: void

### `setComments(comments)`

Sets the notes about the payment method added by users.

#### Signature

`public void setComments(String comments)`



#### Parameters

-   **_comments_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Notes about

    the payment method added by users, maximum 1000 characters.


#### Return Value

Type: void

### `setEmail(email)`

Sets the email ID of the card holder.

#### Signature

`public void setEmail(String email)`



#### Parameters

-   **_email_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Email

    ID of the card holder.


#### Return Value

Type: void

### `setGatewayToken(gatewayToken)`

Sets the token ID that a payment gateway generates when it first processes a payment.

#### Signature

`public void setGatewayToken(String gatewayToken)`



#### Parameters

-   **_gatewayToken_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    A unique, alphanumeric ID, called a token, that a payment gateway generates when it first processes a payment. The token replaces the actual payment data so that the data is kept secure. This token is stored as encrypted text, and can be used for recurring payments.


#### Return Value

Type: void

### `setGatewayTokenDetails(gatewayTokenDetails)`

Sets the details about the payment gateway token.

#### Signature

`public void setGatewayTokenDetails(String gatewayTokenDetails)`



#### Parameters

-   **_gatewayTokenDetails_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Detailed information about

    the gateway token.


#### Return Value

Type: void

### `setName(name)`

Sets the name that is assigned to the PaymentMethod object.

#### Signature

`public void setName(String name)`



#### Parameters

-   **_name_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Name that you assign to the payment method object.


#### Return Value

Type: void

