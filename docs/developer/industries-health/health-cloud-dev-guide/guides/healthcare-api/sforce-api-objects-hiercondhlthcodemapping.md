---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 85d879571b44f65a2b1dc6d3fac74d6070e59dabd920916e87fbbc169c575048
title: HierCondHlthCodeMapping
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-hiercondhlthcodemapping.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-hiercondhlthcodemapping.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1cf780e7b4a8d76e78375b87a73687182aa14f134d12a133187af66a7c57c88b
products:
  - Health
---

# HierCondHlthCodeMapping

Represents how Hierarchical Condition Category (HCC) codes map to condition codes for a specific year. This object is available in API version 61.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ConditionCodeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The health condition code that’s mapped to a Hierarchical Condition Category (HCC) code.

    This field is a polymorphic relationship field.

-   **Relationship Name**: ConditionCode
-   **Relationship Type**: Lookup
-   **Refers To**: CodeSet, CodeSetBundle

### EffectiveEndYear

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The year till when the mapping is valid.

### EffectiveStartYear

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The year from when the mapping is valid.

### HchcKey

-   **Type**: string
-   **Properties**: Filter, Group, idLookup, Nillable, Sort
-   **Description**: For internal use only.

    This field is a calculated field.


### HierarchicalCondCategoryCodeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The HCC code that a health condition code is mapped to.

    This field is a relationship field.

-   **Relationship Name**: HierarchicalCondCategoryCode
-   **Relationship Type**: Lookup
-   **Refers To**: CodeSet

### IsActive

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates that the specified health condition and HCC code mapping is active.
-   **Default value**: `false`

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date and time when the record was last referenced.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date and time when the record was last viewed.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The system-generated name of the record.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The owner of the record in the system.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### PublishedYear

-   **Type**: int
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The year when the specified mapping was published.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [HierCondHlthCodeMappingHistory](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

- [HierCondHlthCodeMappingOwnerSharingRule](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-ownersharingrule.md)

    - : Sharing rules are available for the object.

- [HierCondHlthCodeMappingShare](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-share.md)

    - : Sharing is available for the object.

