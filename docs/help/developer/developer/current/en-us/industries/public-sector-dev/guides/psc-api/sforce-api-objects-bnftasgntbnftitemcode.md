---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0b460970c6a981fcf42553bf79b15cd518dba1d33a21c25109e6763e18e00c3d
title: BnftAsgntBnftItemCode
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/sforce-api-objects-bnftasgntbnftitemcode.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/sforce-api-objects-bnftasgntbnftitemcode.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f048655bc089b0a1f4fa74c8ad62107117664a1ff82181c1d6a8e8200296e22f
products:
  - Public Sector
---

# BnftAsgntBnftItemCode

Represents a junction between a benefit assignment and a benefit item code. Indicates the benefit item assigned to the beneficiary. This object is available in API version 66.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### BenefitAssignmentId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**:

    This field is a relationship field.

-   **Relationship Name**: BenefitAssignment
-   **Relationship Type**: Master-detail
-   **Refers To**: BenefitAssignment (the master object)

### BenefitItemCodeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**:

    This field is a relationship field.

-   **Relationship Name**: BenefitItemCode
-   **Refers To**: BenefitItemCode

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
-   **Description**: Name of the benefit assignment benefit item code.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [BnftAsgntBnftItemCodeFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [BnftAsgntBnftItemCodeHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.

