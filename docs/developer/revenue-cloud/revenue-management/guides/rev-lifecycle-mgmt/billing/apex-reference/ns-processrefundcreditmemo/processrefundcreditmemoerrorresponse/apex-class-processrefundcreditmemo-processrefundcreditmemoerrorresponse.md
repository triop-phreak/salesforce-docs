---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eaa73e561e2065736e2cf0575c85ba6126c84d5576e10c8c2c6b74be6daac0f6
title: ProcessRefundCreditMemoErrorResponse Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/apex-reference/ns-processrefundcreditmemo/processrefundcreditmemoerrorresponse/apex-class-processrefundcreditmemo-processrefundcreditmemoerrorresponse.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-class-processrefundcreditmemo-processrefundcreditmemoerrorresponse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5723979bc374a31068dad4c26285e1b0052189f9f15b43a14331532b353ff8fc
products:
  - Revenue Cloud
---

# ProcessRefundCreditMemoErrorResponse Class

Contains details about an error that occurred when a refund was processed against a credit memo.

## Namespace

[ProcessRefundCreditMemo](https://developer.salesforce.com/docs/revenue/revenue-management/apex-namespace-processrefundcreditmemo.md)

- **[ProcessRefundCreditMemoErrorResponse Constructors](#processrefundcreditmemoerrorresponse-constructors)**


    Learn more about the constructors available with the ProcessRefundCreditMemoErrorResponse class.

- **[ProcessRefundCreditMemoErrorResponse Properties](#processrefundcreditmemoerrorresponse-properties)**


    Learn more about the properties available with the ProcessRefundCreditMemoErrorResponse class.

## ProcessRefundCreditMemoErrorResponse Constructors

Learn more about the constructors available with the ProcessRefundCreditMemoErrorResponse class.

The `ProcessRefundCreditMemoErrorResponse` class includes these constructors.

- **[ProcessRefundCreditMemoErrorResponse(errorCode, message)](#processrefundcreditmemoerrorresponseerrorcode-message)**


    Creates an instance of the ProcessRefundCreditMemoErrorResponse class with the specified error code and error message.

- **[ProcessRefundCreditMemoErrorResponse()](#processrefundcreditmemoerrorresponse)**


    Creates an instance of the ProcessRefundCreditMemoErrorResponse class with no property values set.

### `ProcessRefundCreditMemoErrorResponse(errorCode, message)`

Creates an instance of the ProcessRefundCreditMemoErrorResponse class with the specified error code and error message.

#### Signature

`public ProcessRefundCreditMemoErrorResponse(String errorCode, String message)`


#### Parameters

**_errorCode_**

Type: String

Code that identifies the type of error.

**_message_**

Type: String

Message that describes the reason for the error.

### `ProcessRefundCreditMemoErrorResponse()`

Creates an instance of the ProcessRefundCreditMemoErrorResponse class with no property values set.

#### Signature

`public ProcessRefundCreditMemoErrorResponse()`


## ProcessRefundCreditMemoErrorResponse Properties

Learn more about the properties available with the ProcessRefundCreditMemoErrorResponse class.

The `ProcessRefundCreditMemoErrorResponse` class includes these properties.

- **[errorCode](#errorcode)**


    Code that identifies the type of error.

- **[message](#message)**


    Message that describes the reason for the error.

### `errorCode`

Code that identifies the type of error.

#### Signature

`public String errorCode {get; set;}`


#### Property Value

Type: String

### `message`

Message that describes the reason for the error.

#### Signature

`public String message {get; set;}`


#### Property Value

Type: String
