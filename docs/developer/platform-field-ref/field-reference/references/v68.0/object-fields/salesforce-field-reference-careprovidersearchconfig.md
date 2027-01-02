---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b344cf5a432186f81e5d6673ba091cf44b0643dcfef48748989c5290679faa67
title: CareProviderSearchConfig
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-careprovidersearchconfig.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-careprovidersearchconfig.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4ae7819f1209e901a28a4d60f87d0a43f3a019e920724f36413527bbd8bd2a1a
products:
  - Salesforce Platform
---

# CareProviderSearchConfig

Represents fields that can appear in provider search results. Use this object to specify fields in arbitrary objects (source) that are made available in the search object (target). This object is available in API version 48.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see CareProviderSearchConfig in the *Agentforce Health Developer Guide* and *Agentforce Life Sciences Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DeveloperName`|Name|string| |80| | |
|`Id`|Care Provider Search Config ID|id| |18| | |
|`IsActive`|Is Active|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MappedObject`|Mapped Object|picklist| |255| | |
|`MasterLabel`|Label|string| |80| | |
|`SourceField`|Source Field|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TargetField`|Target Field|string| |255| | |

