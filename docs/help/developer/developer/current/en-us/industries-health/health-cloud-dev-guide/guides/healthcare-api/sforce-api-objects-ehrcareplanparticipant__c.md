---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: daa5e3673ccd44eb0b344f840fce055fac22bcc17f5e6b8c26ce45bcfb7d5c4c
title: EhrCarePlanParticipant__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-ehrcareplanparticipant__c.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-ehrcareplanparticipant__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5ba4205154bfa0df336ee3c129f62eed135b17a5821158c58e6321dcbd9e4ea6
products:
  - Health
---

# EhrCarePlanParticipant__c

Represents people and organizations who are expected to be involved in the care envisioned by a care plan.

## Supported Calls

create(), delete(), describeLayout(), describeSObjects(), getDeleted(), getUpdated(), query(), retrieve(), search(), undelete(), update(), upsert()

## Fields

### CarePlan__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: How one or more practitioners intend to deliver care for a particular patient for a period of time, possibly limited to care for a specific condition or set of conditions.

### CarePlanActivity__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: A planned action to occur as part of the plan. Examples include a medication to be used, lab tests to perform, and education.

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
-   **Description**: The EHR care plan participant ID. Limit: 255 characters.

### Patient__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The patient or subject whose intended care is described by the plan. Lookup to EhrPatient__c.

### Practitioner255__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: A person who’s involved in the providing of healthcare. Limit: 255 characters.

### Practitioner__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: A person who’s involved in the providing of healthcare. Lookup to EhrPractitioner__c.

### PractitionerName__c

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The long text description of the name of a person who’s involved in the providing of healthcare.

### RelatedPerson__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: A person who’s involved in a patient’s healthcare but isn’t the target of care and doesn’t have a formal responsibility in the process. Lookup to EhrRelatedPerson__c.

### RoleCode__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The system-defined code that represents the specific responsibility of an individual within the care plan. Examples of roles include primary physician, team coordinator, and caregiver.

### RoleLabel__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The human-readable label that represents the specific responsibility of an individual within the care plan. Examples of roles include primary physician, team coordinator, and caregiver.

### RoleSystem__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The system that defines the specific responsibility of an individual within the care plan. Examples of roles include primary physician, team coordinator, and caregiver.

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

