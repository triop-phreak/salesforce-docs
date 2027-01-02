---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3ef2004e183201e05e83b7d9dc758b928ad2e802ab16862c0f2f5bdea7217014
title: IdentityDocument
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-identitydocument.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-identitydocument.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bd6e5d344c5dcde248cd030d904ddeb549f962f391ba07c7144b2ac0b2797dc7
products:
  - Financial Services
---

# IdentityDocument

Represents information about documents used to identify Financial Services Cloud clients.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ExpirationDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Date when the document expires.

### IdDocumentType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Type of the document that’s used to verify the client’s identity.

### IssueDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Date when the document was issued.

### IssuingAuthority

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The authority that issued the document.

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
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: Name of the document.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: ID of the user who created this record.

### PartyProfileId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The party profile associated with this record.

    This field is a relationship field.

-   **Relationship Name**: PartyProfile
-   **Relationship Type**: Lookup
-   **Refers To**: PartyProfile

### RelatedLegalEntityId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: ID of the legal entity related to this document.

### VerifiedById

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Name of the person who verified this document.

### VerifiedOn

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Date when this document was verified.

## Associated Objects

This object has the following associated objects. Unless noted, they are available in the same API version as this object.

- [IdentityDocumentChangeEvent (API version 61.0)](https://developer.salesforce.com/docs/atlas.en-us.financial_services_cloud_object_reference.meta/financial_services_cloud_object_reference/sforce_api_associated_objects_change_event.htm)

    - : Change events are available for the object.

