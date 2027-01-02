---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a0171ad9a40193fdf385d8c1b61f0cf50ed5a7c41fa2f3b575804b70c7d9a998
title: ProcessRefundCreditMemoResponse Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/apex-reference/ns-processrefundcreditmemo/processrefundcreditmemoresponse/apex-class-processrefundcreditmemo-processrefundcreditmemoresponse.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-class-processrefundcreditmemo-processrefundcreditmemoresponse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fbfc0237dcf6cbaa568f5a341000f4068943f7df9db7fee1e5c6e911ca78630c
products:
  - Revenue Cloud
---

# ProcessRefundCreditMemoResponse Class

Contains the result of a refund that's processed against a posted credit memo, including the refund ID, the application records that the refund created, and any errors.

## Namespace

[ProcessRefundCreditMemo](https://developer.salesforce.com/docs/revenue/revenue-management/apex-namespace-processrefundcreditmemo.md)

## Usage

The Process Refund Credit Memo action returns this class in the `processRefundResponse` output parameter. See [Process Refund Credit Memo Action](https://developer.salesforce.com/docs/invocable-actions/actions-obj-process-refund-credit-memo.md).

- **[ProcessRefundCreditMemoResponse Constructors](#processrefundcreditmemoresponse-constructors)**


    Learn more about the constructors available with the ProcessRefundCreditMemoResponse class.

- **[ProcessRefundCreditMemoResponse Properties](#processrefundcreditmemoresponse-properties)**


    Learn more about the properties available with the ProcessRefundCreditMemoResponse class.

## ProcessRefundCreditMemoResponse Constructors

Learn more about the constructors available with the ProcessRefundCreditMemoResponse class.

The `ProcessRefundCreditMemoResponse` class includes these constructors.

- **[ProcessRefundCreditMemoResponse(success, errors, refundId, applications)](#processrefundcreditmemoresponsesuccess-errors-refundid-applications)**


    Creates an instance of the ProcessRefundCreditMemoResponse class with the specified refund result, errors, refund ID, and application records.

- **[ProcessRefundCreditMemoResponse()](#processrefundcreditmemoresponse)**


    Creates an instance of the ProcessRefundCreditMemoResponse class with no property values set.

### `ProcessRefundCreditMemoResponse(success, errors, refundId, applications)`

Creates an instance of the ProcessRefundCreditMemoResponse class with the specified refund result, errors, refund ID, and application records.

#### Signature

`public ProcessRefundCreditMemoResponse(Boolean success, List<ProcessRefundCreditMemo.ProcessRefundCreditMemoErrorResponse> errors, String refundId, List<ProcessRefundCreditMemo.ProcessRefundCreditMemoApplicationResponse> applications)`


#### Parameters

**_success_**

Type: Boolean

Indicates whether the refund was processed successfully (`true`) or not (`false`).

**_errors_**

Type: List\<[ProcessRefundCreditMemo.ProcessRefundCreditMemoErrorResponse](https://developer.salesforce.com/docs/revenue/revenue-management/processrefundcreditmemoerrorresponse/apex-class-processrefundcreditmemo-processrefundcreditmemoerrorresponse.md#processrefundcreditmemoerrorresponse-class)>

List of errors that occurred if the refund wasn't processed.

**_refundId_**

Type: String

ID of the refund record that's created.

**_applications_**

Type: List\<[ProcessRefundCreditMemo.ProcessRefundCreditMemoApplicationResponse](https://developer.salesforce.com/docs/revenue/revenue-management/processrefundcreditmemoapplicationresponse/apex-class-processrefundcreditmemo-processrefundcreditmemoapplicationresponse.md#processrefundcreditmemoapplicationresponse-class)>

List of application records that the refund created. For a header-level credit memo, the list contains one `CreditMemoRefund` record. For a line-level credit memo, the list contains one `CreditMemoLineRefund` record for each credit memo line that the refund is applied to.

### `ProcessRefundCreditMemoResponse()`

Creates an instance of the ProcessRefundCreditMemoResponse class with no property values set.

#### Signature

`public ProcessRefundCreditMemoResponse()`


## ProcessRefundCreditMemoResponse Properties

Learn more about the properties available with the ProcessRefundCreditMemoResponse class.

The `ProcessRefundCreditMemoResponse` class includes these properties.

- **[applications](#applications)**


    List of application records that the refund created. For a header-level credit memo, the list contains one `CreditMemoRefund` record. For a line-level credit memo, the list contains one `CreditMemoLineRefund` record for each credit memo line that the refund is applied to.

- **[errors](#errors)**


    List of errors that occurred if the refund wasn't processed.

- **[refundId](#refundid)**


    ID of the refund record that's created.

- **[success](#success)**


    Indicates whether the refund was processed successfully (`true`) or not (`false`).

### `applications`

List of application records that the refund created. For a header-level credit memo, the list contains one `CreditMemoRefund` record. For a line-level credit memo, the list contains one `CreditMemoLineRefund` record for each credit memo line that the refund is applied to.

#### Signature

`public List<ProcessRefundCreditMemo.ProcessRefundCreditMemoApplicationResponse> applications {get; set;}`


#### Property Value

Type: List\<[ProcessRefundCreditMemo.ProcessRefundCreditMemoApplicationResponse](https://developer.salesforce.com/docs/revenue/revenue-management/processrefundcreditmemoapplicationresponse/apex-class-processrefundcreditmemo-processrefundcreditmemoapplicationresponse.md#processrefundcreditmemoapplicationresponse-class)>

### `errors`

List of errors that occurred if the refund wasn't processed.

#### Signature

`public List<ProcessRefundCreditMemo.ProcessRefundCreditMemoErrorResponse> errors {get; set;}`


#### Property Value

Type: List\<[ProcessRefundCreditMemo.ProcessRefundCreditMemoErrorResponse](https://developer.salesforce.com/docs/revenue/revenue-management/processrefundcreditmemoerrorresponse/apex-class-processrefundcreditmemo-processrefundcreditmemoerrorresponse.md#processrefundcreditmemoerrorresponse-class)>

### `refundId`

ID of the refund record that's created.

#### Signature

`public String refundId {get; set;}`


#### Property Value

Type: String

### `success`

Indicates whether the refund was processed successfully (`true`) or not (`false`).

#### Signature

`public Boolean success {get; set;}`


#### Property Value

Type: Boolean
