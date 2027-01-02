---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fdf239ab4501e511c08173f315863624ca2fa008e94dcb4d18f405a41e723b1e
title: HealthRiskEvaluation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/fhir-r4-objects/hc-r4-api-objects-healthriskevaluation.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-r4-api-objects-healthriskevaluation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bdc57a3f72be87f1d045ecded84b7771497b5f3a3a47438f9f320e131eff4e18
products:
  - Health
---

# HealthRiskEvaluation

Represents the evaluation of health risks. This object is available in API version 64.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ClinicalEncounterId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The clinical encounter associated with the health risk evaluation.

    This field is a relationship field.

-   **Relationship Name**: ClinicalEncounter
-   **Refers To**: ClinicalEncounter

### EndDateTime

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The date and time when the evaluation ended.

### EvaluatorId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The account, healthcare provider, facility, or registered device associated with the health risk evaluation.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Evaluator
-   **Refers To**: Account, CareRegisteredDevice, Contact, HealthcarePractitionerFacility, HealthcareProvider

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record. If this value is null, it’s possible that this record was referenced (LastReferencedDate) and not viewed.

### MethodCodeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The code set or code set bundle that represents the method used to evaluate the risk.

    This field is a polymorphic relationship field.

-   **Relationship Name**: MethodCode
-   **Refers To**: CodeSet, CodeSetBundle

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The ID of the user who owns this record.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Refers To**: Group, User

### PrimaryHealthConditionId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The health condition that was assessed during the health risk evaluation.

    This field is a relationship field.

-   **Relationship Name**: PrimaryHealthCondition
-   **Refers To**: HealthCondition

### ReferenceRecordId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The assessment or the disease investigation associated with the health risk evaluation.

    This field is a polymorphic relationship field.

-   **Relationship Name**: ReferenceRecord
-   **Refers To**: Assessment, DiseaseInvestigation

### RiskMitigationInfo

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The evaluator's advice to reduce or manage the identified risks.

### StartDateTime

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The date and time when the evaluation started.

### Status

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Specifies the status of the health risk evaluation.
-   **Default value**: `registered`
-   **Possible values**:

    -   `amended`—Amended
    -   `appended`
    -   `cancelled`
    -   `cannotBeObtained`
    -   `corrected`
    -   `enteredInError`
    -   `final`
    -   `preliminary`
    -   `registered`
    -   `specimenInProcess`
    -   `unknown`

### SubjectId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The account associated with the health risk evaluation.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Subject
-   **Refers To**: Account

### TypeCodeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The code set or code set bundle that represents the type of health risk evaluation.

    This field is a polymorphic relationship field.

-   **Relationship Name**: TypeCode
-   **Refers To**: CodeSet, CodeSetBundle

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.



- [HealthRiskEvaluationChangeEvent](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/sforce-api-associated-objects-change-event.md)

    - : Change events are available for the object.





- [HealthRiskEvaluationFeed](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/sforce-api-associated-objects-feed.md)

    - : Feed tracking is available for the object.





- [HealthRiskEvaluationHistory](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.



- [HealthRiskEvaluationShare](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/sforce-api-associated-objects-share.md)

    - : Sharing is available for the object.

