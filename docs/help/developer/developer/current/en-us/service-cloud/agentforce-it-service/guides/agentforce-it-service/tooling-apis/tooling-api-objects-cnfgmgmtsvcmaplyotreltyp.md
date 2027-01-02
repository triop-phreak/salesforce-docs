---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 62ae0e1226f062a4e21db10673753c8b5df758f438feee3951deeedc8d611cf4
title: CnfgMgmtSvcMapLyotRelTyp
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/tooling-apis/tooling-api-objects-cnfgmgmtsvcmaplyotreltyp.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/tooling-api-objects-cnfgmgmtsvcmaplyotreltyp.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: add79e4a46a0f285771aab949ade855459cf8335572921c81c54417ff1a10821
products:
  - Agentforce IT Service
---

# CnfgMgmtSvcMapLyotRelTyp

Represents the relationship between a service map and a configuration item relationship type definition. Use this mapping to include specific relationship types in a map. For example, a service topology map can include runs on, hosted on, and served by. This object is available in API version 66.0 and later.

## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE, GET, HEAD, PATCH, POST, Query`

## Fields

### CnfgMgmtRelationTypeDefId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Relationship type included in the service map layout.

### CnfgMgmtSvcMapLyotId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Service map layout in which the relationship is included.

### DeveloperName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The unique name of the object in the API. This name can contain only underscores and alphanumeric characters, and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. In managed packages, this field prevents naming conflicts on package installations. With this field, a developer can change the object's name in a managed package and the changes are reflected in a subscriber's organization. This field is automatically generated, but you can supply your own value if you create the record using the API. When creating large sets of data, always specify a unique DeveloperName for each record. If no DeveloperName is specified, performance may slow while Salesforce generates one for each record.

### IsActive

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the relationship between a service map layout and a configuration item relationship type is active (true) or not (false).
-   **Default value**: `true`

### MasterLabel

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The label for this configuration management service map layout relation type value. This display value is the internal label that doesn't get translated.

