---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 821d8c193fbb9c30af769e7ad811df679a875b700c89e4344a58a79a4f71650c
title: FleetParticipant
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/automotive-cloud/guides/automotive-cloud/objects/sforce-api-objects-fleetparticipant.md
canonical_url: https://developer.salesforce.com/docs/industries/automotive-cloud/guide/sforce-api-objects-fleetparticipant.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0c3c65860d06dcabbe7f6bc30bc84c9c45a29720186ae3bb7651a5f3a9c18960
products:
  - Automotive
---

# FleetParticipant

Represents the relationship between a fleet and a participant, such as an account, a contact, or a user. This object is available in API version 59.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### `EffectiveEndDate`

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date until when a participant is associated with a fleet.

### `EffectiveStartDate`

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date from when a participant is associated with a fleet.

### `FleetId`

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The fleet associated with the Fleet Participant record. This field is a relationship field.
-   **Relationship Name**: Fleet
-   **Relationship Type**: Lookup
-   **Refers To**: Fleet

### `LastReferencedDate`

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user referenced this record.

### `LastViewedDate`

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user viewed this record.

### `Name`

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The autopopulated name of a Fleet Participant record.

### `ParticipantId`

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The participant associated with a Fleet, such as an account, a user, or a contact. This field is a polymorphic relationship field.
-   **Relationship Name**: Participant
-   **Relationship Type**: Lookup
-   **Refers To**: Account, Contact, User

### `ParticipantRole`

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The role of a participant associated with a fleet. Possible values are: `Driver`, `Maintenance Associate`, `Manager`, or `Operations Manager`.

### `Status`

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Specifies the status of the participant in relation to a fleet. Possible values are: `Active`, `Inactive`, or `Resigned`.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   [FleetParticipantChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_change_event.htm): Change events are available for the object.
-   [FleetParticipantFeed](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_feed.htm): Feed tracking is available for the object.
-   [FleetParticipantHistory](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_history.htm): History is available for tracked fields of the object.

