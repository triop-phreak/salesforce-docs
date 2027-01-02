---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f4795c0bd0b7c66b2ab21d895c3d6048f05e8378744758d575ecba80105cb115
title: AcctMgrTargetMeasure
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/manufacturing-standard-object-account-manager-target-measure.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/manufacturing-standard-object-account-manager-target-measure.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ea797fa933bf87f9dab0c3525ad9c1aaf0ae1cf67f74f147bf7c98966bc592ac
products:
  - Manufacturing
---

# AcctMgrTargetMeasure

Represents the type of measure for an account manager target. This object is a dynamic pick list table, which is referenced in account manager target. It is available in API version 49.0 and later.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

## Fields

### ApiName

-   **Type**: string
-   **Properties**: Filter, Group, idLookup, Sort
-   **Description**: The API name of the measure type.

### IsDefault

-   **Type**: boolean
-   **Properties**: Defaulted on create, Filter, Group, Sort
-   **Description**: Specifies whether the measure type is `Currency (false)` or `Other (true)`.
-   **Default value**: `false`

### MasterLabel

-   **Type**: string
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The name of the account manager target.

### MeasureType

-   **Type**: picklist
-   **Properties**: Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
-   **Description**: This field has two predefined measure types for an account manager target. The
-   **Possible values**:

    -   `Currency`
    -   `Other`

### SortOrder

-   **Type**: int
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The order of sorting the values in `AcctMgrTargetMeasure`.

