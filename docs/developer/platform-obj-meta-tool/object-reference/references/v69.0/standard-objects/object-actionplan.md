---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7b0ff9f6d755936e7c9ba9899ee17535e92ed203c21204dc57569b8bf9e73354
title: ActionPlan
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-actionplan.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-actionplan.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e68c3d2f51bd3915a35c14044a91137ec4125b78d2a86ed00b528b2a64aa45b7
products:
  - Salesforce Platform
---

# ActionPlan

## Version

Introduced in API version 41.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ActionPlanState

- **Type:** picklist
- **Properties:** Create, Filter, Group, Sort, Update

### ActionPlanTemplateVersionId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Relationship name:** ActionPlanTemplateVersion
- **Relationship type:** relationship
- **Refers to:** [ActionPlanTemplateVersion](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-actionplantemplateversion.html)

### ActionPlanType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort

### ActualEndDate

- **Type:** date
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 56.0

### ActualStartDate

- **Type:** date
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 56.0

### EndDate

- **Type:** date
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 56.0

### IsUsingHolidayHours

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 43.0

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the ActionPlan.

### RecordCreationType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 55.0

### RecurringScheduleId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Relationship name:** RecurringSchedule
- **Relationship type:** relationship
- **Refers to:** RecurrenceSchedule

### ScheduleFrequency

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 55.0

### ShouldAllowOverride

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 57.0
- **Default value:** false

### StartDate

- **Type:** date
- **Properties:** Create, Defaulted on create, Filter, Group, Sort

### StatusCode

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 56.0

### TargetId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Relationship name:** Target
- **Relationship type:** polymorphic
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html), [AccountPlanObjective](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-accountplanobjective.html), Applicant, ApplicationDecision, ApplicationForm, ApplicationFormEvaluation, ApplicationFormProduct, ApplicationReview, AppraisalItem, Assessment, [Asset](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-asset.html), AssetAccountParticipant, AssetContactParticipant, AssetMilestone, Benefit, BenefitAssignment, [Budget](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-budget.html), BudgetAllocation, BusinessLicense, BusinessLicenseApplication, BusinessMilestone, [Campaign](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-campaign.html), CareBarrier, CareGap, CarePgmEnrolleeWkOrdStep, CarePlan, [Case](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-case.html), CaseEpisode, CaseProceeding, CaseProceedingResult, [ChangeRequest](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-changerequest.html), Claim, ClinicalServiceRequest, CollectionPlan, ComplianceIssue, [Contact](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contact.html), [Contract](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contract.html), CustodyItem, CustomEntityDataTemplate, Dispute, DisputeItem, FinancialAccount, FinancialDeal, FinancialGoal, Fleet, FundingAward, FundingAwardAmendment, FundingAwardRequirement, FundingDisbursement, FundingOpportunity, GoalAssignment, HealthCondition, [Incident](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-incident.html), IndividualApplication, InsurancePolicy, InsurancePolicyCoverage, [Lead](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-lead.html), MeetingPlaybookStage, [Opportunity](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunity.html), PartyProfile, PartyRelationshipGroup, PersonLifeEvent, PreliminaryApplicationRef, [Problem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-problem.html), Program, ProgramEnrollment, ProgramInitiative, [PublicComplaint](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-publiccomplaint.html), RecordAlert, Referral, RegulatoryCodeViolation, Release, ResidentialLoanApplication, Risk, [ServiceRequest](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-servicerequest.html), Vehicle, VettingEvaluation, ViolationEnforcementAction, Visit, [WorkOrder](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workorder.html), [WorkOrderLineItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workorderlineitem.html)

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [ActionPlanFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [ActionPlanChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 63.0.

