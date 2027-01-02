---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 80899e74dac7b5062d5d339873456e26558c32ec69c597c6db365f5b2ce01fd8
title: CnfgItemTypeIdentFieldMap
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/tooling-apis/tooling-api-objects-cnfgitemtypeidentfieldmap.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/tooling-api-objects-cnfgitemtypeidentfieldmap.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8a8e5b9dfed42b199fe24bf535c89edfbb082c2fdb526d109fe79540cd5c1cfd
products:
  - Agentforce IT Service
---

# CnfgItemTypeIdentFieldMap

Represents the mapping of configuration item attributes used in an identification rule to evaluate whether a discovered item already exists in CMDB. For example, an identification rule for a Linux Server may use host name and MAC address as identification field mappings. This object is available in API version 66.0 and later.

## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE, GET, HEAD, PATCH, POST, Query`

## Fields

### AttributePurpose

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Specifies how the attribute is used within the identification rule. Identification refers to using the attribute to match and identify existing configuration items during discovery. Expression refers to using the attribute in logical conditions to determine whether an identification rule should be applied.
-   **Possible values**:

    -   `Identification`
    -   `Expression`

### CnfgItemTypeAttrRelDefId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Reference of the configuration item attribute associated with this mapping.

### CnfgItemTypeIdentRuleId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: ID of the identification rule to which the field mapping belongs.

### DeveloperName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The unique name of the object in the API. This name can contain only underscores and alphanumeric characters, and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. In managed packages, this field prevents naming conflicts on package installations. With this field, a developer can change the object's name in a managed package and the changes are reflected in a subscriber's organization. This field is automatically generated, but you can supply your own value if you create the record using the API. When creating large sets of data, always specify a unique DeveloperName for each record. If no DeveloperName is specified, performance may slow while Salesforce generates one for each record.

### MasterLabel

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The label for this configuration item type identification field mapping value. This display value is the internal label that doesn't get translated.

