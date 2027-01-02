---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5dd541b35454c0d289155637c86f29e6320df972ea52b7e4792c2da14e88a60e
title: RecordAlert
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/lsc-sforce-api-objects-recordalert.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/lsc-sforce-api-objects-recordalert.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 10005989a72ae444ee20a9015f9f27314d98472f8a7c4331f9dd8c009b9553ed
products:
  - Life Sciences
---

# RecordAlert

Represents an alert message about a specific record and tracks the status and active period of the alert. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AdditionalMessage

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: The additional details of the message that are communicated in the alert. This field contains information such as the tag, alert action, URL, or color.

### Description

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The detailed description of the alert.

### EffectiveDate

- **Type**: dateTime
- **Properties**: Create, Filter, Sort, Update
- **Description**: The date and time that the alert was generated or became active.

### IsActive

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the alert is still active (true) or has been dismissed (false).
- **Default value**: `false`

### IsSilent

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the alert is silent or not.
- **Default value**: `false`

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last viewed this record or list view.

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The name of the record alert.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: The ID of the owner of the record alert.

  This field is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Refers To**: Group, User

### ParentId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The user, account, or contact associated with the alert.

  This field is a polymorphic relationship field.

- **Relationship Name**: Parent
- **Refers To**: Account, ApplicationForm, Asset, BenefitAssignment, BenefitDisbursement, BenefitManagementRecertification\_\_c, BusinessMilestone, Case, Claim, Contact, Contract, GoalAssignment, IndividualApplication, InsurancePolicy, InsurancePolicyCoverage, Lead, LoanApplicant, LoanApplicantEmployment, LoanApplicantIncome, LoanApplicationAsset, LoanApplicationFinancial, LoanApplicationLiability, LoanApplicationProperty, Opportunity, PersonLifeEvent, ResidentialLoanApplication, User, lsc4ce\_\_Foo\_\_c, omnistudio\_\_CardFrameworkConfiguration\_\_c, omnistudio\_\_DRBatchQueue\_\_c, omnistudio\_\_DRBulkData\_\_c, omnistudio\_\_DREncryption\_\_c, omnistudio\_\_DRWorker\_\_c, omnistudio\_\_Interface_DRGeneric\_\_c, omnistudio\_\_TestResult\_\_c, omnistudio\_\_TriggerSetup\_\_c, omnistudio\_\_UISettings\_\_c, omnistudio\_\_VlocityDataPack\_\_c, omnistudio\_\_VlocityDocuSignTemplate\_\_c, omnistudio\_\_VlocityErrorLogEntry\_\_c, omnistudio\_\_VlocityScheduledJob\_\_c, omnistudio\_\_VlocityTrackingEntry\_\_c

### RecordAlertCategoryId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The category for the alert.

  This field is a relationship field.

- **Relationship Name**: RecordAlertCategory
- **Refers To**: RecordAlertCategory

### Severity

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The severity of the alert.
- **Possible values**:

  - `Error`
  - `Info`
  - `Warning`

### SnoozeUntilDate

- **Type**: dateTime
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The date until which the alert is snoozed.

### SourceSystemIdentifier

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description**: The identifier of the record in the source system.

### Subject

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The subject of the alert.

### Type

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: Specifies the alert type.
- **Possible values**:

  - `GuidedAction`
  - `Notification`
  - `Recommendation`

### ValidUntilDate

- **Type**: dateTime
- **Properties**: Create, Filter, Sort, Update
- **Description**: The date and time when the alert becomes invalid.

### WhatId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The record that the alert pertains to.

  This field is a polymorphic relationship field.

- **Relationship Name**: What
- **Refers To**: Account, AccountPlan, AccountPlanObjective, ActionPlan, ApplicationForm, ApplicationFormProduct, AssessmentTask, Asset, BenefitAssignment, BenefitDisbursement, BenefitManagementRecertification\_\_c, BusinessMilestone, Case, Claim, Contact, Contract, Event, GoalAssignment, IndividualApplication, InsurancePolicy, InsurancePolicyCoverage, Lead, LifeScienceEmail, LoanApplicant, LoanApplicantEmployment, LoanApplicantIncome, LoanApplicationAsset, LoanApplicationFinancial, LoanApplicationLiability, LoanApplicationProperty, MedicalInsight, OmniScriptSavedSession, Opportunity, Order, PartyRelationshipGroup, PersonLifeEvent, Presentation, ResidentialLoanApplication, User, Visit, lsc4ce\_\_Foo\_\_c, omnistudio\_\_CardFrameworkConfiguration\_\_c, omnistudio\_\_DRBatchQueue\_\_c, omnistudio\_\_DRBulkData\_\_c, omnistudio\_\_DREncryption\_\_c, omnistudio\_\_DRWorker\_\_c, omnistudio\_\_Interface_DRGeneric\_\_c, omnistudio\_\_TestResult\_\_c, omnistudio\_\_TriggerSetup\_\_c, omnistudio\_\_UISettings\_\_c, omnistudio\_\_VlocityDataPack\_\_c, omnistudio\_\_VlocityDocuSignTemplate\_\_c, omnistudio\_\_VlocityErrorLogEntry\_\_c, omnistudio\_\_VlocityScheduledJob\_\_c, omnistudio\_\_VlocityTrackingEntry\_\_c

