---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3d6731c8f7736159cd02051db9996302646baa661089ae7141044a8d6c4a7e2c
title: DecisionTable
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-decisiontable.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-decisiontable.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: abb8a9deead0fe7ab0f4be9fd2b7245e387905b3cf77e57e49472d59441e070a
products:
  - Salesforce Platform
---

# DecisionTable

Represents the information about a decision table. Use an input fields criteria to define when a decision table must provide outcomes.

For more information, see DecisionTable in the *Industries Common Resources Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ConditionCriteria`|Condition Criteria|string| |255| | |
|`ConditionType`|Condition Type|picklist| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|textarea| |1000| | |
|`DeveloperName`|API Name|string| |80| | |
|`Id`|Decision Table ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastSyncDate`|Last Refreshed Date|datetime| | | | |
|`MasterLabel`|Label|string| |80| | |
|`NamespacePrefix`|Namespace Prefix|string| |15| | |
|`SetupName`|Name|string| |120| | |
|`SourceObject`|Source Object|string| |120| | |
|`Status`|Status|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

