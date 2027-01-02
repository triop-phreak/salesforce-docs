---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3d311084e1e9f34cafae1952714e881e796f19e66c002f0f2f67b7a2d6ab9286
title: ConnectApi.BankPaymentMethodRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-bank-payment-method.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-bank-payment-method.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1fd6793794fbc7913394595b1d37e1f435ff23b534bf70ba4e1c9882e53c5e96
products:
  - Salesforce Platform
---

# ConnectApi.BankPaymentMethodRequest

Bank payment method input representation.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`accountHolder​FirstName`|String|First name of the bank account holder.|Optional|65.0|
|`accountHolder​LastName`|String|Last name of the bank account holder.|Optional|65.0|
|`accountHolderName`|String|Name of the bank account holder.|Required|65.0|
|`accountHolder​Type`|[`ConnectApi.​AccountHolderType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiaccountholdertype)|Bank account holder type. Valid values are:<ul><li>`Business`</li><li>`Individual`</li></ul>|Optional|65.0|
|`accountId`|String|Salesforce account to which this payment method is linked.|Required|65.0|
|`accountNumber`|String|Unique account number for the bank account.|Required|65.0|
|`accountType`|[`ConnectApi.​AccountType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiaccounttype)|Bank account type. Valid values are:<ul><li>`Business`</li><li>`Savings`</li></ul> for e.g. Savings/Checking|Optional|65.0|
|`autoPay`|Boolean|Indicates whether a token for recurring payments is being requested (`true`) or not (`false`). The token lets the payment method be used for recurring payments.|Optional|65.0|
|`bankCode`|String|Routing number is a unique nine-digit code that identifies the bank.|Required|65.0|
|`bankType`|[`ConnectApi.​BankType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapibanktype)|Bank type. Valid values are:<ul><li>`ACH`—Automated Clearing House transaction</li><li>`BACS`—Bankers' Automated Clearing Services transaction</li><li>`BECS`—Bulk Electronic Clearing System transaction</li><li>`SepaDebit`—Single Euro Payments Area transaction</li></ul>|Optional|65.0|
|`comments`|String|Comments for providing more information about the bank.|Optional|65.0|
|`email`|String|Email address of the bank account holder.|Optional|65.0|
|`mandate`|String|Authorization from the account holder to debit their payment method.|Optional|65.0|
|`nickName`|String|Nick name of the bank account holder.|Optional|65.0|
|`standardEntry​ClassCode`|[`ConnectApi.​StandardEntryClassCode`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapistandardentryclasscode)|Three-letter code that identifies the type of electronic payment transaction being processed within the Automated Clearing House (ACH) network. Valid values are:<ul><li>`CCD`—Corporate Credit or Debit</li><li>`PPD`—Prearranged Payment and Deposit</li><li>`TEL`—Telephone-Initiated Entry</li><li>`WEB`—Internet Initiated/Mobile</li></ul>|Optional|65.0|

