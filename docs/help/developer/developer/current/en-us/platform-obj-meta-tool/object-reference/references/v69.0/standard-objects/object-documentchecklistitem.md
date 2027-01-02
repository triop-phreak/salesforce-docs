---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 587218e4c513894fcca75e1b55682cb6ee79ffec17710fa65e598d5955fd4fb1
title: DocumentChecklistItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-documentchecklistitem.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-documentchecklistitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a4547a354eb8b3c250ddeb732a85e5a81510eeb2808e1577c81e81bdc101b908
products:
  - Salesforce Platform
---

# DocumentChecklistItem

## Version

Introduced in API version 47.0.

## Supported Calls

`create()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`, `search()`, `update()`, `upsert()`

## Fields

### AccountId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Relationship name:** Account
- **Relationship type:** relationship
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html)

### Comments

- **Type:** textarea
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 59.0

### DocumentCategoryId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 59.0
- **Relationship name:** DocumentCategory
- **Relationship type:** relationship
- **Refers to:** DocumentCategory

### DocumentTypeId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Relationship name:** DocumentType
- **Relationship type:** relationship
- **Refers to:** DocumentType

### Instruction

- **Type:** textarea
- **Properties:** Create, Nillable, Update

### IsAccepted

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Default value:** false

### IsFrozen

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Default value:** false

### IsRequired

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort
- **Default value:** false

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the Document Checklist Item.

### ParentRecordId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Relationship name:** ParentRecord
- **Relationship type:** polymorphic
- **Refers to:** AcademicSession, AcademicTerm, AcademicTermEnrollment, AcademicYear, [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html), AccountAccountRelation, [AccountPlanObjective](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-accountplanobjective.html), [Address](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-address.html), Applicant, ApplicationDecision, ApplicationForm, ApplicationFormProduct, ApplicationRecommendation, ApplicationRecommender, ApplicationReview, ApplicationTimeline, AppraisalItem, Assessment, [Asset](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-asset.html), [AssetWarranty](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-assetwarranty.html), Benefit, BenefitAssignment, [Budget](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-budget.html), BudgetAllocation, BusinessLicenseApplication, BusinessMilestone, [Campaign](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-campaign.html), CareDiagnosis, CarePlan, CareProgramEnrollee, CareProgramSite, CareRequest, CareRequestDrug, CareRequestExtension, CareRequestItem, [Case](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-case.html), CaseEpisode, CaseProceeding, CaseProceedingResult, Claim, ClaimCoverage, ClaimCoveragePaymentDetail, ClaimItem, ClaimParticipant, ClinicalServiceRequest, CollectionPlan, ConstituentRole, [Contact](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contact.html), ContactContactRelation, ContactProfile, [Contract](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contract.html), [ContractLineItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contractlineitem.html), CourseOffering, CourseOfferingParticipant, CourseOfferingPtcpResult, CourseOfferingSchedule, CourseOfferingScheduleTmpl, CustomEntityDataTemplate, DisputeItemChargeback, EducationalInfoRequest, [Employee](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-employee.html), Examination, FinancialAccount, FinancialDeal, FinancialGoal, FundingAward, FundingAwardAmendment, FundingAwardRequirement, FundingDisbursement, FundingOpportunity, GeneratedWaste, GiftCommitment, GiftEntry, GiftTransaction, GoalAssignment, HealthCondition, IdentityDocument, IndividualApplication, InsurancePolicy, InsurancePolicyCoverage, [Lead](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-lead.html), LeadLineItem, LeadPreferredSeller, LearnerProgram, LearnerProgramRequirement, LearnerProgramRqmtProgress, Learning, LearningAchievement, LearningCourse, LearningFoundationItem, LearningOutcomeItem, LearningProgram, LearningProgramPlan, LearningProgramPlanRqmt, MedicationRequest, MeetingPlaybookStage, MemberPlan, [Opportunity](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunity.html), OpportunityPreferredSeller, PartyExpense, PartyFinancialAsset, PartyIncome, PartyProfile, PartyProfileAddress, PartyRelationshipGroup, PartyRoleRelation, PersonDisability, PersonEducation, PersonEmployment, PersonExamination, PersonLanguage, PersonLifeEvent, PreliminaryApplicationRef, [ProductWarrantyTerm](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productwarrantyterm.html), Program, ProgramEnrollment, ProgramTermApplnTimeline, [PublicComplaint](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-publiccomplaint.html), RebateClaim, Referral, RegulatoryCodeViolation, ResidentialLoanApplication, [SalesContractLine](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-salescontractline.html), Scope3CrbnFtprnt, [ServiceContract](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-servicecontract.html), ServiceProvider, StnryAssetCrbnFtprnt, StnryAssetEnrgyUse, StnryAssetEnvrSrc, StnryAssetWaterActvty, StnryAssetWaterFtprnt, Vehicle, ViolationEnforcementAction, Visit, [WarrantyTerm](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-warrantyterm.html), WasteFootprint, [WorkOrder](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workorder.html), [WorkOrderLineItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workorderlineitem.html)

### QualityCheckResult

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Introduced:** API version 67.0

### ReceivedDocumentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Relationship name:** ReceivedDocument
- **Relationship type:** relationship
- **Refers to:** ReceivedDocument

### Status

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Sort, Update

### TransformationInfo

- **Type:** textarea
- **Properties:** Nillable
- **Introduced:** API version 51.0

### UploadedById

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Relationship name:** UploadedBy
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### ValidatedById

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 59.0
- **Relationship name:** ValidatedBy
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### ValidationDateTime

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 59.0

### WhoId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Relationship name:** Who
- **Relationship type:** polymorphic
- **Refers to:** Applicant, [Contact](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contact.html), [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [DocumentChecklistItemHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [DocumentChecklistItemFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [DocumentChecklistItemChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 61.0.

