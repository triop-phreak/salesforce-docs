---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 35eab029df37ed666f32fe5909ea2106f9d4f232e069efc3168634adbf66ead9
title: EhrAllergyIntolerance__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-ehrallergyintolerance__c.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-ehrallergyintolerance__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4fb853578d8b69b04eb82f0c094103d70f895c7dc9afb64239eb372159b0eca8
products:
  - Health
---

# EhrAllergyIntolerance__c

Represents information about the patient’s susceptibility to an adverse reaction upon exposure to a specified substance.

## Supported Calls

create(), delete(), describeLayout(), describeSObjects(), getDeleted(), getUpdated(), query(), retrieve(), search(), undelete(), update(), upsert()

This packaged object has a standard object counterpart in the Clinical Data Model. We recommend using the standard object because it’s more closely aligned with FHIR v4.0.

## Fields

### Account__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The person account that represents the patient in Lightning Platform.

### CriticalityCode__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The system-defined code that represents an estimate of the potential clinical harm or seriousness of the reaction to the identified substance.

### CriticalityLabel__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The human-readable label that represents an estimate of the potential clinical harm or seriousness of the reaction to the identified substance.

### CriticalitySystem__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The system that defines an estimate of the potential clinical harm or seriousness of the reaction to the identified substance.

### IsRestricted__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether or not this field has restricted visibility based on sharing rules.

### IsVisibleOnPatientCard__c

-   **Type**: boolean
-   **Properties**: Defaulted on create, Filter, Group
-   **Description**: Indicates whether or not this field appears on the patient card.

### LastActivityDate

-   **Type**: date
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: Whichever of the following is the most recent:

    -   Due date of the most recent event logged against the record.
    -   Due date of the most recently closed task associated with the record.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The time stamp that indicates when the current user last viewed a related record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record. If this value is null, it's possible that this record was referenced (LastReferencedDate) and not viewed.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookupSort
-   **Description**: The EHR allergy intolerance ID. Limit: 255 characters.

### Patient__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The patient who has the sensitivity. Lookup to EhrPatient__c.

### Reaction255__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: A description of the allergic reaction, including details of the manifestation if required. Limit: 255 characters.

### Reaction__c

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: A long text description of the allergic reaction, including details of the manifestation if required.

### RecordedDate__c

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The date when the sensitivity was recorded.

### RecorderName255__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The name of the individual who recorded the record and takes responsibility for its content. Limit: 255 characters.

### RecorderName__c

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The long text description of the name of the individual who recorded the record and takes responsibility for its content.

### Recorder__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The individual who takes responsibility for the content and can reference its source. Lookup to EhrPractitioner__c.

### SensitivityTest1__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: An observation that confirms or refutes the patient’s sensitivity. Lookup to EhrObservation__c.

### SensitivityTest2__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: An observation that confirms or refutes the patient’s sensitivity. Lookup to EhrObservation__c.

### SensitivityTest3__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: An observation that confirms or refutes the patient’s sensitivity. Lookup to EhrObservation__c.

### SensitivityTypeCode__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The system-defined code that represents the patient’s sensitivity.

### SensitivityTypeLabel__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The human-readable label that represents the patient’s sensitivity

### SensitivityTypeSystem__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The system that defines the patient’s sensitivity

### SourceSystem__c

-   **Type**: string
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Sort, Update
-   **Description**: A name that identifies the system that created the record and owns update rights to it.

### SourceSystemId__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
-   **Description**: The ID of an external record. This field can't be encrypted.

### SourceSystemModified__c

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The most recent date when the integration system wrote the record from the source record.

### StatusCode__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The system-defined code that represents the level of certainty associated with the potential risk of a reaction to the identified substance.

### StatusLabel__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The human-readable label that represents the level of certainty associated with the potential risk of a reaction to the identified substance.

### StatusSystem__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The system that defines the level of certainty associated with the potential risk of a reaction to the identified substance.

### Substance255__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The substance or class of substances that’s considered responsible for the adverse reaction risk. Limit: 255 characters.

### SubstanceLong__c

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The long text description of the substance or class of substances that’s considered responsible for the adverse reaction risk.

