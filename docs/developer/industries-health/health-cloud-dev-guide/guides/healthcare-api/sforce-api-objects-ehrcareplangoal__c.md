---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0a55ae14dae41cbf11090499f59f6dd2a2d77e0d54bc19929ecc07ba39c2ce1d
title: EhrCarePlanGoal__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-ehrcareplangoal__c.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-ehrcareplangoal__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 089923d3b1b56cc0916d92c8c4e37cdb8a0e56a3b660d03357ae9b1b59281f10
products:
  - Health
---

# EhrCarePlanGoal__c

Represents the intended objectives of carrying out the care plan.

## Supported Calls

create(), delete(), describeLayout(), describeSObjects(), getDeleted(), getUpdated(), query(), retrieve(), search(), undelete(), update(), upsert()

## Fields

### CarePlan__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: How one or more practitioners intend to deliver care for a particular patient for a period of time, possibly limited to care for a specific condition or set of conditions.

### Description__c

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: A description of the care plan goal.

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
-   **Description**: The EHR care plan goal ID. Limit: 255 characters.

### Notes__c

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: Comments about the care plan goal.

### SourceSystem__c

-   **Type**: string
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Sort, Update
-   **Description**: A name that identifies the system that created the record and owns update rights to it.

### SourceSystemModified__c

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The most recent date when the integration system wrote the record from the source record.

### Status__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Whether the plan is currently being acted upon, represents future intentions, or is only historical record.

