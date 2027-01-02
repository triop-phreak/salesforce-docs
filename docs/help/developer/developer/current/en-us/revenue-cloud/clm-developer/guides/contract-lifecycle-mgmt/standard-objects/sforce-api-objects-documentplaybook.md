---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 97c4eea8836c08fc60dddbf6dde97053cf0040cafba95a97f458645d9f3507e5
title: DocumentPlaybook
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/standard-objects/sforce-api-objects-documentplaybook.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/sforce-api-objects-documentplaybook.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 85475b60b4c8d695b36cff104ba3eea91d2b8e38f9fa41eff2670bafc15ec66e
products:
  - Salesforce Contracts
---

# DocumentPlaybook

Represents a set of guidelines used to standardize how a contract is authored, reviewed, and negotiated. This object is available in API version 68.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CreatedById

-   **Type**: reference
-   **Properties**: Filter, Group, Sort
-   **Description**: The user who created this record.

### CreatedDate

-   **Type**: dateTime
-   **Properties**: Filter, Sort
-   **Description**: The date and time when this record was created.

### Description

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: Additional details about the document playbook.

### LastModifiedById

-   **Type**: reference
-   **Properties**: Filter, Group, Sort
-   **Description**: The user who most recently modified this record.

### LastModifiedDate

-   **Type**: dateTime
-   **Properties**: Filter, Sort
-   **Description**: The date and time when this record was most recently modified.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record. If this value is null, this record might only have been referenced (LastReferencedDate) and not viewed.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the document playbook.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The ID of the user that owns this record.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### Status

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: The status of the document playbook.
-   **Default value**: `Draft`
-   **Possible values**:

    -   `Active`
    -   `Archived`
    -   `Draft`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [DocumentPlaybookChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_change_event.htm)

    - : Change events are available for the object.

- [DocumentPlaybookFeed](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [DocumentPlaybookHistory](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.

- [DocumentPlaybookOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_ownersharingrule.htm)

    - : Sharing rules are available for the object.

- [DocumentPlaybookShare](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_share.htm)

    - : Sharing is available for the object.

