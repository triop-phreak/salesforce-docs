---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4178a3a6e83bef906f63f1fe2775337c247e909889a1589876a7ffb2770c37b5
title: AccountRelationshipShareRule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-accountrelationshipsharerule.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-accountrelationshipsharerule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ec0ac235f76f599a889fd0822ff68915b8dbdd234a0ef6f12ff9fa97eb7a0de6
products:
  - Salesforce Platform
---

# AccountRelationshipShareRule

Represents the rule that determines which object records are shared, how they are shared, the account relationship type that shares the records, and the level of access granted to the records. This object is available in API version 45.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [AccountRelationshipShareRule](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_accountrelationshipsharerule.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccessLevel`|Access Level|picklist| |255| | |
|`AccountToCriteriaField`|Account To Criteria Field|picklist| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|textarea| |1000| | |
|`DeveloperName`|Developer Name|string| |80| | |
|`EntityType`|Object Type|picklist| |255| | |
|`Id`|Account Relationship Data Sharing Rule ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Label|string| |80| | |
|`NamespacePrefix`|Namespace Prefix|string| |15| | |
|`StaticFormulaCriteria`|Static Formula Criteria|string| |1333| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Type`|Account Relationship Type|picklist| |40| | |

