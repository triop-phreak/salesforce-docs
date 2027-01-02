---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6bb5b3e93c4e13bced429105b81a6a3b0382807d08d6fda4a1799d8f63451fd6
title: ProcessRefundCreditMemoApplicationResponse Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/apex-reference/ns-processrefundcreditmemo/processrefundcreditmemoapplicationresponse/apex-class-processrefundcreditmemo-processrefundcreditmemoapplicationresponse.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-class-processrefundcreditmemo-processrefundcreditmemoapplicationresponse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e29b7502e8d15e9a97f9cf5867d7bce8fdeee9d1e860e4951d373c109f32d76d
products:
  - Revenue Cloud
---

# ProcessRefundCreditMemoApplicationResponse Class

Contains details about an application record that links a refund to a credit memo or a credit memo line.

## Namespace

[ProcessRefundCreditMemo](https://developer.salesforce.com/docs/revenue/revenue-management/apex-namespace-processrefundcreditmemo.md)

- **[ProcessRefundCreditMemoApplicationResponse Constructors](#processrefundcreditmemoapplicationresponse-constructors)**


    Learn more about the constructors available with the ProcessRefundCreditMemoApplicationResponse class.

- **[ProcessRefundCreditMemoApplicationResponse Properties](#processrefundcreditmemoapplicationresponse-properties)**


    Learn more about the properties available with the ProcessRefundCreditMemoApplicationResponse class.

## ProcessRefundCreditMemoApplicationResponse Constructors

Learn more about the constructors available with the ProcessRefundCreditMemoApplicationResponse class.

The `ProcessRefundCreditMemoApplicationResponse` class includes these constructors.

- **[ProcessRefundCreditMemoApplicationResponse(applicationId, appliedToId)](#processrefundcreditmemoapplicationresponseapplicationid-appliedtoid)**


    Creates an instance of the ProcessRefundCreditMemoApplicationResponse class with the specified application record ID and the ID of the record that the refund is applied to.

- **[ProcessRefundCreditMemoApplicationResponse()](#processrefundcreditmemoapplicationresponse)**


    Creates an instance of the ProcessRefundCreditMemoApplicationResponse class with no property values set.

### `ProcessRefundCreditMemoApplicationResponse(applicationId, appliedToId)`

Creates an instance of the ProcessRefundCreditMemoApplicationResponse class with the specified application record ID and the ID of the record that the refund is applied to.

#### Signature

`public ProcessRefundCreditMemoApplicationResponse(String applicationId, String appliedToId)`


#### Parameters

**_applicationId_**

Type: String

ID of the application record that links the refund to the credit memo. The application record is a `CreditMemoRefund` record or a `CreditMemoLineRefund` record.

**_appliedToId_**

Type: String

ID of the credit memo or the credit memo line that the refund is applied to.

### `ProcessRefundCreditMemoApplicationResponse()`

Creates an instance of the ProcessRefundCreditMemoApplicationResponse class with no property values set.

#### Signature

`public ProcessRefundCreditMemoApplicationResponse()`


## ProcessRefundCreditMemoApplicationResponse Properties

Learn more about the properties available with the ProcessRefundCreditMemoApplicationResponse class.

The `ProcessRefundCreditMemoApplicationResponse` class includes these properties.

- **[applicationId](#applicationid)**


    ID of the application record that links the refund to the credit memo. The application record is a `CreditMemoRefund` record or a `CreditMemoLineRefund` record.

- **[appliedToId](#appliedtoid)**


    ID of the credit memo or the credit memo line that the refund is applied to.

### `applicationId`

ID of the application record that links the refund to the credit memo. The application record is a `CreditMemoRefund` record or a `CreditMemoLineRefund` record.

#### Signature

`public String applicationId {get; set;}`


#### Property Value

Type: String

### `appliedToId`

ID of the credit memo or the credit memo line that the refund is applied to.

#### Signature

`public String appliedToId {get; set;}`


#### Property Value

Type: String
