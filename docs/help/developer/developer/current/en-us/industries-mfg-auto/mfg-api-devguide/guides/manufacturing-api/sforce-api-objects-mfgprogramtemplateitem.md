---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8f2aa4e4ea8be7772d60706adde49acc45ab71df812058c9a608b945dded3c9b
title: MfgProgramTemplateItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/sforce-api-objects-mfgprogramtemplateitem.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-mfgprogramtemplateitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e77750a162188376ced095b8335adf6dd32ce13499e706e6472f8f75de4e1798
products:
  - Manufacturing
---

# MfgProgramTemplateItem

Represents information about the transformation type associated with a manufacturing program template. This object is available in API version 55.0 and later.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### AdvAccountForecastSetId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The forecast set associated with the transformation.

    This is a relationship field.

-   **Relationship Name**: AdvAccountForecastSet
-   **Relationship Type**: Lookup
-   **Refers To**: AdvAccountForecastSet

### ContextDefinition

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The context definition that defines how data is mapped and transformed to the target object, such as an opportunity or account.

### Description

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The description of the manufacturing program template item.

### MfgProgramTemplateId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The manufacturing program template associated with the template item.

    This is a relationship field.

-   **Relationship Name**: MfgProgramTemplate
-   **Relationship Type**: Lookup
-   **Refers To**: MfgProgramTemplate

### SourceContextMappingName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The context mapping that defines how data is mapped from a list of facts(Input Data) to create structured information.

### TargetContextMappingName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The context mapping that defines how the structured data is saved to the target object, such as an opportunity or sales agreement.

### TemplateItemName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The name of the manufacturing program template item.

### TransformationDisplayOrder

-   **Type**: int
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The display order of the transformation in the manufacturing program template.

### TransformationType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Specifies the type of transformation.
-   **Possible values**:

    -   `BusinessTransformation`
    -   `ForecastSetRelation`

