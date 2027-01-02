---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5a915b9f735012bcdbe4c7e4b785b9f366a748131d6b4ded9d2ab6bcedc6056f
title: FlowRecordElementOccurrence
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-flowrecordelementoccurrence.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-flowrecordelementoccurrence.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4f2c0b3cd4326cb1cbbe0742647f9154c890f57dbf27d7920dcec6b48f019428
products:
  - Salesforce Platform
---

# FlowRecordElementOccurrence

Represents the execution metrics for a single element within a flow version. This object is available in API version 62.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [FlowRecordElementOccurrence](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_flowrecordelementoccurrence.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`DataSpaceId`|Data Space ID|reference| |18| | |
|`Entries`|Entries|int|9| | | |
|`Errors`|Errors|int|9| | | |
|`Exits`|Exits|int|9| | | |
|`FlowRecordElementId`|Flow Element ID|reference| |18| | |
|`FlowRecordId`|Flow ID|reference| |18| | |
|`FlowRecordVersionId`|Flow Version ID|reference| |18| | |
|`FlowRecordVersionOccurrenceId`|Flow Version Occurrence ID|reference| |18| | |
|`Id`|Flow Record Element Occurrence ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Flow Record Element Occurrence Name|string| |255| | |
|`Paused`|Paused|int|9| | | |
|`Retrying`|Retrying|int|9| | | |
|`Stopped`|Stopped|int|9| | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TotalDuration`|Total Duration|long|18| | | |
|`Waiting`|Waiting|int|9| | | |

