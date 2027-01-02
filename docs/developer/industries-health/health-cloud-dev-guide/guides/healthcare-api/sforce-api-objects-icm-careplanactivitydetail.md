---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9bcf64558998e5447047fc7943475b839d22c752717ea16791f41e9a42c901e1
title: CarePlanActivityDetail
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-icm-careplanactivitydetail.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-icm-careplanactivitydetail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7d60218f38f2919fc44ec0f2994be462b87ae41e39b385aad97cc3f612851689
products:
  - Health
---

# CarePlanActivityDetail

Represents additional information associated with a CarePlanActivity record. This information may be outcomes of the activity, the performers who contributed to it, or the reasons why the activity was necessary.. This object is a child of CarePlanActivity. This object is available in API version 57.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CarePlanActivityId

-   **Type**: Lookup
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The parent care plan activity record that the additional information is associated to.
-   **Relationship Name**: CarePlanActivity
-   **Relationship Type**: Lookup
-   **Refers To**: CarePlanActivity

### DetailCodeId

-   **Type**: Polymorphic Lookup
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Represents the system-defined code that represents the additional information associated to the care plan activity record. This information can be an outcome of the activity or one of the reasons the activity was required. Use this field with the Outcome Code and Reason Code detail types.
-   **Relationship Name**: DetailCode
-   **Refers To**:

    -   CodeSet
    -   CodeSetBundle

### DetailRecordId

-   **Type**: Polymorphic Lookup
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The clinical record that represents the additional information associated to the parent care plan activity record. This information can an outcome of the activity, a performer involved in the activity, or the reason why the activity was necessary.

    This field is a polymorphic relationship field.

-   **Relationship Name**: DetailRecord
-   **Refers To**:

    -   Account (Performer)
    -   CareObservation (Reason Reference)
    -   CareRegisteredDevice (Performer)
    -   ClinicalEncounter (Outcome Reference)
    -   DiagnosticSummary (Reason Reference)
    -   HealthCondition (Reason Reference)
    -   HealthcarePractitionerFacility (Performer)
    -   HealthcareProvider (Performer)
    -   PatientMedicalProcedure (Outcome Reference)

### DetailType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Specifies the type of additional information associated with the parent care plan activity.
-   **Possible values**:

    -   `OutcomeCodeableConcept`—Outcome Code
    -   `OutcomeReference`—Outcome Reference
    -   `Performer`
    -   `ReasonCode`—Reason Code
    -   `ReasonReference`—Reason Reference

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date and time when the record was last referenced.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date and time when the record was last viewed.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the record.

### OwnerId

-   **Type**: Polymorphic Lookup
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The owner of the record.
-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**:

    -   Group
    -   User

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [CarePlanActivityDetailFeed](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-feed.md)

    - : Feed tracking is available for the object.

- [CarePlanActivityDetailHistory](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

- [CarePlanActivityDetailShare](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-share.md)

    - : Sharing is available for the object.

