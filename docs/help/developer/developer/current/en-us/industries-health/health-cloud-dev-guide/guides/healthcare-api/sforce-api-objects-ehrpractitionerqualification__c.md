---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e72c48d177d77969b015ae5a73d0fc2521a0e3bfb2c2614bf9e3e2588f002004
title: EhrPractitionerQualification__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-ehrpractitionerqualification__c.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-ehrpractitionerqualification__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 26cb5009918b9fe426b34ad80c38f5089724a73653a6086dd831053d570a8c16
products:
  - Health
---

# EhrPractitionerQualification__c

Represents qualifications obtained by the practitioner through training and certification.

## Supported Calls

create(), delete(), describeLayout(), describeSObjects(), getDeleted(), getUpdated(), query(), retrieve(), search(), undelete(), update(), upsert()

## Fields

### Code__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The system-defined code that represents a practitioner qualification.

### CodeLabel__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The human-readable label that represents a practitioner qualification.

### CodeSystem__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The system that defines a practitioner qualification.

### IsRestricted__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether or not this field has restricted visibility based on sharing rules.

### Issuer255__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The organization that regulates and issues the qualification. Limit: 255 characters.

### Issue__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The long text description of the organization that regulates and issues the qualification.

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
-   **Description**: The EHR practitioner qualification ID. Limit: 255 characters.

### PeriodEnd__c

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The last date when a qualification is valid.

### PeriodStart__c

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The first date when a qualification is valid.

### Practitioner__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: A person who’s involved in the providing of healthcare.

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

