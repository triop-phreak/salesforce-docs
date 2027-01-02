---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 57047ff0b6c24c872e3dd9e1d90ed23ecee443cbca0f9d4ce3b4db2b8bec7175
title: ApexTestQueueItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-apextestqueueitem.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-apextestqueueitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3d552ae58803f76bac2617d6e882f948d91d910602fdcdcc1d757d241dec6648
products:
  - Salesforce Platform
---

# ApexTestQueueItem

Represents a single Apex class in the Apex job queue. This object is available in API version 23.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ApexTestQueueItem](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_apextestqueueitem.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ApexClassId`|Class ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`ExtendedStatus`|Status Detail|string| |1000| | |
|`Id`|Apex Test Queue Item ID|id| |18| | |
|`ParentJobId`|Apex Job ID|reference| |18| | |
|`ShouldSkipCodeCoverage`|Should Skip Code Coverage|boolean| | | | |
|`Status`|Status|picklist| |40| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TestRunResultId`|Apex Test Run Result ID|reference| |18| | |

