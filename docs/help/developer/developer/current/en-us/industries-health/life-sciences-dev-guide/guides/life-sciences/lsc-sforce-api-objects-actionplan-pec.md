---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e4ed283d4e051c66ed2374399f4e9fd651c7a12d35a7e1aa5f359ea82043ee11
title: ActionPlan
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/lsc-sforce-api-objects-actionplan-pec.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/lsc-sforce-api-objects-actionplan-pec.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cf98e47771bab6944ea7ef2d4ad9e1c39e7bbbe2761673cfa3504189d553a88d
products:
  - Life Sciences
---

# ActionPlan

Standard and custom fields extend the standard ActionPlan object to represent an instance of the compliance program assigned to an account.

The ActionPlan object and its fields are used by the Key Account Management and the Provider Engagement Compliance feature areas. This topic only lists the fields used in Provider Engagement Compliance. To learn about the fields that are used in Key Account Management, see the ActionPlan object documentation in the Key Account Management section.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### SourceSystemIdentifier

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
-   **Description**: The identifier of the record in the source system

### SourceSystemName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The name of the system from which data is loaded into the object.

### StartedByType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Indicates how the provider engagement compliance is started.

### StatusCode

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the current status of the action plan.
-   **Possible values**:

    -   `Canceled`
    -   `Completed`
    -   `In Progress`
    -   `Not Started`
    -   `Restarted`

### TargetId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort
-   **Description**: Indicates the account the provider engagement compliance program is targeted for. This field is a polymorphic relationship field.
-   **Relationship Name**: Target
-   **Refers To**: Account, AccountPlanObjective, Applicant, ApplicationForm, ApplicationFormProduct, Asset, Benefit, BenefitAssignment, Budget, BusinessLicense, BusinessLicenseApplication, BusinessMilestone, CareBarrier, CarePgmEnrolleeWkOrdStep, CarePlan, Case, Claim, Contact, Contract, CustodyItem, FinancialGoal, GoalAssignment, HealthCondition, IndividualApplication, InsurancePolicy, InsurancePolicyCoverage, Lead, Opportunity, PartyProfile, PartyRelationshipGroup, PersonLifeEvent, PreliminaryApplicationRef, Program, ProgramEnrollment, PublicComplaint, RecordAlert, RegulatoryCodeViolation, RelatedListValidation__c, ResidentialLoanApplication, ViolationEnforcementAction, Visit, WorkOrder, WorkOrderLineItem, omnistudio__VlocityScheduledJob__c

### TargetReferenceRecordId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The reference record associated with the action plan.

    This field is a polymorphic relationship field.

-   **Relationship Name**: TargetReferenceRecord
-   **Refers To**: CareProgram, Visit

