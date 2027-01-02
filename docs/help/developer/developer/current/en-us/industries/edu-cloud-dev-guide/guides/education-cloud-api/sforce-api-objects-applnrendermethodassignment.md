---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 12b83b3dbbaad5e35fd024945ce6caf0ea12054c4db2e9c0d94f39484123c0e2
title: ApplnRenderMethodAssignment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/sforce-api-objects-applnrendermethodassignment.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-applnrendermethodassignment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 915a0086b1f85684a3c659b7995eac40aa9c1352d5b898b0faba395abd0d1cb9
products:
  - Education
---

# ApplnRenderMethodAssignment

Represents an assignment of the application render method to a component that's rendered in the application. This object is available in API version 60.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ApplicationComponentId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The component that's rendered in an application.

    This field is a relationship field.

-   **Relationship Name**: ApplicationComponent
-   **Relationship Type**: Lookup
-   **Refers To**: ApplicationStageDefinition

### ApplicationRenderMethodId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The Application Render Method associated with the component that's rendered in an application.

    This field is a relationship field.

-   **Relationship Name**: ApplicationRenderMethod
-   **Relationship Type**: Lookup
-   **Refers To**: ApplicationRenderMethod

### CurrencyIsoCode

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**:
-   **Default value**: `USD`
-   **Possible values**:

    -   `GBP`—British Pound
    -   `USD`—U.S. Dollar

### IsActive

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the assignment is active (true) or not (false).
-   **Default value**: `false`

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**:

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**:

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the Application Render Method Assignment.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [ApplnRenderMethodAssignmentHistory](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

- [ApplnRenderMethodAssignmentOwnerSharingRule](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-ownersharingrule.md)

    - : Sharing rules are available for the object.

- [ApplnRenderMethodAssignmentShare](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-share.md)

    - : Sharing is available for the object.

