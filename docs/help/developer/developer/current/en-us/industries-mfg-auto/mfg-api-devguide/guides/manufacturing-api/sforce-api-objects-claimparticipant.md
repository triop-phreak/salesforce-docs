---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 06cccd0faf359d54ab851539a0ed7f3b99474eecb3b5a4fb62d67eb072ecdcb9
title: ClaimParticipant
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/sforce-api-objects-claimparticipant.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-claimparticipant.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 128ca328e38868eb5305d4fd700d3608b8e6854f382e2b52795546acbef1c902
products:
  - Manufacturing
---

# ClaimParticipant

A junction object that associates the Claim object with the Account object. This object represents the participants of a claim. This object is available in Manufacturing Cloud in API version 58.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ClaimId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The ID of the claim in which this participant has one or more roles.

    This field is a relationship field.

-   **Relationship Name**: Claim
-   **Relationship Type**: Lookup
-   **Refers To**: Claim

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record. If this value is null, it’s possible that this record was referenced (LastReferencedDate) and not viewed.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Auto-generated number for the name of the claim participant record.

### Roles

-   **Type**: multipicklist
-   **Properties**: Create, Filter, Update
-   **Description**: The roles that the claim participant can have in the claim.
-   **Possible values**:

    -   `Claimant`

