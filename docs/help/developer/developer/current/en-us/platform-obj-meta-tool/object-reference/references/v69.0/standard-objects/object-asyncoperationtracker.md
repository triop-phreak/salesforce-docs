---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 56417384f8c14916d0040a2fd6019ea4142d55f50c0a65dfcf8be378dfdd4a08
title: AsyncOperationTracker
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-asyncoperationtracker.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-asyncoperationtracker.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c1a6381aeba04152d8cd84b9693ea76a3fb580b8cc8acaec3fe3e3ffaefbcae8
products:
  - Salesforce Platform
---

# AsyncOperationTracker

Represents the status of an asynchronous request initiated from the Quote, Order, and CreditMemo objects.

## Version

Introduced in API version 59.0.

## Supported Calls

`delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Fields

### AsyncOperationNumber

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** A string that identifies the operation tracked in AsyncOperationTracker.

### CorrelationIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** A string that identifies an operation across services.

### ExpiresAt

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** The timestamp indicating when this record will be deleted.

### FailedJobItems

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of items within the job that have failed.

### FinishedAt

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** The timestamp indicating when the asynchronous process completed.

### JobType

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** The type of job.
- **Possible values:**
  - **ASMAdServerCheckAvailability** — ASMAdServerCheckAvailability
  - **ASMAdServerIntegration** — ASMAdServerIntegration
  - **ASMAddRelatedEntityToAQL** — ASMAddRelatedEntityToAQL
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
  - **CreditMemoDraftToPosted** — CreditMemoDraftToPosted
  - **CreditMemoRecovery** — CreditMemoRecovery
  - **DeltaCatalogSyndicationAsyncJob** — DeltaCatalogSyndicationAsyncJob
  - **energyAgreementSetup** — energyAgreementSetup
  - **FullCatalogSyndicationAsyncJob** — FullCatalogSyndicationAsyncJob
  - **InvoiceBatchRunEmailJob** — InvoiceBatchRunEmailJob
  - **InvoiceDocgenJob** — InvoiceDocgenJob
  - **InvoiceDocgenPostProcessJob** — InvoiceDocgenPostProcessJob
  - **InvoiceDocgenRetryJob** — InvoiceDocgenRetryJob
  - **InvoiceDraftToPosted** — InvoiceDraftToPosted
  - **InvoiceEstimatedTaxCallout** — InvoiceEstimatedTaxCallout
  - **LoadSalesRecipientData** — LoadSalesRecipientData
  - **MultisiteAutoQuote** — MultisiteAutoQuote
  - **PearAmendQtyAssets** — PearAmendQtyAssets — Initiate Amend Quantity
  - **PearCancelAssets** — PearCancelAssets — Initiate Cancellation
  - **PearRenewAssets** — PearRenewAssets — Initiate Renewal
  - **PersonalizationRecommender** — PersonalizationRecommender
  - **PlaceOrder** — PlaceOrder
  - **PlaceOrderPersistSync** — PlaceOrderPersistSync
  - **PlaceOrderPriceAsync** — PlaceOrderPriceAsync
  - **PlaceOrderTaxAsync** — PlaceOrderTaxAsync
  - **PlaceQuote** — PlaceQuote
  - **PlaceQuotePersistAndPriceSync** — PlaceQuotePersistAndPriceSync
  - **PlaceQuotePersistSync** — PlaceQuotePersistSync
  - **PlaceQuotePriceAsync** — PlaceQuotePriceAsync
  - **PlaceQuoteTaxAsync** — PlaceQuoteTaxAsync
  - **PostOrderCampaign** — PostOrderCampaign
  - **PreprocessOrder** — PreprocessOrder
  - **PriceRuleDeployment** — PriceRuleDeployment
  - **PriceSheetDeployJob** — PriceSheetDeployJob
  - **PSTBaseJob** — PSTBaseJob — Top-Level. This field is available in API version 66.0 and later.
  - **PSTConfig** — PSTConfig — Configuration. This field is available in API version 66.0 and later.
  - **PSTPersist** — PSTPersist — Save. This field is available in API version 66.0 and later.
  - **PSTPrice** — PSTPrice
  - **QuoteToOrderJob** — QuoteToOrderJob
  - **RuleLibraryDeployment** — RuleLibraryDeployment
  - **SmsDltTemplateIngestion** — SmsDltTemplateIngestion
  - **StandaloneBillingSchedulesCreation** — StandaloneBillingSchedulesCreation
  - **StatementOfAccountGeneration** — StatementOfAccountGeneration
  - **StoreRetrieveSyncJob** — StoreRetrieveSyncJob
  - **TestSerialMessageStepJob** — TestSerialMessageStepJob
  - **TransactionLineBom** — TransactionLineBom — Create Material Lines
  - **VoidCreditMemo** — VoidCreditMemo

### ParentOperationId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** This field is a relationship field.
- **Relationship name:** ParentOperation
- **Relationship type:** relationship
- **Refers to:** [AsyncOperationTracker](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-asyncoperationtracker.html)

### ReferenceEntityId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Contains the ID of a record associated with the asynchronous request. For example, if the asynchronous request is associated with a credit memo, this field contains the ID of the credit memo.

This field is a polymorphic relationship field.
- **Relationship name:** ReferenceEntity
- **Relationship type:** polymorphic
- **Refers to:** CommerceKnowledgeBase, [CreditMemo](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-creditmemo.html), DocGenerationBatchProcess, InsurancePolicyTransaction, [InvoiceBatchRun](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-invoicebatchrun.html), [Order](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-order.html), PriceSheetDefinition, [Product2](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-product2.html), [Quote](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-quote.html), [WebStore](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-webstore.html)

### Request

- **Type:** textarea
- **Properties:** Nillable
- **Introduced:** API version 66.0
- **Description:** The payload required to process the async request that’s populated by internal Salesforce services that use the async framework.

### Response

- **Type:** textarea
- **Properties:** Nillable
- **Introduced:** API version 66.0
- **Description:** Stores the response for each step in the async flow, used in the next steps of the flow until its completion.

### SequenceNumber

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 62.0
- **Description:** The sequence number associated with each step of a multiple step job, to define the execution order for the async job flow.

### StartedAt

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** The timestamp indicating when Salesforce started the asynchronous process.

### Status

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** The status of the asynchronous request.
- **Possible values:**
  - **Completed** — Completed
  - **CompletedWithFailures** — CompletedWithFailures
  - **Failure** — Failure
  - **InProgress** — InProgress
  - **Submitted** — Submitted

### StepName

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 66.0
- **Description:** Possible values are: ASMAdServerCheckAvailability . ASMAdServerIntegration . This field is available in API version 66.0 and later. ASMAddRelatedEntityToAQL . This field is available in API version 66.0 and later. ASMApplyMediaPlanTemplateJob . This field is available in API version 66.0 and later. ASMApplyTargetingTemplateJob . This field is available in API version 66.0 and later. ASMBulkEditLineItemDetail . This field is available in API version 67.0 and later. ASMCalcLinearMediaSpotPrc . This field is available in API version 66.0 and later. ASMCreateAmendQuoteJob . This field is available in API version 66.0 and later. ASMFileProcessorJob ASMLinearSpotGenerationJob . This field is available in API version 67.0 and later. ASMMediaPlanAsTemplate . This field is available in API version 66.0 and later. ASMMediaPlanClone . This field is available in API version 66.0 and later. ASMMediaPlanCopyJob . This field is available in API version 66.0 and later. AbandonedCart . This field is available in API version 67.0 and later. AssetizationAsyncJob AutomatedNegativeInvoiceLineConversion AutomaticRefunds CommerceVariationsUpsert ContextPersistence CreateCPQContractsJob CreditMemoDraftToPosted . This field is available in API version 66.0 and later. CreditMemoRecovery . This field is available in API version 66.0 and later. DeltaCatalogSyndicationAsyncJob energyAgreementSetup . This field is available in API version 66.0 and later. FullCatalogSyndicationAsyncJob InvoiceBatchRunEmailJob . This field is available in API version 66.0 and later. InvoiceDocgenJob InvoiceDocgenPostProcessJob InvoiceDocgenRetryJob InvoiceDraftToPosted InvoiceEstimatedTaxCallout . This field is available in API version 66.0 and later. LoadSalesRecipientData . This field is available in API version 66.0 and later. MultisiteAutoQuote . This field is available in API version 66.0 and later. PearAmendQtyAssets —Initiate Amend Quantity PearCancelAssets —Initiate Cancellation PearRenewAssets —Initiate Renewal PersonalizationRecommender . This field is available in API version 67.0 and later. PlaceOrder PlaceOrderPersistSync PlaceOrderPriceAsync PlaceOrderTaxAsync PlaceQuote PlaceQuotePersistAndPriceSync PlaceQuotePersistSync PlaceQuotePriceAsync PlaceQuoteTaxAsync PostOrderCampaign . This field is available in API version 67.0 and later. PreprocessOrder . This field is available in API version 66.0 and later. PriceRuleDeployment PriceSheetDeployJob PSTBaseJob —Top-Level. This field is available in API version 66.0 and later. PSTCommonSyncStep PSTConfig . This field is available in API version 66.0 and later. PSTConfigAndPersist . This field is available in API version 66.0 and later. PSTOrderTaxAsync . This field is available in API version 66.0 and later. PSTPersist —Save. This field is available in API version 66.0 and later. PSTPrice . This field is available in API version 66.0 and later. PSTPriceAndPersist . This field is available in API version 66.0 and later. PSTQuoteTaxAsync . This field is available in API version 66.0 and later. QuoteToOrderJob RuleLibraryDeployment SmsDltTemplateIngestion . This field is available in API version 66.0 and later. StandaloneBillingSchedulesCreation . This field is available in API version 66.0 and later. StatementOfAccountGeneration . This field is available in API version 66.0 and later. StoreRetrieveSyncJob . This field is available in API version 66.0 and later. TestSerialMessageStepJob . This field is available in API version 66.0 and later. TransactionLineBom —Create Material Lines VoidCreditMemo
- **Possible values:**
  - **ASMAdServerCheckAvailability** — ASMAdServerCheckAvailability
  - **ASMAdServerIntegration** — ASMAdServerIntegration
  - **ASMAddRelatedEntityToAQL** — ASMAddRelatedEntityToAQL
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
  - **CreditMemoDraftToPosted** — CreditMemoDraftToPosted
  - **CreditMemoRecovery** — CreditMemoRecovery
  - **DeltaCatalogSyndicationAsyncJob** — DeltaCatalogSyndicationAsyncJob
  - **energyAgreementSetup** — energyAgreementSetup
  - **FullCatalogSyndicationAsyncJob** — FullCatalogSyndicationAsyncJob
  - **InvoiceBatchRunEmailJob** — InvoiceBatchRunEmailJob
  - **InvoiceDocgenJob** — InvoiceDocgenJob
  - **InvoiceDocgenPostProcessJob** — InvoiceDocgenPostProcessJob
  - **InvoiceDocgenRetryJob** — InvoiceDocgenRetryJob
  - **InvoiceDraftToPosted** — InvoiceDraftToPosted
  - **InvoiceEstimatedTaxCallout** — InvoiceEstimatedTaxCallout
  - **LoadSalesRecipientData** — LoadSalesRecipientData
  - **MultisiteAutoQuote** — MultisiteAutoQuote
  - **PearAmendQtyAssets** — PearAmendQtyAssets — Initiate Amend Quantity
  - **PearCancelAssets** — PearCancelAssets — Initiate Cancellation
  - **PearRenewAssets** — PearRenewAssets — Initiate Renewal
  - **PersonalizationRecommender** — PersonalizationRecommender
  - **PlaceOrder** — PlaceOrder
  - **PlaceOrderPersistSync** — PlaceOrderPersistSync
  - **PlaceOrderPriceAsync** — PlaceOrderPriceAsync
  - **PlaceOrderTaxAsync** — PlaceOrderTaxAsync
  - **PlaceQuote** — PlaceQuote
  - **PlaceQuotePersistAndPriceSync** — PlaceQuotePersistAndPriceSync
  - **PlaceQuotePersistSync** — PlaceQuotePersistSync
  - **PlaceQuotePriceAsync** — PlaceQuotePriceAsync
  - **PlaceQuoteTaxAsync** — PlaceQuoteTaxAsync
  - **PostOrderCampaign** — PostOrderCampaign
  - **PreprocessOrder** — PreprocessOrder
  - **PriceRuleDeployment** — PriceRuleDeployment
  - **PriceSheetDeployJob** — PriceSheetDeployJob
  - **PSTBaseJob** — PSTBaseJob — Top-Level. This field is available in API version 66.0 and later.
  - **PSTCommonSyncStep** — PSTCommonSyncStep
  - **PSTConfig** — PSTConfig
  - **PSTConfigAndPersist** — PSTConfigAndPersist
  - **PSTOrderTaxAsync** — PSTOrderTaxAsync
  - **PSTPersist** — PSTPersist — Save. This field is available in API version 66.0 and later.
  - **PSTPrice** — PSTPrice
  - **PSTPriceAndPersist** — PSTPriceAndPersist
  - **PSTQuoteTaxAsync** — PSTQuoteTaxAsync
  - **QuoteToOrderJob** — QuoteToOrderJob
  - **RuleLibraryDeployment** — RuleLibraryDeployment
  - **SmsDltTemplateIngestion** — SmsDltTemplateIngestion
  - **StandaloneBillingSchedulesCreation** — StandaloneBillingSchedulesCreation
  - **StatementOfAccountGeneration** — StatementOfAccountGeneration
  - **StoreRetrieveSyncJob** — StoreRetrieveSyncJob
  - **TestSerialMessageStepJob** — TestSerialMessageStepJob
  - **TransactionLineBom** — TransactionLineBom — Create Material Lines
  - **VoidCreditMemo** — VoidCreditMemo

### SubmittedAt

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** The timestamp indicating when the asynchronous process was submitted by the REST request.

### SuccessfulJobItems

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of successful items in this job.

### TotalJobItems

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Total number of items in this job.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [AsyncOperationTrackerOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [AsyncOperationTrackerShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

