---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bdd0b35470250e6f3e02676f6a3b1b5bd87e2e48fa1e031e6c4684be83eea782
title: ClinicalAssessmentResponse__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/hc-sforce-api-objects-clinicalassessmentresponse.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-sforce-api-objects-clinicalassessmentresponse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c4a358945f1622d01936106670e5692a6de709ba0d8c3bf09a98d1c7c17b7280
products:
  - Health
---

# ClinicalAssessmentResponse__c

Represents the results of an assessment of a patient’s health condition.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AbdominalPain__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Text describing whether the patient has been experiencing abdominal pain.

### CardiovascularDisease__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Text describing whether the patient has a history of cardiovascular disease.

### Chills__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Text describing whether the patient has been experiencing chills.

### ChronicLiverDisease__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Text describing whether the patient has a history of chronic liver disease.

### ChronicLungDisease__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Text describing whether the patient has a history of chronic lung disease.

### ChronicRenalDisease__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Text describing whether the patient has a history of chronic renal disease.

### Cough__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Text describing whether the patient has been experiencing new or chronic coughing.

### CurrentSmoker__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Text describing whether the patient currently smokes.

### DiabetesMellitus__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Text describing whether the patient has a history of Diabetes Mellitus.

### Diarrhoea__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Text describing whether the patient has been experiencing diarrhea.

### FeverOverThreshold__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Text describing whether the patient has been experiencing a fever that’s above a given temperature threshold.

### FormerSmoker__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Text describing whether the patient previously smoked, but no longer does.

### Headache__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Text describing whether the patient is experiencing a headache.

### HighestRecordedTemperature__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The highest recorded temperature in Fahrenheit.

### HospitalizationStatus__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The status describing whether the person was admitted to the hospital.
-   **Possible values**:

    -   `Admitted`
    -   `Not_Admitted`—Not Admitted
    -   `Unknown`

### Immunocompromised__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Text describing whether the patient is immunocompromised.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when a user most recently viewed a record related to this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when a user most recently viewed this record. If this value is null, this record might only have been referenced (LastReferencedDate) and not viewed.

### MuscleAches__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Text describing whether the patient is experiencing muscle aches (myalgia).

### Name

-   **Type**: string
-   **Properties**: Create, Defaulted on create, Filter, Group, idLookup, Nillable, Sort, Update
-   **Description**: The name of this clinical assessment response.

### NauseaOrVomiting__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Text describing whether the patient has been experiencing nausea or vomiting.

### NeurologicalDisablity__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Text describing whether the patient has a history of a specific neurological disability.

### NeurologicalDisablityNotes__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Additional text describing the patient’s neurological condition.

### Occupation__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Occupation of the individual.
-   **Possible values**:

    -   `Childcare workers`—Childcare worker
    -   `Clinical laboratory technologists and technicians`—Clinical laboratory technologist or technician
    -   `Combined food preparation and serving workers, including fast food`—Combined food preparation or serving worker, including fast food
    -   `Dentists`—Dentist
    -   `Emergency management directors`—Emergency management director
    -   `Emergency medical technicians and paramedics`—Emergency medical technician or paramedic
    -   `Health practitioner support technologists and technicians`—Health practitioner support technologist or technician
    -   `Healthcare support workers, all other, including medical equipment preparers`—Healthcare support worker (including medical equipment preparer)
    -   `Other`

### OnsetOfSymptoms__c

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date when the symptoms started.

### OtherChronicDiseases__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Text describing whether the patient has a history of any other chronic diseases.

### OtherChronicDiseasesNotes__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Additional text describing the patient’s other chronic diseases.

### OtherSymptoms__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Text describing whether the patient has been experiencing any other symptoms not specified on the assessment form.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The ID of the user who owns this record.

### ParentalConsent__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether consent was provided to interview a minor.

### Patient__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The person account of the individual whose health condition is described in the assessment.

### PrimaryCarePhysician__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The name of the person's primary care physician.

### ProviderFacilityName__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The name of the provider of healthcare services such as the hospital, clinic, or medical practitioner other than a primary care physician.

### RunnyNose__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Text describing whether the patient has been experiencing a runny nose.

### ShortnessOfBreath__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Text describing whether the patient has been experiencing shortness of breath.

### SoreThroat__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Text describing whether the patient has been experiencing a sore throat.

### SubjectiveFever__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Text describing whether the patient has felt feverish, even if body temperature was not measured.

### TestingFacilityName__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The name of the facility where the testing was done.

