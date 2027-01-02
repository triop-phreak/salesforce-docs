---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 26a326eae14a8590de01f7bca2ae9fd024b30107f3e2edd261e90e6bfc57f248
title: CallCenterRoutingMap
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-callcenterroutingmap.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-callcenterroutingmap.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9acffbc22e70dc4932b4d4d63408672f54f1dedfe33d12d57af093f28a8d5dde
products:
  - Salesforce Platform
---

# CallCenterRoutingMap

Stores a mapping between a user or queue in a Salesforce org to a user or queue in an external system’s call center. This object is available in API version 53.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [CallCenterRoutingMap](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_callcenterroutingmap.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CallCenterId`|Call Center ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DeveloperName`|Call Center Routing Map Name|string| |80| | |
|`ExternalId`|External Id|string| |255| | |
|`Id`|Call Center Routing Map ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Call Center Routing Map Label|string| |80| | |
|`QuickConnect`|Quick Connect|string| |255| | |
|`ReferenceRecordId`|ReferenceRecord ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

