---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 81f929c8c67e5c8394f3988b566f25698e190b89288d26bb133065a53dd67ce6
title: CareSystemFieldMapping
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-caresystemfieldmapping.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-caresystemfieldmapping.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a8dc93b51841603bd2b454cae01183bbd36cbecb99161dfa7df1983fadddcb32
products:
  - Salesforce Platform
---

# CareSystemFieldMapping

Represents a mapping from source system fields to Salesforce target entities and attributes.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see CareSystemFieldMapping in the *Agentforce Health Developer Guide* and *Agentforce Life Sciences Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DeveloperName`|Name|string| |80| | |
|`ExternalIdField`|External ID Field|string| |255| | |
|`Id`|Care System Field Mapping ID|id| |18| | |
|`IsActive`|Is Active|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Label|string| |80| | |
|`NamespacePrefix`|Namespace Prefix|string| |15| | |
|`Role`|Role|picklist| |255| | |
|`SourceSystem`|Source System|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TargetObject`|Target Object|string| |255| | |

