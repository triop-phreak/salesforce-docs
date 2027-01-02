---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 99c25b562ac97591ecb572ef1c2c7b9fa7776eb5ed6561de43e13356fa6f0cae
title: RevenueSourceCategoryConfig
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/tooling-api-objects-revenuesourcecategoryconfig.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/tooling-api-objects-revenuesourcecategoryconfig.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3d04afacc08b90c73bda757ed86468132ddeebabd40907c8f40e7f76e49325a4
products:
  - Financial Services
---

# RevenueSourceCategoryConfig

Represents the Revenue Data Source-related stage information and the revenue metric that you want to measure and track. This object is available in API version 57.0 and later.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE, GET, HEAD, PATCH, POST, Query`

## Special Access Rules

RevenueIntelligenceFinsAddOn and FinancialServiceCloudStandardAddOn licenses are required to access this object in your org. To view, create, edit, and delete records, the user requires ManageFSCAnalytics and RevenueIntelligenceUser permission set.

## Fields

### ClosedDateFieldName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The name of the field from Revenue Data Source that stores the opportunity close date.

### ClosedLostStageOption

-   **Type**: textarea
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The options that represent the Closed Lost stage.

### ClosedWonStageOption

-   **Type**: textarea
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The options that represent the Closed Won stage.

### DeveloperName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The unique name of the object in the API. This name can contain only underscores and alphanumeric characters, and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. In managed packages, this field prevents naming conflicts on package installations. With this field, a developer can change the object’s name in a managed package and the changes are reflected in a subscriber’s organization. Label is **Record Type Name**.

### IsActive

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the category configurations are active `(true)` or not `(false)`

    until the maximum active categories is reached. After that, the default value of this field is set to `False`.

-   **Default value**: `true`

### IsDraft

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the configuration is available in the analytics app (false) or not (true).

    For internal use only.


### Language

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The language of the revenue source category object.

    Possible values are the supported languages in Financial Services Cloud.


### MasterLabel

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: Label for the revenue source category configuration. In the UI, this field is Revenue Source Category Configuration.

### RevenueDataSourceFieldName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The name of the field from Revenue Data Source that stores the revenue details as either amount or quantity.

### RevenueDataSourceId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The revenue data source record associated with this record.

    This field is a relationship field.

-   **Relationship Name**: RevenueDataSource
-   **Relationship Type**: Lookup
-   **Refers To**: RevenueSourceObjectConfig

### StageFieldName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The name of the field from Revenue Data Source that stores the stage picklist values.

