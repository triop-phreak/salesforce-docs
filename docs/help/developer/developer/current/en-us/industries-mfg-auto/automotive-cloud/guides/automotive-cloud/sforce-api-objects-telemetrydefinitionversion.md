---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5a6d509e1b5b0ef12727f38bd71c04a2aa68d5d6009a391923a827106663aef3
title: TelemetryDefinitionVersion
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/automotive-cloud/guides/automotive-cloud/sforce-api-objects-telemetrydefinitionversion.md
canonical_url: https://developer.salesforce.com/docs/industries/automotive-cloud/guide/sforce-api-objects-telemetrydefinitionversion.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b74435959aaed1d897ba056cdb23e39fe29d5928a68f217527bba0cf4daf0bb3
products:
  - Automotive
---

# TelemetryDefinitionVersion

Represents a version of the structure of a telemetry signal sent from a connected asset or vehicle. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### `Description`

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The description of the telemetry definition version.

### `IsActive`

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the telemetry definition version is active (true) or not (false). The default value is `false`.

### `Language`

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort
-   **Description**: The language of the telemetry definition version. Possible values are:

-   `en_IN`—English (Indian)
-   `en_US`—English

### `TelemetryComponentStructure`

-   **Type**: base64
-   **Properties**: Create, Nillable, Update
-   **Description**: The structure of the components in the telemetry definition that send signals, represented in a JSON format.

### `TelemetryDefinitionId`

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The telemetry definition that's associated with the telemetry definition version. This field is a relationship field.
-   **Relationship Name**: TelemetryDefinition
-   **Refers To**: TelemetryDefinition

### `VersionNumber`

-   **Type**: int
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The version number of the telemetry definition version.

