---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c202d3b0006781785a54d5fac80a4468b4c914319294ac5d822d4fb91a5cb8dd
title: RecAlrtDataSrcExpSetDef
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-recalrtdatasrcexpsetdef.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-recalrtdatasrcexpsetdef.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 210bfcfdac79392b74f7a1fd3dc066b194ae4ad9abded382d9adee2324600fd8
products:
  - Salesforce Platform
---

# RecAlrtDataSrcExpSetDef

Represents information about the data source for a record alert and the association with an expression set definition. This object is available in API version 58.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see RecAlrtDataSrcExpSetDef in the *Industries Common Resources Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DeveloperName`|Name|string| |80| | |
|`ExpressionSetDefinitionId`|Expression Set Definition ID|reference| |18| | |
|`ExpressionSetObject`|Expression Set Object|picklist| |255| | |
|`Id`|Record Alert Data Source Expression Set Definition ID|id| |18| | |
|`IsActive`|Active|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Label|string| |80| | |
|`NamespacePrefix`|Namespace Prefix|string| |15| | |
|`RecordAlertDataSourceId`|Record Alert Data Source ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

