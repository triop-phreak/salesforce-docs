---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b922879197ab1ea4373b06213ea5080dde0631aabc305b2bf0f3450fe8dac27c
title: SvcCatalogItemDependency
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-svccatalogitemdependency.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-svccatalogitemdependency.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c0b11944e9a9bc3459fa6c73c3e1dc401cff66a25d3a0d8a06fa04690376b07f
products:
  - Financial Services
---

# SvcCatalogItemDependency

Represents a collection of records that indicate the dependencies of a service process. This object is available in API version 57.0 and later.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### DependencyReferenceId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The object that's associated with the dependency.

    This field is a polymorphic relationship field.

-   **Relationship Name**: DependencyReference
-   **Relationship Type**: Lookup
-   **Refers To**: ApexClass, IntegrationProviderDef, OmniScriptConfig

### ProcessStepName

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The name of the step in the creation process of the service process definition.

    Available in API version 62.0 and later.

-   **Possible values**:

    -   `FulfillmentFlow`
    -   `IntegrationDefinition`
    -   `Preprocessor`
    -   `RequestForm`

### Type

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: The type of dependency.
-   **Possible values**:

    -   `FlowDefinition`—Flow Definition
    -   `IntegrationProviderDef`—Integration Provider Definition
    -   `OmniScriptConfig`—Omni Script Configuration
    -   `PreprocessorApexClass`—Preprocessor Apex Class

