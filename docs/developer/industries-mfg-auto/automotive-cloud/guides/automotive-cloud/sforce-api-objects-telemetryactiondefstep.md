---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c2cdeabb3a3b9564d74dc791617fd2340ef7207b30719803cd45b4ec439d6ea0
title: TelemetryActionDefStep
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/automotive-cloud/guides/automotive-cloud/sforce-api-objects-telemetryactiondefstep.md
canonical_url: https://developer.salesforce.com/docs/industries/automotive-cloud/guide/sforce-api-objects-telemetryactiondefstep.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c087e20ab740445219c6595aaa8dcfdb14907341684ea8d08fe0276c1eb44afc
products:
  - Automotive
---

# TelemetryActionDefStep

Represents a step in the action for a telemetry signal definition. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### `GroupName`

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The name of the group that the telemetry action definition step belongs to. Steps in a group are shown together in an intake form.

### `Language`

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort
-   **Description**: The language of the telemetry action definition step. Possible values are:

-   `en_IN`—English (Indian)
-   `en_US`—English

### `OperationType`

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Specifies the type of the operation that's performed in the telemetry action definition step. Possible values are: `Retrieve`, or `Submit`.

### `RemoteEndPointUrl`

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The URL of the remote end point to which a request is shared to execute the telemetry action step.

### `SequenceNumber`

-   **Type**: int
-   **Properties**: Filter, Group, Sort
-   **Description**: The sequence number of a step in the action related to a telemetry definition.

### `TargetComponentPath`

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The hierarchical path representing the target component in the telemetry system of a connected asset or vehicle where the action is targeted.

### `TelemetryActionDefinitionId`

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The telemetry action definition related to the step. This field is a relationship field.
-   **Relationship Name**: TelemetryActionDefinition
-   **Refers To**: TelemetryActionDefinition

