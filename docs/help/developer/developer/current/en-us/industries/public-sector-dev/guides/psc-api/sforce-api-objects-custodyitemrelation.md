---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4b1cc0590b3281c92affee092b856b4dd0145a6c9bbd9a8dc6ef0060b196582e
title: CustodyItemRelation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/sforce-api-objects-custodyitemrelation.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/sforce-api-objects-custodyitemrelation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 60b4f4fe3f9e013995e44ea2d1fa48ae69e60f2e8eb64829931ce1f8b07838c5
products:
  - Public Sector
---

# CustodyItemRelation

Represents the relationship between a custody item and the context in which it’s held. For example, a custody item related to a case or case proceeding. This object is available in API version 59.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

This object is available if Evidence Management is enabled in your org. To access this object, you need the Evidence Management permission set.

## Fields

### CaseId

-   **Type**: reference
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The case that's associated with the custody item.

    This field is a relationship field.

-   **Relationship Name**: Case
-   **Relationship Type**: Lookup
-   **Refers To**: Case

### CaseProceedingId

-   **Type**: reference
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The case proceeding that's associated with the custody item.

    This field is a relationship field.

-   **Relationship Name**: CaseProceeding
-   **Relationship Type**: Lookup
-   **Refers To**: CaseProceeding

### ContextId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The context of the custody item record.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Context
-   **Relationship Type**: Lookup
-   **Refers To**: Case, CaseProceeding

### ContextType

-   **Type**: picklist
-   **Properties**: Filter, Group, Nillable, Restricted picklist, Sort
-   **Description**: The type of object of the custody item context.
-   **Possible values**:

    -   `Case`
    -   `CaseProceeding`

### CustodyItemId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The custody item that's related to a context.

    This field is a relationship field.

-   **Relationship Name**: CustodyItem
-   **Relationship Type**: Lookup
-   **Refers To**: CustodyItem

### Description

-   **Type**: textarea
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The description of the custody item relation record.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, and `LastReferenceDate` is not null, the user accessed this record or list view indirectly.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the custody item relation record.

### Status

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The status of custody item with reference to the context. Picklist values aren't predefined for this field. Before you create a record, ensure that your Salesforce admin has defined picklist values based on your organization’s requirement.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.



- [CustodyItemRelationFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [CustodyItemRelationHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.





