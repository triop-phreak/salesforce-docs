---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 615a282a3459fdbbfb1c9d82ef34b1426b3ed7bf7f73b075087676b1d177fb9f
title: EhrPractitionerIdentity__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-ehrpractitioneridentity__c.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-ehrpractitioneridentity__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f4d5d1c5d36bd5d117007fa808b660fb0a09d916c8cc5f19767189c40661545b
products:
  - Health
---

# EhrPractitionerIdentity__c

Represents external identities such as licenses and regional identifiers for a practitioner.

## Supported Calls

create(), delete(), describeLayout(), describeSObjects(), getDeleted(), getUpdated(), query(), retrieve(), search(), undelete(), update(), upsert()

## Fields

### Description__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The description of the identifier.

### EhrPractitioner__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: A person who’s involved in the providing of healthcare.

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

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The EHR practitioner identity name. Limit: 255 characters.

### Organization__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The organization that the external identifier applies to. Limit: 255 characters.

### PeriodEndDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date when the identifier expires.

### PeriodStartDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The first date when the identifier is active.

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

### System__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The system that defines the practitioner identity.

### TypeCode__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The system-defined code that represents the practitioner identity type: license, registration, or ID.

### TypeLabel__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The human-readable label that represents the practitioner identity type: license, registration, or ID.

### TypeSystem__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The system that defines the practitioner identity type.

### Use__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**:

### Value__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: An identifier for the external system.

