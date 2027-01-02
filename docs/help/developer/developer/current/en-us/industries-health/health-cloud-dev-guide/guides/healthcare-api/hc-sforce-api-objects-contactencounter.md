---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a418d87cfe60d8735b4c28bf17486fc1591aac0453099d5bef7f0a9dbe515b81
title: ContactEncounter
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/hc-sforce-api-objects-contactencounter.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-sforce-api-objects-contactencounter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fa3e72eb2a02e93a612b4d12467065ffbff5aff929da884bda625832121c0aa0
products:
  - Health
---

# ContactEncounter

Represents a period of time during which two or more people were in close proximity to each other.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### Actual_Participant_Count__c

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The confirmed number of people who were present during the encounter.

### Description__c

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: Text describing the encounter.

### DiseaseInvestigationId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The disease investigation associated with the contact encounter.

    This field is a relationship field.

-   **Relationship Name**: DiseaseInvestigation
-   **Refers To**: DiseaseInvestigation

### EndTime__c

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The date and time when the encounter ended.

### EstimatedParticipantCount__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The estimated number of people who were present during the encounter.

### ExposureSource

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the source of the exposure.
-   **Possible values**:

    -   `Animal Contact`
    -   `Environment - Air`
    -   `Environment - Chemical`
    -   `Environment - Water`
    -   `Event`
    -   `Facility`
    -   `Person Contact`

### ExposureSourceDescription

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The description of the exposure source.

### ExposureType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the type of disease exposure the patient encountered.
-   **Possible values**:

    -   `Direct Contact`
    -   `Ingestion`
    -   `Inhalation`

### Location__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The location where the encounter took place.

### StartTime__c

-   **Type**: dateTime
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: The date and time when the encounter began.

### LastActivityDate

-   **Type**: date
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: Value is one of the following, whichever is the most recent:

    -   Due date of the most recent event logged against the object.
    -   Due date of the most recently closed task associated with the object.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when a user most recently viewed a record related to this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when a user most recently viewed this record. If this value is null, this record might only have been referenced (LastReferencedDate) and not viewed.

### Name

-   **Type**: string
-   **Properties**: Create, Defaulted on create, Filter, Group, idLookup, Nillable, Sort, Update
-   **Description**: The name of this contact encounter.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The ID of the user who owns this record.

