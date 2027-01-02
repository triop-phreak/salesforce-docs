---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 51f9937d02365f7052632bd2c27435b29904f1123e55427e46338dffaa5b9fd3
title: ViolationType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/sforce-api-objects-violationtype.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/sforce-api-objects-violationtype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2f1ad6e97b1451ab67d35d60cd2622df44148af11f237f26a300596e7a3f3c10
products:
  - Public Sector
---

# ViolationType

Represents violations types for licenses and permits. This object is available in API version 49.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`, `search()`

## Fields

### Description

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Description of violation.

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
-   **Description**: Name of the violation.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: ID of the owner of the record.

### Severity

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Severity of the violation.
-   **Possible values**:

    -   `Issue`
    -   `Major Violation`
    -   `Minor Violation`

### Type

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The violation type. This field is unique within your organization.
-   **Possible values**:

    -   `Building`
    -   `Electrical`
    -   `Health and Safety`

## Associated Objects

This object has the following associated objects. Unless noted, they are available in the same API version as this object.

- [ViolationTypeChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm) (API Version 58.0)

    - : Change events are available for the object.

- [ViolationTypeFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [ViolationTypeHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for the object.

- [ViolationTypeOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_ownersharingrule.htm)

    - : Sharing rules are available for the object.

- [ViolationTypeShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

    - : Sharing is available for the object.

