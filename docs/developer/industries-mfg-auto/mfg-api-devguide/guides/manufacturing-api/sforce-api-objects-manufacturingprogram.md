---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9e275d20d2f0fb016c7098886da9ceca725b7e481b31c32dee4dac8204ef4971
title: ManufacturingProgram
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/sforce-api-objects-manufacturingprogram.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-manufacturingprogram.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ea499d21ea3733699cf3266530496de50dee0a6f94bbfb6fce60c0892c0736f3
products:
  - Manufacturing
---

# ManufacturingProgram

Represents information about a manufacturing program. For example, Verican X program for Verican Account to manufacture auto components for their upcoming concept vehicle, staring from 01-Jan-2022 and valid until 01-Dec-2024. This object is available in API version 55.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AccountId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The account for which the manufacturing program is created.

    This is a relationship field.

-   **Relationship Name**: Account
-   **Relationship Type**: Lookup
-   **Refers To**: Account

### Description

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The description of the manufacturing program.

### EndDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The end date of the manufacturing program.

### ExternalName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The name used for the manufacturing program by external organizations.

### ManufacturingProgramTemplateId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The template used for the manufacturing program.

    This is a relationship field.

-   **Relationship Name**: ManufacturingProgramTemplate
-   **Relationship Type**: Lookup
-   **Refers To**: MfgProgramTemplate

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the manufacturing program record.

### ProgramType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the type of manufacturing program.

### RelatedManufacturingProgramId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Another manufacturing program associated with the manufacturing program.

    This is a relationship field.

-   **Relationship Name**: RelatedManufacturingProgram
-   **Relationship Type**: Lookup
-   **Refers To**: ManufacturingProgram

### StartDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The start date of the manufacturing program.

### Status

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the status of the manufacturing program.
-   **Default value**: `Draft`
-   **Possible values**:

    -   `Active`
    -   `Draft`
    -   `Inactive`

