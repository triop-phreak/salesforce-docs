---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 98130e7e97d30cf0983ad89253a79203043a192def1306cf9dd4bcd8bbfddb9e
title: CnfgItemTypeIdentRule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/tooling-apis/tooling-api-objects-cnfgitemtypeidentrule.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/tooling-api-objects-cnfgitemtypeidentrule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 40e895e3d1aceefcf248247b586f0b89ea9a6c8e23665ee6bed683f8bd69aaee
products:
  - Agentforce IT Service
---

# CnfgItemTypeIdentRule

Represents the definition of a rule used to identify whether a configuration item (CI) already exists in the CMDB or needs to be created as a new record. For example, an identification rule can check if an application server with the same host name and IP address already exists in CMDB. This object is available in API version 66.0 and later.

## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `search()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE, GET, HEAD, PATCH, POST, Query`

## Fields

### AttributePurpose

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Purpose of the attributes used by the identification rule.

### ConfigurationItemTypeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Configuration item type associated with the identification rule.

### Description

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Description of the identification rule.

### DeveloperName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The unique name of the object in the API. This name can contain only underscores and alphanumeric characters, and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. In managed packages, this field prevents naming conflicts on package installations. With this field, a developer can change the object's name in a managed package and the changes are reflected in a subscriber's organization. This field is automatically generated, but you can supply your own value if you create the record using the API. When creating large sets of data, always specify a unique DeveloperName for each record. If no DeveloperName is specified, performance may slow while Salesforce generates one for each record.

### IsActive

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the identification rule is active.

### MasterLabel

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The label for this configuration item type identification rule value. This display value is the internal label that doesn't get translated.

### RuleName

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: Unique name of the identification rule.

