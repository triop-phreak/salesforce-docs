---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 00ca2eae07b0f4632b62c1a8bf527acb68b817d90354f4a1e60a342cbfd2444b
title: BankPaymentMethodResponse Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-commercepayments/bankpaymentmethodresponse/apex-class-commercepayments-bankpaymentmethodresponse.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-commercepayments-bankpaymentmethodresponse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 35560da856b93dd1b6ab3f6622726b65fd2133ec9fdc660fd34658db4f59012d
products:
  - Salesforce Platform
---

# BankPaymentMethodResponse Class

This class contains information about the bank payment method response. The gateway adapter reads the gateway response and generates a `BankPaymentMethodResponse`, populating the required fields to create a bank payment method.

## Namespace

[CommercePayments](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-commercepayments.md)

-   **[BankPaymentMethodResponse Methods](#bankpaymentmethodresponse-methods)**  


## BankPaymentMethodResponse Methods

The following are methods for `BankPaymentMethodResponse`.

-   **[setAccountHolderType(accountHolderType)](#setaccountholdertypeaccountholdertype)**  


    Sets the account holder type for the bank payment method.

-   **[setAccountId(accountId)](#setaccountidaccountid)**  


    Sets the Payments account ID associated with the bank payment method.

-   **[setAccountType(accountType)](#setaccounttypeaccounttype)**  


    Sets the account type for the bank payment method.

-   **[setBankCode(bankCode)](#setbankcodebankcode)**  


    Sets the unique nine-digit code that identifies the bank code for the bank payment method.

-   **[setBankName(bankName)](#setbanknamebankname)**  


    Sets the bank name for the bank payment method.

-   **[setBankType(bankType)](#setbanktypebanktype)**  


    Sets the bank type for the bank payment method.

-   **[setComments(comments)](#setcommentscomments)**  


    Sets any additional details about the bank account.

-   **[setEmail(email)](#setemailemail)**  


    Sets the email address of the bank account holder.

-   **[setGatewayToken(gatewayToken)](#setgatewaytokengatewaytoken)**  


    Sets the gateway token value that the gateway returned.

-   **[setGatewayTokenDetails(gatewayTokenDetails)](#setgatewaytokendetailsgatewaytokendetails)**  


    Sets any additional information that the gateway returned about the payment token.

-   **[setLast4(lastFour)](#setlast4lastfour)**  


    Sets the last four digits of the bank account number.

-   **[setName(name)](#setnamename)**  


    Sets the name of the account holder for the bank payment method.

-   **[setSavedPaymentMethodId(savedPaymentMethodId)](#setsavedpaymentmethodidsavedpaymentmethodid)**  


    Sets the saved payment method ID for the bank account holder.

-   **[setStandardEntryClassCode(standardEntryClassCode)](#setstandardentryclasscodestandardentryclasscode)**  


    Sets the code that identifies the type of electronic payment transaction being processed within the Automated Clearing House (ACH) network.


### `setAccountHolderType(accountHolderType)`

Sets the account holder type for the bank payment method.

#### Signature

`public void setAccountHolderType(commercepayments.AccountHolderType accountHolderType)`



#### Parameters

-   **_accountHolderType_**: Type: commercepayments.[AccountHolderType](https://developer.salesforce.com/docs/platform/apex-ref/references/accountholdertype/apex-enum-commercepayments-accountholdertype.md)

#### Return Value

Type: void

### `setAccountId(accountId)`

Sets the Payments account ID associated with the bank payment method.

#### Signature

`public void setAccountId(String accountId)`



#### Parameters

-   **_accountId_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

#### Return Value

Type: void

### `setAccountType(accountType)`

Sets the account type for the bank payment method.

#### Signature

`public void setAccountType(commercepayments.AccountType accountType)`



#### Parameters

-   **_accountType_**: Type: commercepayments.[AccountType](https://developer.salesforce.com/docs/platform/apex-ref/references/accounttype/apex-enum-commercepayments-accounttype.md)

#### Return Value

Type: void

### `setBankCode(bankCode)`

Sets the unique nine-digit code that identifies the bank code for the bank payment method.

#### Signature

`public void setBankCode(String bankCode)`



#### Parameters

-   **_bankCode_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

#### Return Value

Type: void

### `setBankName(bankName)`

Sets the bank name for the bank payment method.

#### Signature

`public void setBankName(String bankName)`



#### Parameters

-   **_bankName_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

#### Return Value

Type: void

### `setBankType(bankType)`

Sets the bank type for the bank payment method.

#### Signature

`public void setBankType(commercepayments.BankType bankType)`



#### Parameters

-   **_bankType_**: Type: commercepayments.[BankType](https://developer.salesforce.com/docs/platform/apex-ref/references/banktype/apex-enum-commercepayments-banktype.md)

#### Return Value

Type: void

### `setComments(comments)`

Sets any additional details about the bank account.

#### Signature

`public void setComments(String comments)`



#### Parameters

-   **_comments_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

#### Return Value

Type: void

### `setEmail(email)`

Sets the email address of the bank account holder.

#### Signature

`public void setEmail(String email)`



#### Parameters

-   **_email_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

#### Return Value

Type: void

### `setGatewayToken(gatewayToken)`

Sets the gateway token value that the gateway returned.

#### Signature

`public void setGatewayToken(String gatewayToken)`



#### Parameters

-   **_gatewayToken_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

#### Return Value

Type: void

### `setGatewayTokenDetails(gatewayTokenDetails)`

Sets any additional information that the gateway returned about the payment token.

#### Signature

`public void setGatewayTokenDetails(String gatewayTokenDetails)`



#### Parameters

-   **_gatewayTokenDetails_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

#### Return Value

Type: void

### `setLast4(lastFour)`

Sets the last four digits of the bank account number.

#### Signature

`public void setLast4(String lastFour)`



#### Parameters

-   **_lastFour_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

#### Return Value

Type: void

### `setName(name)`

Sets the name of the account holder for the bank payment method.

#### Signature

`public void setName(String name)`



#### Parameters

-   **_name_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

#### Return Value

Type: void

### `setSavedPaymentMethodId(savedPaymentMethodId)`

Sets the saved payment method ID for the bank account holder.

#### Signature

`public void setSavedPaymentMethodId(String savedPaymentMethodId)`



#### Parameters

-   **_savedPaymentMethodId_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

#### Return Value

Type: void

### `setStandardEntryClassCode(standardEntryClassCode)`

Sets the code that identifies the type of electronic payment transaction being processed within the Automated Clearing House (ACH) network.

#### Signature

`public void setStandardEntryClassCode(commercepayments.StandardEntryClassCode standardEntryClassCode)`



#### Parameters

-   **_standardEntryClassCode_**: Type: commercepayments.[StandardEntryClassCode](https://developer.salesforce.com/docs/platform/apex-ref/references/standardentryclasscode/apex-enum-commercepayments-standardentryclasscode.md)

#### Return Value

Type: void

