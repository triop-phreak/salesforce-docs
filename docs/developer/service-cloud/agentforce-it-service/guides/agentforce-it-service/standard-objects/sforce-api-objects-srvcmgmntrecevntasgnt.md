---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3d005a1842964b1e770b304eb4ba8e21ba6456e4ffbd363fed53ec4bd14763a7
title: SrvcMgmntRecEvntAsgnt
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/standard-objects/sforce-api-objects-srvcmgmntrecevntasgnt.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/sforce-api-objects-srvcmgmntrecevntasgnt.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7f56f719511e8614c65d9c5be88b9f93fc1c2016b23d6704b2cad86c09d30c37
products:
  - Agentforce IT Service
---

# SrvcMgmntRecEvntAsgnt

Represents the relationship between events automatically created by the system and assigned to a related record, such as a release or a change request. This object is available in API version 65.0 and later.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Fields

### EventId

-   **Type**: reference
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The event automatically generated for a service management record. This field is a relationship field.
-   **Relationship Name**: Event
-   **Refers To**: Event

### EventType

-   **Type**: picklist
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The user-defined event type for which events for a specific reference record are created.
-   **Possible values**:

    -   `Call`
    -   `Email`
    -   `Meeting`
    -   `Other`

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record, a record related to this record, or a list view.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort

### OwnerId

-   **Type**: reference
-   **Properties**: Filter, Group, Sort
-   **Description**: ID of the user who owns this record. This field is a polymorphic relationship field.
-   **Relationship Name**: Owner
-   **Refers To**: Group, User

### ReferenceRecordId

-   **Type**: reference
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The service management record for which an event is automatically generated. This field is a polymorphic relationship field.
-   **Relationship Name**: ReferenceRecord
-   **Refers To**: ChangeRequest, Release

### Usage

-   **Type**: picklist
-   **Properties**: Filter, Group, Nillable, Restricted picklist, Sort
-   **Description**: The usage type of the event for which a specific reference record is created.
-   **Possible values**:

    -   `GeneralSchedule`
    -   `ITSMEvent`

