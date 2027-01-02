---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a389ed9e88f133dd24ae894cfb4c095d22b2470f1b90cdafa87c5df189d2caad
title: EhrEncounterParticipant__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-ehrencounterparticipant__c.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-ehrencounterparticipant__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d7503230790d112c697579908cf81b38901c7135680e8332dc41c08283026e8b
products:
  - Health
---

# EhrEncounterParticipant__c

Represents a person, other than the patient, who’s involved in the patient encounter.

## Supported Calls

create(), delete(), describeLayout(), describeSObjects(), getDeleted(), getUpdated(), query(), retrieve(), search(), undelete(), update(), upsert()

## Fields

### Encounter__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: An interaction between a patient and one or more healthcare providers for the purpose of providing the patient with healthcare services or assessing a patient’s health status.

### EndDate__c

-   **Type**: date
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The last date when the specified participant was present during the patient encounter. Periods can overlap or be subsets of the overall encounters period.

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
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The EHR encounter participant ID. Limit: 255 characters.

### Practitioner__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: A person who’s involved in the providing of healthcare services. Lookup to EhrPractitioner__c.

### RelatedPerson__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: A person who’s involved in a patient’s healthcare but isn’t the target of care and doesn’t have a formal responsibility in the process. Lookup to EhrRelatedPerson__c.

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

### StartDate__c

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The last date when the specified participant was present during the patient encounter. Periods can overlap or be subsets of the overall encounters period.

### TypeCode__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The system-defined code that represents the role of the participant in the patient encounter. The type indicates how an individual participates in a patient encounter. It includes nonpractitioner participants and differs from practitioner roles. Examples include admitting doctor, attending doctor, translator, and consulting doctor.

### TypeLabel__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The human-readable label that represents the role of the participant in the patient encounter. The type indicates how an individual participates in a patient encounter. It includes nonpractitioner participants and differs from practitioner roles. Examples include admitting doctor, attending doctor, translator, and consulting doctor.

### TypeSystem__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The system that defines the role of the participant in the patient encounter. The type indicates how an individual participates in a patient encounter. It includes nonpractitioner participants and differs from practitioner roles. Examples include admitting doctor, attending doctor, translator, and consulting doctor.

