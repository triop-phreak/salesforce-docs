---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 51567bf4e6a4cb7856127bf9782d33f492978f555b277b580f1f2408ad258abb
title: RecordAlert
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/record-alerts/sforce-api-objects-recordalert.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-recordalert.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8bef42cddd48e142f16f49d0cb973d5cc8e33fbc324990e6a87a790f08fe79a5
products:
  - Industry Solutions
---

# RecordAlert

Represents an alert message about a specific record and tracks the status and active period of the alert. This object is available in API version 54.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Description

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: A detailed description of the alert.

### EffectiveDate

- **Type**: dateTime
- **Properties**: Create, Filter, Sort, Update
- **Description**: The date and time that the alert was generated or became active.

### IsActive

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Whether the alert is still active (`true`) or has been dismissed (`false`).
- **Default value**: '`false`'

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last viewed this record. If this value is null, it’s possible that this record was referenced (LastReferencedDate) and not viewed.

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The name of the record alert.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: ID of the user who created the record alert.

  This is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Relationship Type**: Lookup
- **Refers To**: Group, User

### ParentId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The user, account, or contact associated with the alert.

  This is a polymorphic relationship field.

- **Relationship Name**: Parent
- **Relationship Type**: Lookup
- **Refers To**: Account, Case, Contact, DisputeConfig\_\_c, FinServ\_\_AccountAccountRelation\_\_c, FinServ\_\_Alert\_\_c, FinServ\_\_AssetsAndLiabilities\_\_c, FinServ\_\_B2CLeadCompanyNameConfig\_\_c, FinServ\_\_BillingStatement\_\_c, FinServ\_\_Card\_\_c, FinServ\_\_ChargesAndFees\_\_c, FinServ\_\_ContactContactRelation\_\_c, FinServ\_\_Education\_\_c, FinServ\_\_Employment\_\_c, FinServ\_\_FinancialAccountRole\_\_c, FinServ\_\_FinancialAccountTransaction\_\_c, FinServ\_\_FinancialAccount\_\_c, FinServ\_\_FinancialGoal\_\_c, FinServ\_\_FinancialHolding\_\_c, FinServ\_\_IdentificationDocument\_\_c, FinServ\_\_IndustriesAppConfig\_\_c, FinServ\_\_IndustriesSettings\_\_c, FinServ\_\_LifeEvent\_\_c, FinServ\_\_NextLastInteractionSettings\_\_c, FinServ\_\_PolicyPaymentMethod\_\_c, FinServ\_\_ReciprocalRole\_\_c, FinServ\_\_Record_Rollup_Configuration\_\_c, FinServ\_\_Revenue\_\_c, FinServ\_\_RollupByLookupConfig\_\_c, FinServ\_\_RollupByLookupFilterCriteria\_\_c, FinServ\_\_Securities\_\_c, FinServ\_\_UsePersonAccount\_\_c, FinServ\_\_WealthAppConfig\_\_c, FinServ\_\_individualExcludedFields\_\_c, FinancialTransactionDisputeInfo\_\_c, Lead, LoanApplicant, LoanApplicantEmployment, LoanApplicantIncome, LoanApplicationAsset, LoanApplicationFinancial, LoanApplicationLiability, LoanApplicationProperty, Opportunity, ResidentialLoanApplication, ServiceRequest\_\_c, TestCM\_\_c, User, Vehicle\_\_c, vlocity_lwc27\_\_CardFrameworkConfiguration\_\_c, vlocity_lwc27\_\_DRBatchQueue\_\_c, vlocity_lwc27\_\_DRBulkData\_\_c, vlocity_lwc27\_\_DREncryption\_\_c, vlocity_lwc27\_\_DRWorker\_\_c, vlocity_lwc27\_\_Interface_DRGeneric\_\_c, vlocity_lwc27\_\_TestResult\_\_c, vlocity_lwc27\_\_TriggerSetup\_\_c, vlocity_lwc27\_\_UISettings\_\_c, vlocity_lwc27\_\_VlocityDataPack\_\_c, vlocity_lwc27\_\_VlocityDocuSignTemplate\_\_c, vlocity_lwc27\_\_VlocityErrorLogEntry\_\_c, vlocity_lwc27\_\_VlocityScheduledJob\_\_c, vlocity_lwc27\_\_VlocityTrackingEntry\_\_c

### RecordAlertCategoryId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The category for the alert.

  This is a relationship field.

- **Relationship Name**: RecordAlertCategory
- **Relationship Type**: Lookup
- **Refers To**: RecordAlertCategory

### Severity

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: The severity of the alert, which can be pulled from the Record Alert Category or overridden.

  Possible Education Cloud values are:

  - `High`
  - `Low`
  - `Medium`
    Possible Financial Service Cloud values are:

  - `Error`
  - `Info`
  - `Minor`
  - `Warning`

### SnoozeUntilDate

- **Type**: dateTime
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The date the alert is delivered.

### SourceSystemIdentifier

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The unique identifier for the alert in an external system.

### Subject

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: A short description of the alert.

### ValidUntilDate

- **Type**: dateTime
- **Properties**: Create, Filter, Sort, Update
- **Description**: The date and time when the alert becomes invalid.

### WhatId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The record that the alert pertains to.

  This is a polymorphic relationship field.

- **Relationship Name**: What
- **Relationship Type**: Lookup
- **Refers To**: Account, Asset, BusinessMilestone, Case, Claim, Contact, Contract, DisputeConfig\_\_c, FinServ\_\_AccountAccountRelation\_\_c, FinServ\_\_Alert\_\_c, FinServ\_\_AssetsAndLiabilities\_\_c, FinServ\_\_B2CLeadCompanyNameConfig\_\_c, FinServ\_\_BillingStatement\_\_c, FinServ\_\_Card\_\_c, FinServ\_\_ChargesAndFees\_\_c, FinServ\_\_ContactContactRelation\_\_c, FinServ\_\_Education\_\_c, FinServ\_\_Employment\_\_c, FinServ\_\_FinancialAccountRole\_\_c, FinServ\_\_FinancialAccountTransaction\_\_c, FinServ\_\_FinancialAccount\_\_c, FinServ\_\_FinancialGoal\_\_c, FinServ\_\_FinancialHolding\_\_c, FinServ\_\_IdentificationDocument\_\_c, FinServ\_\_IndustriesAppConfig\_\_c, FinServ\_\_IndustriesSettings\_\_c, FinServ\_\_LifeEvent\_\_c, FinServ\_\_NextLastInteractionSettings\_\_c, FinServ\_\_PolicyPaymentMethod\_\_c, FinServ\_\_ReciprocalRole\_\_c, FinServ\_\_Record_Rollup_Configuration\_\_c, FinServ\_\_Revenue\_\_c, FinServ\_\_RollupByLookupConfig\_\_c, FinServ\_\_RollupByLookupFilterCriteria\_\_c, FinServ\_\_Securities\_\_c, FinServ\_\_UsePersonAccount\_\_c, FinServ\_\_WealthAppConfig\_\_c, FinServ\_\_individualExcludedFields\_\_c, FinancialTransactionDisputeInfo\_\_c, InsurancePolicy, InsurancePolicyCoverage, Lead, LoanApplicant, LoanApplicantEmployment, LoanApplicantIncome, LoanApplicationAsset, LoanApplicationFinancial, LoanApplicationLiability, LoanApplicationProperty, Opportunity, PersonLifeEvent, ResidentialLoanApplication, ServiceRequest\_\_c, TestCM\_\_c, Vehicle\_\_c, vlocity_lwc27\_\_CardFrameworkConfiguration\_\_c, vlocity_lwc27\_\_DRBatchQueue\_\_c, vlocity_lwc27\_\_DRBulkData\_\_c, vlocity_lwc27\_\_DREncryption\_\_c, vlocity_lwc27\_\_DRWorker\_\_c, vlocity_lwc27\_\_Interface_DRGeneric\_\_c, vlocity_lwc27\_\_TestResult\_\_c, vlocity_lwc27\_\_TriggerSetup\_\_c, vlocity_lwc27\_\_UISettings\_\_c, vlocity_lwc27\_\_VlocityDataPack\_\_c, vlocity_lwc27\_\_VlocityDocuSignTemplate\_\_c, vlocity_lwc27\_\_VlocityErrorLogEntry\_\_c, vlocity_lwc27\_\_VlocityScheduledJob\_\_c, vlocity_lwc27\_\_VlocityTrackingEntry\_\_c

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [RecordAlertChangeEvent](https://developer.salesforce.com/docs/industries/industries-common-dev/virtual-calls/api/objects/sforce-api-associated-objects-change-event.md)

  - : Change Event is available for the object.

- [RecordAlertFeed](https://developer.salesforce.com/docs/industries/industries-common-dev/virtual-calls/api/objects/sforce-api-associated-objects-feed.md)

  - : Feed tracking is available for the object.

- [RecordAlertHistory](https://developer.salesforce.com/docs/industries/industries-common-dev/virtual-calls/api/objects/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.

- [RecordAlertShare](https://developer.salesforce.com/docs/industries/industries-common-dev/virtual-calls/api/objects/sforce-api-associated-objects-share.md)

  - : Sharing is available for the object.
