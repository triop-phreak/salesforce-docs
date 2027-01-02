---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eb484a7ac7e1ef1e412ac07dc78d55f546f384a5c8d85e8ff26f9f68fe1c7d5b
title: TelemetryDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/automotive-cloud/guides/automotive-cloud/sforce-api-objects-telemetrydefinition.md
canonical_url: https://developer.salesforce.com/docs/industries/automotive-cloud/guide/sforce-api-objects-telemetrydefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 52ae06b8c619dc067cb0c80b2bae0ce409d4eef9522d1be0a36d218107b29689
products:
  - Automotive
---

# TelemetryDefinition

Represents the definition of the structure of a telemetry signal sent from a connected asset or vehicle. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### `Description`

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The description of the telemetry definition.

### `IsTemplate`

-   **Type**: boolean
-   **Properties**: Defaulted on create, Filter, Group, Sort
-   **Description**: Indicates whether the telemetry definition is a template (true) or not (false). The default value is `false`.

### `LatestVersionId`

-   **Type**: reference
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The latest version of the telemetry definition. The telemetry definition version with the highest version number is the latest. This field is a relationship field.
-   **Relationship Name**: LatestVersion
-   **Refers To**: TelemetryDefinitionVersion

### `Language`

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort
-   **Description**: The language of the telemetry definition. Possible values are:

-   `en_IN`—English (Indian)
-   `en_US`—English

### `UsageType`

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: The usage type of the telemetry definition. Possible values are:

-   `ConnectedAsset`—Connected Asset
-   `ConnectedVehicle`—Connected Vehicle

