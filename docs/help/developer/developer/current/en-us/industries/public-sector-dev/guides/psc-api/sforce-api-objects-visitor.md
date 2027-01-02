---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3a68b4a5c8ccce5d97198d8ad4060b332dbdfd278fe13f2be21c2462667a65a2
title: Visitor
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/sforce-api-objects-visitor.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/sforce-api-objects-visitor.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 658d0edb5b39e4a1f208d52e367f3f91f0f6b693d961ea28c2f35f75c26a6c3a
products:
  - Public Sector
---

# Visitor

Represents the inspectors performing inspection visits. This object is available in API version 56.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AssigneeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Lookup to the person assigned as the visitor.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Assignee
-   **Relationship Type**: Lookup
-   **Refers To**: Contact, User

### IsPrimaryResource

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the visitor is the primary visitor for a visit.
-   **Default value**: `false`

### IsRequired

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the user is a required visitor for the visit.
-   **Default value**: `false`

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
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the visitor.

### VisitId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Lookup to the Visit record this visitor is associated with.

    This field is a relationship field.

-   **Relationship Name**: Visit
-   **Relationship Type**: Lookup
-   **Refers To**: Visit
