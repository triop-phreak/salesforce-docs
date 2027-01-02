---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4b57b42c853a93d48b1cadfeb3fd34e8a4ec15b69e2856684be84449ff0cc756
title: CnfgItemTypeRelationDef
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/tooling-apis/tooling-api-objects-cnfgitemtyperelationdef.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/tooling-api-objects-cnfgitemtyperelationdef.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0a61599be28bc0b6c3ec04072c75336ef36d26f0615ff96e788ab3b01a801d26
products:
  - Agentforce IT Service
---

# CnfgItemTypeRelationDef

Represents how the configuration items are related to each other within a CMDB. For example, Payroll Application RUNS ON App1 WebServer. This object is available in API version 65.0 and later.

## Supported SOAP API Calls

`create()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`GET, HEAD, PATCH, POST, Query`

## Fields

### CnfgMgmtRelationTypeDefId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The predefined configuration management relationship type that's used to map a source and a target configuration item type. This field is a relationship field.
-   **Relationship Name**: CnfgMgmtRelationTypeDef
-   **Refers To**: CnfgMgmtRelationTypeDef

### DeveloperName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The unique name of the object in the API. This name can contain only underscores and alphanumeric characters, and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. In managed packages, this field prevents naming conflicts on package installations. With this field, a developer can change the object's name in a managed package and the changes are reflected in a subscriber's organization. This field is automatically generated, but you can supply your own value if you create the record using the API. When creating large sets of data, always specify a unique DeveloperName for each record. If no DeveloperName is specified, performance may slow while Salesforce generates one for each record.

### Language

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The combined language and locale ISO code, which controls the language of the configuration item type relation definition.

### MasterLabel

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The label for this configuration item type relation definition value. This display value is the internal label that doesn't get translated.

### SourceConfigurationItemTypeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The source configuration item type that's related to a target configuration item type via a predefined configuration management relationship type. This field is a relationship field.
-   **Relationship Name**: SourceConfigurationItemType
-   **Refers To**: CnfgItemTypeDef

### TargetConfigurationItemTypeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The target configuration item type that's related to a source configuration item type via a predefined configuration management relationship type. This field is a relationship field.
-   **Relationship Name**: TargetConfigurationItemType
-   **Refers To**: CnfgItemTypeDef

