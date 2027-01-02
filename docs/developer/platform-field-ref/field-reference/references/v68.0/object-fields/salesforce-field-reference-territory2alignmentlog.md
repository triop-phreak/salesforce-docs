---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: abf5eb4ebe93119e022fb669e4692b759acfb21f311691fd9b331584ab399079
title: Territory2AlignmentLog
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-territory2alignmentlog.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-territory2alignmentlog.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e4c0cb1f0bdc31028a29acea4918d1e01b3f547ace19170c5d5a2f966bfd7710
products:
  - Salesforce Platform
---

# Territory2AlignmentLog

Represents the start and end status of a territory assignment rule run job. This object is available in API version 54.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [Territory2AlignmentLog](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_territory2alignmentlog.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EndTime`|End Time|datetime| | | | |
|`Filter`|Filter Criteria|textarea| |32000| | |
|`Id`|Territory2 Alignment Log ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`RunAsId`|User ID|reference| |18| | |
|`StartTime`|Start Time|datetime| | | | |
|`Status`|Status|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Territory2Id`|Territory ID|reference| |18| | |
|`Territory2ModelId`|Territory Model ID|reference| |18| | |

