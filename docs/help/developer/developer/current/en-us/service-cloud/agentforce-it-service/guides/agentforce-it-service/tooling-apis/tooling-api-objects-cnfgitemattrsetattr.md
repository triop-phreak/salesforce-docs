---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3236b30ce60302e7fabb8fb429ff0342cf3b51479c05f58385ccaeaab303a755
title: CnfgItemAttrSetAttr
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/tooling-apis/tooling-api-objects-cnfgitemattrsetattr.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/tooling-api-objects-cnfgitemattrsetattr.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5e17f1e0c338a2af887e98361fce36f0b3aafa715872d20f4fee26930e557adb
products:
  - Agentforce IT Service
---

# CnfgItemAttrSetAttr

Specifies the attribute set to which an attribute belongs. For example, Stakeholders attribute set definition contains the attribute Owner. This object is available in API version 65.0 and later.

## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE, GET, HEAD, PATCH, POST, Query`

## Fields

### CnfgItemAttrDefId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The attribute of a configuration item. This field is a relationship field.
-   **Relationship Name**: CnfgItemAttrDef
-   **Refers To**: CnfgItemAttrDef

### CnfgItemAttrDplyGrpId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The display group to which a configuration item attribute belongs. This field is a relationship field.
-   **Relationship Name**: CnfgItemAttrDplyGrp
-   **Refers To**: CnfgItemAttrSetDef

### DeveloperName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The unique name of the object in the API. This name can contain only underscores and alphanumeric characters, and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. In managed packages, this field prevents naming conflicts on package installations. With this field, a developer can change the object's name in a managed package and the changes are reflected in a subscriber's organization. This field is automatically generated, but you can supply your own value if you create the record using the API. When creating large sets of data, always specify a unique DeveloperName for each record. If no DeveloperName is specified, performance may slow while Salesforce generates one for each record.

### Language

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The combined language and locale ISO code, which controls the language of the configuration item attribute set attribute.

### MasterLabel

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The label for this configuration item attribute set attribute value. This display value is the internal label that doesn't get translated.

