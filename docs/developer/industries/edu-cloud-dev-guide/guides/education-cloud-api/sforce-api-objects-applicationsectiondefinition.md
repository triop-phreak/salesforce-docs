---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: edfb6c38c90bf9c3d0f9420994a488ae6e48a450ea2ce4519057ba332c5b1671
title: ApplicationSectionDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/sforce-api-objects-applicationsectiondefinition.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-applicationsectiondefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5a75fb540376286f48b868e43effaf9fdc88f2821b1986057247134f761d2f73
products:
  - Education
---

# ApplicationSectionDefinition

Represents the section of an application. This object is available in API version 59.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Description

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The description of the Application Section Definition.

### IsActive

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the Application Section Definition is active (true) or not (false).
-   **Default value**: `false`

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the Application Section Definition.

### Type

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the type of the Application Section Definition.
-   **Possible values**:

    -   `Recruitment and Admissions`

