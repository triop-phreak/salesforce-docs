---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6c2bab72bced078e24668778f3bb90a5d6249036086e0bfa0323c61c167bd230
title: ClinicalEncounter
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/fhir-r4-objects/hc-r4-api-objects-clinicalencounter.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/hc-r4-api-objects-clinicalencounter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 449b205f0a767fc88d64341160ede8e1841a97eb74405685121552f8a136cc72
products:
  - Life Sciences
---

# ClinicalEncounter

Represents a healthcare related encounter of a patient with a care provider. This is a broad object that covers multiple phases of a patient’s healthcare service experience, all the way from pre-admission to stay to discharge, and everything in between. This object is available in API version 51.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Additional Information for ClinicalEncounter in Other Objects

In addition to creating a record using these fields, you can add more details to your ClinicalEncounter record by creating records in certain other objects, and referencing your ClinicalEncounter record as the parent record. Here’s the list of objects you can associate to ClinicalEncounter in this way, the type of information they add, and the field they use to reference ClinicalEncounter.

| Object                                                                                             | Type of Information                                                                                                                           | Reference Field     |
| -------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- | ------------------- |
| [ClinicalEncounterDiagnosis](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/fhir-r4-objects/hc-r4-api-objects-clinicalencounterdiagnosis.md)   | Specifies the different diagnoses from an encounter, and other diagnosis-related information.                                                 | ClinicalEncounterId |
| [ClinicalEncounterFacility](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/fhir-r4-objects/hc-r4-api-objects-clinicalencounterfacility.md)     | Specifies the different healthcare facilities involved in an encounter, and other details relevant to the facility and the encounter.         | ClinicalEncounterId |
| [ClinicalEncounterIdentifier](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/fhir-r4-objects/hc-r4-api-objects-clinicalencounteridentifier.md) | Specifies identifiers for the encounter. The object is very similar to the standard Identifier object, but is exclusive to ClinicalEncounter. | ClinicalEncounterId |
| [ClinicalEncounterProvider](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/fhir-r4-objects/hc-r4-api-objects-clinicalencounterprovider.md)     | Specifies the different providers involved in an encounter and the details of their involvement.                                              | ClinicalEncounterId |
| [ClinicalEncounterReason](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/fhir-r4-objects/hc-r4-api-objects-clinicalencounterreason.md)         | Specifies the reasons for why the encounter happened or was required.                                                                         | ClinicalEncounterId |
| [ClinicalEncounterSvcRequest](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/fhir-r4-objects/hc-r4-api-objects-clinicalencountersvcrequest.md) | Specifies service requests that the encounter was based on.                                                                                   | ClinicalEncounterId |

## Fields

### AdmissionSource

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Specifies the source of the admission.
- **Possible values**:

  - `Another Hospital`
  - `Emergency Department`
  - `General Practitioner Referral`
  - `In-Hospital Birth`
  - `Nursing Home`
  - `Other`
  - `Other Medical Practitioner Referral`
  - `Outpatient Department`
  - `Psychiatric Hospital`
  - `Rehabilitation Facility`

### CaseId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The case associated with the clinical encounter of a patient with a care provider.

  This field is a relationship field.

- **Relationship Name**: Case
- **Refers To**: Case

### Category

- **Type**: picklist
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: Specifies the classification of the encounter.
- **Possible values**:

  - `Ambulatory`
  - `Emergency`
  - `Home Health`
  - `Inpatient Encounter`

### DestinationFacilityId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The facility to which the patient is transferred.
- **Referenced Objects**:

  - HealthcareFacility

### DestinationOrganizationId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The organization to which the patient is transferred.
- **Referenced Objects**:

  - Account

### DietPreference

- **Type**: multipicklist
- **Properties**: Create, Filter, Nillable, Update
- **Description**: The diet preferences of the patient.
- **Possible values**:

  - `Dairy-Free`
  - `Gluten-Free`
  - `Halal`
  - `Kosher`
  - `Nut-Free`
  - `Vegan`
  - `Vegetarian`

### DischargeDispositionId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The status of the patient at discharge.
- **Referenced Objects**:

  - CodeSetBundle

### Duration

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The duration of the patient encounter, in the given unit of measure.

### DurationUnitId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The unit of measurement for the encounter duration.
- **Referenced Objects**:

  - UnitOfMeasure

### EndDate

- **Type**: dateTime
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The date on which the encounter ended.

### FacilityId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The facility where the encounter took place.
- **Referenced Objects**:

  - HealthcareFacility

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The most recent date on which a user referenced this record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The most recent date on which a user viewed this record.

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The system-generated name of the clinical encouter record.

### PatientId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The patient receiving the treatment.
- **Referenced Objects**:

  - Account

### PreAdmissionIdentifierId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The identifier for the encounter pre-admission.
- **Referenced Objects**:

  - ClinicalEncounterIdentified

### PreviousFacilityId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The patient's location before the admission.
- **Referenced Objects**:

  - HealthcareFacility

### PreviousOrganizationId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The name of the organization where the patient was previously located.
- **Referenced Objects**:

  - Account

### PriorityId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The system-defined code that represents the priority associated with the urgency of the encounter.
- **Referenced Objects**:

  - CodeSetBundle

### ReadmissionCodeId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The system-defined code for the readmission.
- **Referenced Objects**:

  - CodeSetBundle

### RelatedClinicalEncounterId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Specifies an encounter that is related to this encounter.
- **Referenced Objects**:

  - ClinicalEncounter

### ServiceAppointment

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The appointment associated with this clinical encounter.
- **Referenced Objects**:

  - ServiceAppointment

### ServiceType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Specifies the classification of the type of service.
- **Possible values**:

  - `Homoeopathy`
  - `Meditation`
  - `Naturopathy`
  - `Reflexology`

### SourceSystem

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The name of the system this record came from.

### SourceSystemIdentifier

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description**: The ID of this record in its source system.

### SourceSystemModified

- **Type**: dateTime
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The date on which this item was last changed in the source system.

### SpecialCourtesy

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Specifies a class of courtesy extended to the patient.
- **Possible values**:

  - `Extended`
  - `Normal`
  - `Professional`
  - `Staff`
  - `Unknown`
  - `VIP`

### StartDate

- **Type**: dateTime
- **Properties**: Create, Filter, Sort, Update
- **Description**: The date on which the encounter began.

### Status

- **Type**: picklist
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: Specifies the status of the patient encounter.
- **Possible values**:

  - `Arrived`
  - `Cancelled`
  - `Finished`
  - `In Progress`
  - `Planned`
  - `Triaged`

### TypeId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The system-defined code that represents the type of the encounter.
- **Referenced Objects**:

  - CodeSetBundle

## Associated Objects

This object has the following associated objects. Unless noted, they are available in the same API version as this object.

- [ClinicalEncounterChangeEvent](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/sforce-api-associated-objects-change-event.md) (API version 58.0)

  - : Change events are available for the object.

- [ClinicalEncounterFeed](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/sforce-api-associated-objects-feed.md)

  - : Feed tracking is available for the object.

- [ClinicalEncounterHistory](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.
