---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4517221dd3f9c43089f0de4e421215ae354d484df248300ac5366088f69061de
title: CnfgMgmtSvcMapLyotItmTyp
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/tooling-apis/tooling-api-objects-cnfgmgmtsvcmaplyotitmtyp.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/tooling-api-objects-cnfgmgmtsvcmaplyotitmtyp.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 13ef0f126d4b444852d885456b333fb9dccaf5be3786a584e6f3eee59290d9b0
products:
  - Agentforce IT Service
---

# CnfgMgmtSvcMapLyotItmTyp

Represents the relationship between a service map layout and a configuration item type definition. Use this mapping to include specific configuration item types in a map. For example, an infrastructure map can include servers, databases, and load balancers. This object is available in API version 66.0 and later.

## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE, GET, HEAD, PATCH, POST, Query`

## Fields

### CnfgItemTypeDefId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Configuration item type included in the service map layout.

### CnfgMgmtSvcMapLyotId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Service map layout in which the configuration item type is included.

### DeveloperName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The unique name of the object in the API. This name can contain only underscores and alphanumeric characters, and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. In managed packages, this field prevents naming conflicts on package installations. With this field, a developer can change the object's name in a managed package and the changes are reflected in a subscriber's organization. This field is automatically generated, but you can supply your own value if you create the record using the API. When creating large sets of data, always specify a unique DeveloperName for each record. If no DeveloperName is specified, performance may slow while Salesforce generates one for each record.

### IsActive

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the relationship between a service map layout and a configuration item type is active (true) or not (false).

### MasterLabel

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The label for this configuration management service map layout item type value. This display value is the internal label that doesn't get translated.

