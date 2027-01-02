---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 105d2d53a9be32b405c2626c5d9559da6a1d046f35be20d4c1c61160177e166d
title: ClaimParticipant
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/automotive-cloud/guides/automotive-cloud/sforce-api-objects-claimparticipant.md
canonical_url: https://developer.salesforce.com/docs/industries/automotive-cloud/guide/sforce-api-objects-claimparticipant.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fd3de2319894eed2c55b022fe347eabe233d559b9bcb1c8a480f434648cdd635
products:
  - Automotive
---

# ClaimParticipant

A junction object that associates the Claim object with the Account object. This object represents the participants of a claim. This object is available in API version 58.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

Automotive and Warranty Lifecycle Management must be enabled.

## Fields

### `ClaimId`

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The ID of the claim in which this participant has one or more roles. This field is a relationship field.
-   **Relationship Name**: Claim
-   **Relationship Type**: Lookup
-   **Refers To**: Claim

### `LastReferencedDate`

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### `LastViewedDate`

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record. If this value is null, it’s possible that this record was referenced (LastReferencedDate) and not viewed.

### `Name`

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Auto-generated number for the name of the claim participant record.

### `Roles`

-   **Type**: multipicklist
-   **Properties**: Create, Filter, Update
-   **Description**: The roles that the claim participant can have in the claim. Possible value is:

-   `Claimant`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   [ClaimParticipantChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_change_event.htm): Change events are available for the object.
-   [ClaimParticipantFeed](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_feed.htm): Feed tracking is available for the object.
-   [ClaimParticipantHistory](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_history.htm): History is available for tracked fields of the object.

