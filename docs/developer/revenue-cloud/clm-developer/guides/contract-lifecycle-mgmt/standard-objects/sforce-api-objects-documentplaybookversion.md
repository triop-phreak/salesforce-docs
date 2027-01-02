---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 363730cb17a2c8e65ec9e0ddaad7df1c83727abb21df94d3a606c8ce166b4bcc
title: DocumentPlaybookVersion
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/standard-objects/sforce-api-objects-documentplaybookversion.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/sforce-api-objects-documentplaybookversion.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 200c9853cbf0a9fab8c35eab4a2aef1ecb95e4750a96a901db7a5fd9ebb61a90
products:
  - Salesforce Contracts
---

# DocumentPlaybookVersion

Tracks the playbook versions through content updates and revisions. This object is available in API version 68.0 and later.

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
-   **Description**: Additional details about the document playbook version.

### DocumentPlaybookId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The ID of the document playbook associated with the document playbook version.

    This field is a relationship field.

-   **Relationship Name**: DocumentPlaybook
-   **Relationship Type**: Master-detail
-   **Refers To**: DocumentPlaybook (the master object)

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
-   **Description**: The name of the document playbook version.

### Status

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: The status of the document playbook version.
-   **Default value**: `Draft`
-   **Possible values**:

    -   `Active`
    -   `Archived`
    -   `Draft`

### VersionNumber

-   **Type**: int
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The version of the document playbook.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [DocumentPlaybookVersionChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_change_event.htm)

    - : Change events are available for the object.

- [DocumentPlaybookVersionFeed](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [DocumentPlaybookVersionHistory](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.

- [DocumentPlaybookVersionShare](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_share.htm)

    - : Sharing is available for the object.

