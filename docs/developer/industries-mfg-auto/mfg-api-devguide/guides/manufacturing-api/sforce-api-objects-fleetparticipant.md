---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fa6f4c58cab5a377bf7c5fe9320e856cf155692a2f232db344010ed8d4a7abad
title: FleetParticipant
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/sforce-api-objects-fleetparticipant.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-fleetparticipant.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ccd7dee531c8f9ac8e8a382bdc8240c09b37d4db3e107a49dc5a28f34673c60a
products:
  - Manufacturing
---

# FleetParticipant

Represents the relationship between a fleet and a participant, such as an account, a contact, or a user. This object is available in API version 59.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### EffectiveEndDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date until when a participant is associated with a fleet.

### EffectiveStartDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date from when a participant is associated with a fleet.

### FleetId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The fleet associated with the Fleet Participant record.

    This field is a relationship field.

-   **Relationship Name**: Fleet
-   **Relationship Type**: Lookup
-   **Refers To**: Fleet

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user referenced this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user viewed this record.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The autopopulated name of a Fleet Participant record.

### ParticipantId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The participant associated with a Fleet, such as an account, a user, or a contact.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Participant
-   **Relationship Type**: Lookup
-   **Refers To**: Account, Contact, User

### ParticipantRole

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The role of a participant associated with a fleet.
-   **Possible values**:

    -   `Driver`
    -   `Maintenance Associate`
    -   `Manager`
    -   `Operations Manager`

### Status

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Specifies the status of the participant in relation to a fleet.
-   **Possible values**:

    -   `Active`
    -   `Inactive`
    -   `Resigned`

