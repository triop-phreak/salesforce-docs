---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cdbadb52366c7816cfd44ace49174783e03dfdbb6fef5ce8d40b31a7077f93b7
title: TelemetryActnDefStepAttr
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/automotive-cloud/guides/automotive-cloud/sforce-api-objects-telemetryactndefstepattr.md
canonical_url: https://developer.salesforce.com/docs/industries/automotive-cloud/guide/sforce-api-objects-telemetryactndefstepattr.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d484456f2e750040e72135c8ab336dff705270770422240e3e4a6951a9a51aad
products:
  - Automotive
---

# TelemetryActnDefStepAttr

Represents the attributes of a telemetry action definition step. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### `AllowedValues`

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The allowed values for the telemetry action definition step attribute.

### `AttributeName`

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The name of the telemetry action definition step attribute.

### `DataType`

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: The data type of the telemetry action definition step attribute. Possible values are:

-   `Boolean`
-   `Double`
-   `Float`
-   `Int16`
-   `Int32`
-   `Int8`
-   `Integer`
-   `String`
-   `Uint16`
-   `Uint32`
-   `Uint64`
-   `Uint8`

### `Description`

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The description of the telemetry action definition step attribute.

### `DeveloperName`

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The name of the telemetry action definition step attribute.

### `Language`

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort
-   **Description**: The language of the telemetry action definition step attribute. Possible values are:

-   `en_IN`—English (Indian)
-   `en_US`—English

### `MaximumValue`

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The maximum value allowed for the telemetry action definition step attribute.

### `MinimumValue`

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The minimum value allowed for the telemetry action definition step attribute.

### `TelemetryActnDefStepId`

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The telemetry action definition step that this attribute belongs to. This field is a relationship field.
-   **Relationship Name**: TelemetryActnDefStep
-   **Refers To**: TelemetryActionDefStep

### `Type`

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: The type of the telemetry action definition step attribute.

### `UnitOfMeasure`

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The unit of measure of the telemetry action definition step attribute.

