---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 59ded326c5aa11415e7de5a30429d45afc60c37a4ef3bc5314538489bdfdb1d4
title: CnfgMgmtCiSourceDef
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/tooling-apis/tooling-api-objects-cnfgmgmtcisourcedef.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/tooling-api-objects-cnfgmgmtcisourcedef.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ad4e91a2aec1a3e07042c27b1b585d25097be368a2dfad1ebeef8a950cd51b7e
products:
  - Agentforce IT Service
---

# CnfgMgmtCiSourceDef

Represents the definition of a configuration item source from which data can be added to Configuration Management Database (CMDB). Sources include automated discovery, file import, and manual entry. This object is available in API version 67.0 and later.

## Supported SOAP API Calls

`create()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`GET, HEAD, PATCH, POST, Query`

## Fields

### Description

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Stores the description of the configuration item source definition.

### DeveloperName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The unique name of the object in the API. This name can contain only underscores and alphanumeric characters, and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. In managed packages, this field prevents naming conflicts on package installations. With this field, a developer can change the object's name in a managed package and the changes are reflected in a subscriber's organization. This field is automatically generated, but you can supply your own value if you create the record using the API. When creating large sets of data, always specify a unique DeveloperName for each record. If no DeveloperName is specified, performance may slow while Salesforce generates one for each record.

### IsActive

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the configuration item source definition is active (true) or not (false).

### IsCustom

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the configuration item source definition is custom (true) or system-defined (false).

### IsEnabled

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the configuration item source definition is available for selection when creating or updating configuration items (true) or not.

### IsIcpltCnfgItmAllowed

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether items with missing configuration item details can be tracked for review and completion before configuration items are created (true) or not (false).
-   **Default value**: `false`

### MasterLabel

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The label for this configuration management configuration item source definition value. This display value is the internal label that doesn't get translated.

### SourceApiName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Stores the unique API name of the configuration item source definition.

### SourceName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Stores the name of the configuration item source definition.

