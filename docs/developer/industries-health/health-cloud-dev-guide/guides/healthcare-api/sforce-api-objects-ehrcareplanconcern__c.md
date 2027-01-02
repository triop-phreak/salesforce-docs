---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a785826efb1c072c728dc7a4ab2cad7d188ac6d9292c8afb44f08a082faff5b7
title: EhrCarePlanConcern__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-ehrcareplanconcern__c.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-ehrcareplanconcern__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e5de6b16ef60936ed6d46bedc8dadedbf51ba1fc0e5cb6a02d46dc701f71cf88
products:
  - Health
---

# EhrCarePlanConcern__c

Represents the conditions, problems, concerns, diagnoses, and so on, whose management and mitigation are handled by this plan.

## Supported Calls

create(), delete(), describeLayout(), describeSObjects(), getDeleted(), getUpdated(), query(), retrieve(), undelete(), update(), upsert()

## Fields

### CarePlan__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: How one or more practitioners intend to deliver care for a particular patient for a period of time, possibly limited to care for a specific condition or set of conditions.

### CarePlanGoal__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The intended objectives of carrying out the care plan.

### Condition__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The problems and diagnoses recognized by a clinician. Lookup to EhrCondition__c.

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
-   **Description**: The EHR care plan concern ID. Limit: 255 characters.

### SourceSystem__c

-   **Type**: string
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Sort, Update
-   **Description**: A name that identifies the system that created the record and owns update rights to it.

### SourceSystemModified__c

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The most recent date when the integration system wrote the record from the source record.

