---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f989f322c0e24c9f501b1389e29f3f6b777e781ef49607cd37703ad50a449a1f
title: CnfgItemAttrPcklstValDef
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/tooling-apis/tooling-api-objects-cnfgitemattrpcklstvaldef.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/tooling-api-objects-cnfgitemattrpcklstvaldef.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b64caabea28b9f166feb6fe5871767ccd5d8159da511af5903e086f73a1b4b77
products:
  - Agentforce IT Service
---

# CnfgItemAttrPcklstValDef

Represents a specific value for a configuration item attribute. For example, high, medium, and low are picklist values of the attribute Business Criticality. This object is available in API version 65.0 and later.

## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE, GET, HEAD, PATCH, POST, Query`

## Fields

### CnfgItemAttrPicklistDefId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The configuration item attribute picklist definition to which this value is mapped. This field is a relationship field.
-   **Relationship Name**: CnfgItemAttrPicklistDef
-   **Refers To**: CnfgItemAttrPicklistDef

### DeveloperName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The unique name of the object in the API. This name can contain only underscores and alphanumeric characters, and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. In managed packages, this field prevents naming conflicts on package installations. With this field, a developer can change the object's name in a managed package and the changes are reflected in a subscriber's organization. This field is automatically generated, but you can supply your own value if you create the record using the API. When creating large sets of data, always specify a unique DeveloperName for each record. If no DeveloperName is specified, performance may slow while Salesforce generates one for each record.

### IsCustom

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the configuration item attribute picklist value definition was created specifically in your org.
-   **Default value**: `false`

### Language

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The combined language and locale ISO code, which controls the language of the configuration item attribute picklist value definition.

### MasterLabel

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The label for this configuration item attribute picklist value definition value. This display value is the internal label that doesn't get translated.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The name of a value for a configuration item attribute of data type picklist.

