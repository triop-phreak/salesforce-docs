---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 47123bfc4d0964772cf79bc52ce3cdc9257ad46ccc320d64f9b367610bff3015
title: EnablementCoachingSession
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-enablementcoachingsession.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-enablementcoachingsession.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2927cb43fb043e6536e7d7680cc3dc77c22871ce165650c1fc964236b444ee95
products:
  - Life Sciences
---

# EnablementCoachingSession

Represents the association between an enablement coaching and its operational context, such as a visit or appointment. This object is available in API version 67.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### EnablementCoachingId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The enablement coaching associated with a related record, such as a visit.

    This field is a relationship field.

-   **Relationship Name**: EnablementCoaching
-   **Relationship Type**: Master-detail
-   **Refers To**: EnablementCoaching (the master object)

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record. If this value is null, it's possible that this record was referenced (LastReferencedDate) and not viewed.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The unique identifier of the enablement coaching record.

### RelatedRecordId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The related record that provides the operational context for the enablement coaching.

    This field is a polymorphic relationship field.

-   **Relationship Name**: RelatedRecord
-   **Refers To**: Visit

