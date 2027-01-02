---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 62d0833f57b8c2bdb4d468768d34f8ea289e74e57aad333ec26272af16eaa618
title: ContactEncounterParticipant
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/hc-sforce-api-objects-contactencounterparticipant.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-sforce-api-objects-contactencounterparticipant.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3dea1c4a9b79a46f33bd1437e2ae4b49f6a66ca0744161d735514c37282e5066
products:
  - Health
---

# ContactEncounterParticipant

Represents a person who was present during a contact encounter.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### AccountId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The account associated with the contact encounter participant.

    This field is a relationship field.

-   **Relationship Name**: Account
-   **Refers To**: Account

### CaseId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The case associated with the contact encounter participant.

    This field is a relationship field.

-   **Relationship Name**: Case
-   **Refers To**: Case

### ContactEncounter__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The contact encounter that this person was involved in.

### Contact__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: A contact who was involved in the contact encounter.

### EndTime__c

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date and time when the contact encounter ended for this person.

### Lead__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: A lead who was involved in the contact encounter.

### StartTime__c

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date and time when the contact encounter began for this person.

### LastActivityDate

-   **Type**: date
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: Value is one of the following, whichever is the most recent:

    -   Due date of the most recent event logged against the object.
    -   Due date of the most recently closed task associated with the object.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: An auto-generated unique ID for this record.

### TransmissionMode

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies whether the contact encounter participant acquired the disease or contracted it through transmission.
-   **Possible values**:

    -   `Acquired`
    -   `Transmitted`

### RiskLevel

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the risk level of an individual for an infection based on their exposure to the contact encounter participant.
-   **Possible values**:

    -   `HighRisk`
    -   `LowRisk`

