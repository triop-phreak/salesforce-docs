---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0e93013b060b91044689ed9340eca95fe3a5b9f2c3ad7c3e7d227fb559143972
title: DigitalVerification
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-digitalverification.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-digitalverification.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f458f62518d1331322189b330c3b4c34736620dfad613db09b31bc662755f284
products:
  - Life Sciences
---

# DigitalVerification

Stores information about the verification of a related record. This object is available in API version 60.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Comment

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: Stores additional comments about the verification.

### DesignatedVerifierId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The user or user group who can provide verification for a parent reference record.

    This field is a polymorphic relationship field.

-   **Relationship Name**: DesignatedVerifier
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### DigitalVerificationSetupDetailId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The details associated with the digital verification setup record.

    This field is a relationship field.

-   **Relationship Name**: DigitalVerificationSetupDetail
-   **Relationship Type**: Lookup
-   **Refers To**: DigitalVerfSetupDetail

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed a record indirectly; for example, through a list view or related record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record. If this value is null, it’s possible that this record was referenced (LastReferencedDate) and not viewed.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the digital verification record.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: ID of the owner of this object.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### ParentReferenceRecordId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The parent reference record that is verified.

    This field is a polymorphic relationship field.

-   **Relationship Name**: ParentReferenceRecord
-   **Relationship Type**: Lookup
-   **Refers To**: ClinicalTrial__c, CustodyChainEntry, DemoObject__c, HC24__AccountAccountRelation__c, HC24__CandidatePatient__c, HC24__CardView_Dropdown__c, HC24__CarePlanGoal__c, HC24__CarePlanProblem__c, HC24__CarePlanTemplateGoal__c, HC24__CarePlanTemplateProblem__c, HC24__CarePlanTemplateTask__c, HC24__CarePlanTemplate__c, HC24__CareProgramPlanTemplate__c, HC24__Clinical_Assessment_Response__c, HC24__CommunityProfileName__c, HC24__ConditionToHCCCodeMapping__c, HC24__ContactContactRelation__c, HC24__CrossObjectRelationship__c, HC24__CustomFieldSets__c, HC24__CustomLabelConfig__c, HC24__EHRProcedurePerformer__c, HC24__EHRProcedureRequest__c, HC24__EHRProcedure__c, HC24__EhrAllergyIntolerance__c, HC24__EhrCarePlanActivity__c, HC24__EhrCarePlanConcern__c, HC24__EhrCarePlanGoal__c, HC24__EhrCarePlanParticipant__c, HC24__EhrCarePlan__c, HC24__EhrConditionRelatedItem__c, HC24__EhrCondition__c, HC24__EhrDevice__c, HC24__EhrDosageInstruction__c, HC24__EhrEncounterAccomodation__c, HC24__EhrEncounterParticipant__c, HC24__EhrEncounter__c, HC24__EhrImmunizationReaction__c, HC24__EhrImmunization__c, HC24__EhrMedicationPrescription__c, HC24__EhrMedicationStatement__c, HC24__EhrObservation__c, HC24__EhrPatientCareProvider__c, HC24__EhrPatientContact__c, HC24__EhrPatient__c, HC24__EhrPractitionerIdentity__c, HC24__EhrPractitionerQualification__c, HC24__EhrPractitionerRole__c, HC24__EhrPractitioner__c, HC24__EhrRelatedObservation__c, HC24__EhrRelatedPerson__c, HC24__EhrVaccinationProtocol__c, HC24__EhrVirtualDeviceChannel__c, HC24__EhrVirtualDevice__c, HC24__FilterColumn__c, HC24__FilterCondition__c, HC24__FilterCriterion__c, HC24__HcFlexibleCarePlanTabs__c, HC24__HealthCloudFeatureToggle__c, HC24__HousingAssessment__c, HC24__IndustriesAppConfig__c, HC24__IndustriesSettings__c, HC24__PatientCardViewConfiguration__c, HC24__ProgramPatientAffiliation__c, HC24__ProgramPatientSummary__c, HC24__Program__c, HC24__Provider__c, HC24__ReciprocalRole__c, HC24__TaskGroups__c, HC24__TimelineViewConfiguration__c, HC24__UsePersonAccount__c, HC24__individualExcludedFields__c, custom_sk__c, vlocity_lwc20__CardFrameworkConfiguration__c, vlocity_lwc20__DRBatchQueue__c, vlocity_lwc20__DRBulkData__c, vlocity_lwc20__DREncryption__c, vlocity_lwc20__DRWorker__c, vlocity_lwc20__Interface_DRGeneric__c, vlocity_lwc20__TestResult__c, vlocity_lwc20__TriggerSetup__c, vlocity_lwc20__UISettings__c, vlocity_lwc20__VlocityDataPack__c, vlocity_lwc20__VlocityDocuSignTemplate__c, vlocity_lwc20__VlocityErrorLogEntry__c, vlocity_lwc20__VlocityScheduledJob__c, vlocity_lwc20__VlocityTrackingEntry__c

### PostVerificationMessage

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The message that is displayed after a verification is performed.

### PreVerificationMessage

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The message that is displayed before a verification is performed.

### VerificationDateTime

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The date and time when the verification of the related record was done.

### VerificationRequestDateTime

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The date and time when the verification was requested.

### VerificationSite

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The place where the verification is done.

### VerificationStatus

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The status of verification for the parent reference record.

### VerificationStatusCategory

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: The status category of the verification for the parent reference record.
-   **Possible values**:

    -   `Completed`
    -   `OnHold`
    -   `ReadyForSigning`
    -   `RejectedClosed`
    -   `RejectedOpen`

### VerifiedById

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The user who performed the verification.

    This field is a polymorphic relationship field.

-   **Relationship Name**: VerifiedBy
-   **Relationship Type**: Lookup
-   **Refers To**: User

### VerifierOrder

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The order of the verifier who performed the verification.
-   **Possible values**:

    -   `FifthVerifier`
    -   `FirstVerifier`
    -   `FourthVerifier`
    -   `SecondVerifier`
    -   `ThirdVerifier`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [DigitalVerificationHistory](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

- [DigitalVerificationShare](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-associated-objects-share.md)

    - : Sharing is available for the object.

