---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6067228833d5c62fc54a34a9edb6c01b221bd67655291c3929d3eb5cb737cf1b
title: EhrConditionRelatedItem__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-ehrconditionrelateditem__c.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-ehrconditionrelateditem__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 91fa2dbfc0883fbb2d04fb4990c04a1d46aef38153cbdf5b0ccea96b4ba44bc3
products:
  - Health
---

# EhrConditionRelatedItem__c

Represents an item that’s related to a patient’s conditions, problems, or diagnoses recognized by a clinician.

## Supported Calls

create(), delete(), describeLayout(), describeSObjects(), getDeleted(), getUpdated(), query(), retrieve(), search(), undelete(), update(), upsert()

## Fields

### Code__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The system-defined code that represents the item related to the patient’s condition.

### CodeLabel__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The human-readable label that represents the item related to the patient’s condition.

### CodeSystem__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The system that defines the item related to the patient’s condition.

### Condition__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The patient’s problem or diagnosis recognized by a clinician.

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

### MedicationStatement__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: A record of the medication that the patient takes or that was given to the patient,where the record is the result of a report from the patient or another clinician. Lookup to EhrMedicationStatement__c.

### Name

-   **Type**: string
-   **Properties**: Create, Defaulted on create, Filter, Group, idLookup, Nillable, Sort, Update
-   **Description**: The EHR condition name. Limit: 255 characters.

### Notes__c

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: Additional information about the item related to the patient’s condition.

### SourceSystem__c

-   **Type**: string
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Sort, Update
-   **Description**: A name that identifies the system that created the record and owns update rights to it.

### SourceSystemModified__c

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The most recent date when the integration system wrote the record from the source record.

### TargetCondition__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Lookup to EhrCondition__c.

### TargetDetail__c

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**:

### TargetImmunization__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Lookup to EhrImmunization__c.

