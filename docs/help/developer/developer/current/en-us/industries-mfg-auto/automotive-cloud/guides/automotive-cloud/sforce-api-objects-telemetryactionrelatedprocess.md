---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6eaa0a6c42f31a394993308554a6af2c891b68a4b9cb6a95d66d6b08559a9dc2
title: TelemetryActionRelatedProcess
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/automotive-cloud/guides/automotive-cloud/sforce-api-objects-telemetryactionrelatedprocess.md
canonical_url: https://developer.salesforce.com/docs/industries/automotive-cloud/guide/sforce-api-objects-telemetryactionrelatedprocess.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b132a9e5db1bacafd8d3ef1be736d6822659d6a7769b320c8bce7ebd55e8984d
products:
  - Automotive
---

# TelemetryActionRelatedProcess

Represents the relationship between a telemetry action and a process triggered by the action such as a service catalog item definition or a product. This object is available in API version 65.0 and later.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`

## Fields

### `Name`

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the telemetry action related process.

### `RelatedProcessId`

-   **Type**: reference
-   **Properties**: Filter, Group, Sort
-   **Description**: The process triggered by the action defined for a telemetry definition. This field is a polymorphic relationship field.
-   **Relationship Name**: RelatedProcess
-   **Refers To**: Product2, SvcCatalogItemDef

### `TelemetryActionDefinitionId`

-   **Type**: reference
-   **Properties**: Filter, Group, Sort
-   **Description**: The action related to a telemetry definition. This field is a relationship field.
-   **Relationship Name**: TelemetryActionDefinition
-   **Refers To**: TelemetryActionDefinition

