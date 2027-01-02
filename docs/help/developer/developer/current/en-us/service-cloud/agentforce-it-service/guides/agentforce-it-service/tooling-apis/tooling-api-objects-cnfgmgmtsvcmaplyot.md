---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 58d5d4e9717cc58be6c73128d97baa2d343e2057f319cddbec88ed29ce33ed86
title: CnfgMgmtSvcMapLyot
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/tooling-apis/tooling-api-objects-cnfgmgmtsvcmaplyot.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/tooling-api-objects-cnfgmgmtsvcmaplyot.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ebb01344ea8d56b801fd4e199b0943b30fd8ffbe90ff7c9acc549f1ce5fc7a5f
products:
  - Agentforce IT Service
---

# CnfgMgmtSvcMapLyot

Represents the business specific layout in a service map. A layout specifies which configuration item types and relationship types are included or excluded. The layout also specifies whether IP-level connections are shown. Use map layouts to create different service map perspectives. For example, infrastructure, communication, or outage impact. This object is available in API version 66.0 and later.

## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE, GET, HEAD, PATCH, POST, Query`

## Fields

### DeveloperName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The unique name of the object in the API. This name can contain only underscores and alphanumeric characters, and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. In managed packages, this field prevents naming conflicts on package installations. With this field, a developer can change the object's name in a managed package and the changes are reflected in a subscriber's organization. This field is automatically generated, but you can supply your own value if you create the record using the API. When creating large sets of data, always specify a unique DeveloperName for each record. If no DeveloperName is specified, performance may slow while Salesforce generates one for each record.

### IncludesExternalCnfgItms

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the service map layout includes discovered configuration items that aren't present in CMDB (true) or not (false).
-   **Default value**: `false`

### InternalName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Unique system-generated name that identifies the service map layout for backend operations and integration references.

### IsActive

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the service map layout is currently active (true) or not (false).
-   **Default value**: `true`

### IsPredefinedSvcMapLyot

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the service map layout is a predefined layout (true) or not (false).
-   **Default value**: `true`

### MasterLabel

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The label for this configuration management service map layout value. This display value is the internal label that doesn't get translated.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Name of the service map layout.

