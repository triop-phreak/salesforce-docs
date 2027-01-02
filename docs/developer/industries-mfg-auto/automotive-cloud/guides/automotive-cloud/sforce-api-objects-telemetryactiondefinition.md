---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b0a30b90d989a57c8695e984b20f99b559f381544820f452ed6d3cf6dffdc2b9
title: TelemetryActionDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/automotive-cloud/guides/automotive-cloud/sforce-api-objects-telemetryactiondefinition.md
canonical_url: https://developer.salesforce.com/docs/industries/automotive-cloud/guide/sforce-api-objects-telemetryactiondefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9cf8091f220c37874aad23aa39283fcf86fd11d91e5fdfe6515736cc3bb7b515
products:
  - Automotive
---

# TelemetryActionDefinition

Represents the action taken on a telemetry signal sent from a connected asset or vehicle, such as getting the current status of a vehicle or its component, or sending a request to perform a remote action on the vehicle or its component. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### `ActionName`

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The full name of the action related to a telemetry definition.

### `Description`

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The description of the telemetry action definition.

### `ExecutionProcedureIdentifier`

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The unique identifier for the execution procedure that completes the telemetry action related processes.

### `IsActive`

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the action is active (true) or not (false). The default value is `false`.

### `Language`

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort
-   **Description**: The language of the telemetry action definition. Possible values are:

-   `en_IN`—English (Indian)
-   `en_US`—English

### `TelemetryDefinitionVersionId`

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The telemetry definition version related to the action. This field is a relationship field.
-   **Relationship Name**: TelemetryDefinitionVersion
-   **Refers To**: TelemetryDefinitionVersion

