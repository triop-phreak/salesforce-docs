---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 67f26610b03f212be78235493cb7a22a1db85e734c70b243396de03cd7f726ac
title: RevenueAsyncOperation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-revenueasyncoperation.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-revenueasyncoperation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 92737cc304c5a4ada8500b28b4d242834b6efdb438a3bf9560c1c4169d314c82
products:
  - Salesforce Platform
---
# RevenueAsyncOperation

Represents the status of an asynchronous process initiated by a REST request in Subscription Management.

For example, `asset-management/assets/collection/actions/initiate-amend-quantity` creates a RevenueAsyncOperation record when it initiates an asynchronous process. The ID of the record is returned in the REST response.

## Version

Introduced in API version 57.0.

This object is available in API versions 57.0 to 59.0. Use AsyncOperationTracker instead of RevenueSyncOperation in API version 59.0 and later.

## Supported Calls

`delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Fields

### AsyncOperationNumber

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** A unique identifier for this revenue async operation record.

### CorrelationIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 58.0
- **Description:** A unique identifier for the API request associated with this revenue async operation.

### ExpiresAt

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** The timestamp indicating when this record will be deleted.

### FailedJobItems

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 58.0
- **Description:** The number of items that weren’t successfully processed by the sync operation.

### FinishedAt

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** The timestamp indicating when the asynchronous process was completed.

### JobType

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** The REST request that initiated the asynchronous process.
- **Possible values:**
  - **ASMAdServerCheckAvailability** — ASMAdServerCheckAvailability
  - **ASMAdServerIntegration** — ASMAdServerIntegration
  - **ASMApplyMediaPlanTemplateJob** — ASMApplyMediaPlanTemplateJob
  - **ASMApplyTargetingTemplateJob** — ASMApplyTargetingTemplateJob
  - **ASMBulkEditLineItemDetail** — ASMBulkEditLineItemDetail
  - **ASMCalcLinearMediaSpotPrc** — ASMCalcLinearMediaSpotPrc
  - **ASMCreateAmendQuoteJob** — ASMCreateAmendQuoteJob
  - **ASMFileProcessorJob** — ASMFileProcessorJob
  - **ASMLinearSpotGenerationJob** — ASMLinearSpotGenerationJob
  - **ASMMediaPlanAsTemplate** — ASMMediaPlanAsTemplate
  - **ASMMediaPlanClone** — ASMMediaPlanClone
  - **ASMMediaPlanCopyJob** — ASMMediaPlanCopyJob
  - **AbandonedCart** — AbandonedCart
  - **AssetizationAsyncJob** — AssetizationAsyncJob
  - **AutomatedNegativeInvoiceLineConversion** — AutomatedNegativeInvoiceLineConversion
  - **AutomaticRefunds** — AutomaticRefunds
  - **CommerceVariationsUpsert** — CommerceVariationsUpsert
  - **ContextPersistence** — ContextPersistence
  - **CreateCPQContractsJob** — CreateCPQContractsJob
  - **CreditMemoRecovery** — CreditMemoRecovery
  - **DeltaCatalogSyndicationAsyncJob** — DeltaCatalogSyndicationAsyncJob
  - **FullCatalogSyndicationAsyncJob** — FullCatalogSyndicationAsyncJob
  - **InvoicedDocgenJob** — InvoicedDocgenJob
  - **InvoicedDocgenPostProcessJob** — InvoicedDocgenPostProcessJob
  - **InvoicedDocfenRetryJob** — InvoicedDocfenRetryJob
  - **InvoiceDraftToPosted** — InvoiceDraftToPosted
  - **InvoiceEstimatedTaxCallout** — InvoiceEstimatedTaxCallout
  - **LoadSalesRecipientData** — LoadSalesRecipientData
  - **MultisiteAutoQuote** — MultisiteAutoQuote
  - **PST Base Job - Top-Level** — PST Base Job - Top-Level — Top-Level`
  - **PSTConfig - Configuration** — PSTConfig - Configuration — Configuration`
  - **PSTPersist - Save** — PSTPersist - Save — Save`
  - **PSTPrice - Price** — PSTPrice - Price — Price`
  - **PearAmendQtyAssets** — PearAmendQtyAssets
  - **PearCancelAssets** — PearCancelAssets
  - **PearRenewAssets** — PearRenewAssets
  - **PersonalizationRecommender** — PersonalizationRecommender
  - **PlaceOrder** — PlaceOrder
  - **PlaceOrderPersistSync** — PlaceOrderPersistSync
  - **PlaceOrderPriceAsync** — PlaceOrderPriceAsync
  - **PlaceOrderTaxAsync** — PlaceOrderTaxAsync
  - **PostOrderCampaign** — PostOrderCampaign
  - **PlaceQuote** — PlaceQuote
  - **PlaceQuotePersistAndPriceSync** — PlaceQuotePersistAndPriceSync
  - **PlaceQuotePersistSync** — PlaceQuotePersistSync
  - **PlaceQuotePriceAsync** — PlaceQuotePriceAsync
  - **PlaceQuoteTaxAsync** — PlaceQuoteTaxAsync
  - **PriceRuleDeployment** — PriceRuleDeployment
  - **PriceSheetDeployJob** — PriceSheetDeployJob
  - **QuoteToOrderJob** — QuoteToOrderJob
  - **RuleLibraryDeployment** — RuleLibraryDeployment
  - **SmsDltTemplateIngestion** — SmsDltTemplateIngestion
  - **StandaloneBillingSchedulesCreation** — StandaloneBillingSchedulesCreation
  - **StatementOfAccountGeneration** — StatementOfAccountGeneration
  - **TestSerialMessageStepJob** — TestSerialMessageStepJob
  - **TransactionLineBom** — TransactionLineBom
  - **VoidCreditMemo** — VoidCreditMemo
  - **energyAgreementSetup** — energyAgreementSetup

### ParentOperationId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Reserved for future use.

This field is a relationship field.
- **Relationship name:** ParentOperation
- **Relationship type:** relationship
- **Refers to:** [RevenueAsyncOperation](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-revenueasyncoperation.html)

### ReferenceEntityId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Contains the ID of a record associated with the asynchronous request. For example, if the asynchronous request is associated with a credit memo, this field contains the ID of the credit memo.

This field is a polymorphic field.
- **Relationship name:** ReferenceEntity
- **Relationship type:** polymorphic
- **Refers to:** CommerceKnowledgeBase, [CreditMemo](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-creditmemo.html), DocGenerationBatchProcess, InsurancePolicyTransaction, [InvoiceBatchRun](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-invoicebatchrun.html), [Order](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-order.html), PriceSheetDefinition, [Product2](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-product2.html), [Quote](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-quote.html), [WebStore](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-webstore.html)

### StartedAt

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** The timestamp indicating when Salesforce started the asynchronous process.

### Status

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** The status of the asynchronous process.
- **Possible values:**
  - **Completed** — Completed
  - **CompletedWithFailures** — CompletedWithFailures
  - **Failure** — Failure
  - **InProgress** — InProgress
  - **Submitted** — Submitted

### SubmittedAt

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** The timestamp indicating when the asynchronous process was submitted by the REST request.

### SuccessfulJobItems

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 58.0
- **Description:** The number of items successfully processed by the sync operation.

### TotalJobItems

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 58.0
- **Description:** The total number of items processed by the sync operation, including both successfully processed items and failed items.

