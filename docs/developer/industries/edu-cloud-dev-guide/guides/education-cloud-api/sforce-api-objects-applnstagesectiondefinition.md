---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f44c56b2befa82fd24c863d28ca0adde97416eee146705c98e80aead44362f2b
title: ApplnStageSectionDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/sforce-api-objects-applnstagesectiondefinition.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-applnstagesectiondefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0fd59f7ff3ac60b02faf3fadc3bcf613aaad3058cbdf0be4b52466967d37f4e3
products:
  - Education
---

# ApplnStageSectionDefinition

Represents a junction between an application stage definition and application section definition. This object is available in API version 59.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ApplicationSectionDefinitionId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The Application Section Definition associated with the Application Stage Section Definition.

    This field is a relationship field.

-   **Relationship Name**: ApplicationSectionDefinition
-   **Relationship Type**: Lookup
-   **Refers To**: ApplicationSectionDefinition

### ApplicationStageDefinitionId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The Application Stage Definition associated with the Application Stage Section Definition.

    This field is a relationship field.

-   **Relationship Name**: ApplicationStageDefinition
-   **Relationship Type**: Lookup
-   **Refers To**: ApplicationStageDefinition

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the Application Stage Section Definition.

### Type

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the type of the Application Stage Section Definition.
-   **Possible values**:

    -   `Recruitment and Admissions`

