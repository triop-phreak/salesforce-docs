---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c22d5de8bbb18b0eb30b277c190f5332c530916404a084f7527fc3368db2a713
title: RevenueTransactionErrorLog
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-revenuetransactionerrorlog.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-revenuetransactionerrorlog.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ac167382e2848b6f3053d978d8f97631c459b7cd8bbe71669543a5c54cfb6414
products:
  - Salesforce Platform
---
# RevenueTransactionErrorLog

Contains information about errors that occurred while processing a request. The error record persists until another error with the same category, primary record, and (optionally) related record occurs.

## Version

Introduced in API version 55.0.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- This object is available with Subscription Management and Billing (Revenue Cloud).
- For information about this object that's available with Billing (Revenue Cloud), including its special access rules, see the [Revenue Cloud Developer Guide](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-revenuetransactionerrorlog.md).

## Fields

### AsyncOperationTrackerId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 60.0
- **Description:** The ID of the async operation tracker record created by the request. Async operation tracker records contain information about the status of the asynchronous process initiated by the request.

This field is a relationship field.
- **Relationship name:** AsyncOperationTracker
- **Relationship type:** relationship
- **Refers to:** [AsyncOperationTracker](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-asyncoperationtracker.html)

### BillingScheduleGroupId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 64.0
- **Description:** The ID of the group related to the billing schedule with errors.

This field is a relationship field.
- **Relationship name:** BillingScheduleGroup
- **Relationship type:** relationship
- **Refers to:** [BillingScheduleGroup](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-billingschedulegroup.html)

### Category

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 54.0
- **Description:** Provides context about the source of error. For example, if an error occurs while processing an `/assets/collection/actions/initiate-cancellation` request, the category is `InitiateCancel`.

Valid values are:

- AutomatedNegativeInvoiceLineConversion
- AutomaticRefunds
- **Possible values:**
  - **ApplyAPI** — ApplyAPI
  - **ConvertNegativeInvoiceLineToCredit** — ConvertNegativeInvoiceLineToCredit — Available in API version 56.0 and later.
  - **Core Invoice Generation Failure** — Core Invoice Generation Failure
  - **CreditInvoiceAPI** — CreditInvoiceAPI
  - **CreditMemoRecoveryApi** — CreditMemoRecoveryApi — Available in API version 66.0 and later.
  - **CreditTaxIntegrationAPI** — CreditTaxIntegrationAPI
  - **BulkCurrencyConversion** — BulkCurrencyConversion — Available in API version 66.0 and later.
  - **InitiateAmendment** — InitiateAmendment — Available in API version 56.0 and later.
  - **InitiateCancel** — InitiateCancel
  - **InitiateRenewal** — InitiateRenewal
  - **InsufficientAccess** — InsufficientAccess — Insufficient Access to start invoice run.
  - **InvoiceBatchRun** — InvoiceBatchRun
  - **InvoiceBatchRunDebitConversion** — InvoiceBatchRunDebitConversion — Available in API version 66.0 and later.
  - **InvoiceBatchRunInvoiceGeneration** — InvoiceBatchRunInvoiceGeneration
  - **InvoiceBatchRunPostProcessor** — InvoiceBatchRunPostProcessor
  - **InvoiceBatchRunPreProcessor** — InvoiceBatchRunPreProcessor
  - **InvoiceBatchRunRecovery** — InvoiceBatchRunRecovery
  - **InvoiceBatchRunSelectionStep** — InvoiceBatchRunSelectionStep
  - **InvoiceBatchRunSplitInvoiceGeneration** — InvoiceBatchRunSplitInvoiceGeneration — Available in API version 66.0 and later.
  - **InvoiceBatchRunSummarizer** — InvoiceBatchRunSummarizer
  - **InvoiceBatchRunTaxProcessor** — InvoiceBatchRunTaxProcessor
  - **MaterialLineGeneration** — MaterialLineGeneration — Available in API version 58.0 and later.
  - **Invalid Tax API Input** — Invalid Tax API Input
  - **Invalid Tax Integration Input** — Invalid Tax Integration Input
  - **LoadSalesRecipientData** — LoadSalesRecipientData — Available in API version 66.0 and later.
  - **OrderTaxCalculationFailure** — OrderTaxCalculationFailure — Available in API version 61.0.
  - **OrderToAsset** — OrderToAsset
  - **OrderItemToAsset** — OrderItemToAsset — Available in API version 59.0 and later.
  - **OrderToBillingSchedule** — OrderToBillingSchedule
  - **PaymentSale** — PaymentSale
  - **PaymentScheduleGeneration** — PaymentScheduleGeneration — Available in API version 56.0 and later
  - **ProcessAutoQuote** — ProcessAutoQuote — Available in API version 66.0 and later.
  - **PstBaseStepFailure** — PstBaseStepFailure — Available in API version 66.0 and later.
  - **QuotePriceCalculationFailure** — QuotePriceCalculationFailure — Available in API version 61.0.
  - **QuoteTaxCalculationFailure** — QuoteTaxCalculationFailure — Available in API version 61.0.
  - **QuoteToOrder** — QuoteToOrder — Available in API version 56.0 and later.
  - **Post Tax API Failure** — Post Tax API Failure
  - **Post-Credit Tax Failure** — Post-Credit Tax Failure
  - **Pre-Credit Tax Failure** — Pre-Credit Tax Failure
  - **SetupEnergyAgreement** — SetupEnergyAgreement — Available in API version 66.0 and later.
  - **StandaloneCreditAPI** — StandaloneCreditAPI
  - **StatementOfAccountGeneration** — StatementOfAccountGeneration — Available in API version 66.0 and later.
  - **Tax API Failure** — Tax API Failure
  - **TransactionToContract** — TransactionToContract — Available in API version 59.0 and later.
  - **Unknown Failure** — Unknown Failure — Available in API version 56.0 and later.
  - **VoidCreditMemo** — VoidCreditMemo — Available in API version 66.0 and later.
  - **VoidPostedInvoiceAPI** — VoidPostedInvoiceAPI

### ConfiguratorErrorMessage

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Introduced:** API version 63.0
- **Description:** The text of the error message.

### ErrorCode

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The error code; for example, INVALID_INPUT.

### ErrorLogNumber

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** An auto-generated unique ID that identifies the error.

### ErrorMessage

- **Type:** textarea
- **Properties:** Create, Update
- **Description:** Contains information about the error and how to resolve it.

### PrimaryRecord2Id

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 62.0
- **Description:** The ID of the record that’s associated with this error. For example, if the error occurred while creating an invoice line from an order line, the primary2 ID is the ID of the order line.

This field is a polymorphic relationship field.
- **Relationship name:** PrimaryRecord2
- **Relationship type:** polymorphic
- **Refers to:** LegalEntyAccountingPeriod, [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html), [BillingSchedule](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-billingschedule.html), [InvoiceLine](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-invoiceline.html), InvoiceLineTax, [CreditMemoLine](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-creditmemoline.html), CreditMemoLineTax, CreditMemoLineInvoiceLine, [CreditMemoInvApplication](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-creditmemoinvapplication.html), DebitMemo, [PaymentLineInvoice](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-paymentlineinvoice.html), PaymentLineInvoiceLine, [Order](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-order.html), DebitMemoLine, InsurancePolicyTransaction, [RefundLinePayment](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-refundlinepayment.html), [WebCart](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-webcart.html), CreditMemoRefund, CreditMemoLineRefund

### PrimaryRecordId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the record that’s associated with this error. For example, if the error occurred while creating an invoice from an order, the primary ID is the ID of the order.

This field is a polymorphic relationship field.
- **Relationship name:** PrimaryRecord
- **Relationship type:** polymorphic
- **Refers to:** [Asset](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-asset.html), [AsyncOperationTracker](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-asyncoperationtracker.html), [BillingBatchScheduler](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-billingbatchscheduler.html), [BillingSchedule](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-billingschedule.html), [CardPaymentMethod](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-cardpaymentmethod.html), [CreditMemo](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-creditmemo.html), InvBatchDraftToPostedRun, [Invoice](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-invoice.html), [InvoiceBatchRun](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-invoicebatchrun.html), [InvoiceBatchRunRecovery](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-invoicebatchrunrecovery.html), [Order](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-order.html), [OrderItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-orderitem.html), [OrderItemSummary](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-orderitemsummary.html), [OrderSummary](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-ordersummary.html), [Payment](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-payment.html), PaymentBatchRun, [PaymentGateway](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-paymentgateway.html), PriceSheetDefinition, [Quote](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-quote.html), [Refund](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-refund.html), [RevenueAsyncOperation](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-revenueasyncoperation.html), RuleLibrary

### PrimaryTextRecord

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 63.0
- **Description:** The identifier of the primary record associated with the error log. For example, if the error occurred while creating an invoice from an order, the primary text Record ID is the ID of the order.

There are two other fields in the same entity, PrimaryRecord and PrimaryRecord2, that are polymorphic fields, so they’re limited to storing IDs from objects in their respective domains. Use this text field for all objects.

### RelatedRecord2Id

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 62.0
- **Description:** Optional. The ID of a record that can provide additional context about the error. For example, if `PrimaryRecord2Id` is the ID of an invoice line, this field could be the ID of an invoice line tax.

This field is a polymorphic relationship field.
- **Relationship name:** RelatedRecord2
- **Relationship type:** polymorphic
- **Refers to:** [CreditMemoLine](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-creditmemoline.html), CreditMemoLineInvoiceLine, CreditMemoLineTax, DebitMemo, [InvoiceLine](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-invoiceline.html), InvoiceLineTax, [Payment](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-payment.html), [Refund](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-refund.html), [PaymentLineInvoice](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-paymentlineinvoice.html), PaymentLineInvoiceLine, [RefundLinePayment](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-refundlinepayment.html), GeneralLedgerAcctAsgntRule, FileBasedDataImport, InsPolicyTransactionDetail, GeneralLedgerAccount, [CartItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-cartitem.html)

### RelatedRecordId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Optional. The ID of a record that can provide additional context about the error. For example, if `PrimaryRecordId` is the ID of an order, this field could be the ID of an order item.

This field is a polymorphic relationship field.
- **Relationship name:** RelatedRecord
- **Relationship type:** polymorphic
- **Refers to:** [Asset](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-asset.html), [BillingBatchScheduler](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-billingbatchscheduler.html), [BillingSchedule](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-billingschedule.html), [BillingScheduleGroup](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-billingschedulegroup.html), [CreditMemo](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-creditmemo.html), [CreditMemoLine](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-creditmemoline.html), InvBatchDraftToPostedRun, [Invoice](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-invoice.html), [InvoiceBatchRun](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-invoicebatchrun.html), [InvoiceLine](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-invoiceline.html), [OrderItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-orderitem.html), [OrderItemSummary](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-orderitemsummary.html), [Payment](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-payment.html), [PaymentSchedule](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-paymentschedule.html), [PaymentScheduleItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-paymentscheduleitem.html), PriceSheetEntry, [QuoteLineItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-quotelineitem.html), [Refund](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-refund.html)

### Request

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Introduced:** API version 63.0
- **Description:** Optional. A field providing additional information linking the error with the request.

### RequestIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Introduced:** API version 57.0
- **Description:** The unique ID returned by the request. Use this ID to identify the revenue transaction error log records for a specific request.

### Severity

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 63.0
- **Description:** The severity type for the error message.
- **Possible values:**
  - **Error** — Error
  - **Warning** — Warning

