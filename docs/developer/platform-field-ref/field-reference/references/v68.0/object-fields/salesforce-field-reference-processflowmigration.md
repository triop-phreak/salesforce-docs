---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 85ae92503fbf4be1a90b97820a772487c94079127b5b37e5de8a7df025692208
title: ProcessFlowMigration
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-processflowmigration.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-processflowmigration.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1be155012d0857bb3720aebaf9bb4e74058b7e322ce864a6dbf4f2f2367b3b93
products:
  - Salesforce Platform
---

# ProcessFlowMigration

Represents a process's migrated criteria and the resulting migrated flow. This object is available in API version 58.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ProcessFlowMigration](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_processflowmigration.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DeveloperName`|Name|string| |80| | |
|`Id`|Process Flow Migration ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Label|string| |80| | |
|`MigratedCriteriaLabel`|Migrated Criteria Label|string| |255| | |
|`MigratedCriteriaName`|Migrated Criteria Name|string| |255| | |
|`NamespacePrefix`|Namespace Prefix|string| |15| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

