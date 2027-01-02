---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5d9739edb04ef2975fdc8e2e12dd8e2136e3d5d4a6cf867ecfa38f9f85dd12f9
title: CnfgItemAttrSetDef
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/tooling-apis/tooling-api-objects-cnfgitemattrsetdef.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/tooling-api-objects-cnfgitemattrsetdef.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bd555ced0e6cd998817d0dd2db42a97503654bfde5d97edede0cf3e96a585e4b
products:
  - Agentforce IT Service
---

# CnfgItemAttrSetDef

Represents the definition of a logical grouping of configuration item attributes that's used to display similar attributes together. For example, Stakeholder attribute set has the attributes owner, business owner, escalation group, and support group This object is available in API version 65.0 and later.

## Supported SOAP API Calls

`create()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`GET, HEAD, PATCH, POST, Query`

## Fields

### DeveloperName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The unique name of the object in the API. This name can contain only underscores and alphanumeric characters, and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. In managed packages, this field prevents naming conflicts on package installations. With this field, a developer can change the object's name in a managed package and the changes are reflected in a subscriber's organization. This field is automatically generated, but you can supply your own value if you create the record using the API. When creating large sets of data, always specify a unique DeveloperName for each record. If no DeveloperName is specified, performance may slow while Salesforce generates one for each record.

### IsActive

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the configuration item attribute display group is active (true) or not (false).
-   **Default value**: `false`

### IsCustom

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the configuration item attribute set definition was created specifically in your org.
-   **Default value**: `false`

### Language

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The combined language and locale ISO code, which controls the language of the configuration item attribute set definition.

### MasterLabel

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The label for this configuration item attribute set definition value. This display value is the internal label that doesn't get translated.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The name of the configuration item attribute display group.

### SequenceNumber

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, Sort
-   **Description**: The sequence in which an attribute group is displayed for a configuration item.

