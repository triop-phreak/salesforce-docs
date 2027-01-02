---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4a37fc24a4ec29c4e63e2fce1c0ac6892866010a350a4976d60230d0722b3952
title: SlaProcess
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-slaprocess.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-slaprocess.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4b33c24f015f9f1ec4608c8716d90de9dba7f949e8d1379887ead3b01f6fe8d4
products:
  - Salesforce Platform
---

# SlaProcess

Represents an entitlement process associated with an Entitlement. This object is available in API version 19.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [SlaProcess](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_slaprocess.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BusinessHoursId`|Business Hours ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|textarea| |255| | |
|`Id`|Entitlement Process ID|id| |18| | |
|`IsActive`|Active|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Entitlement Process Name|string| |120| | |
|`NameNorm`|Name|string| |240| | |
|`SobjectType`|Entitlement Process Type|picklist| |40| | |
|`StartDateField`|Custom Field Definition ID|picklist| |40| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

