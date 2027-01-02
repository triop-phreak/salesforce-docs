---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 31b6802d64b94fd92eaf70a554d43dff826683c6d3e09f243b61bc92441d4892
title: FlowRecordVersionOccurrence
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-flowrecordversionoccurrence.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-flowrecordversionoccurrence.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 490ec18f6cbb292d5fc3de7fce57d31662e0123026d9fdc89ea3f62732d2790f
products:
  - Salesforce Platform
---

# FlowRecordVersionOccurrence

Represents an instance of a recurring flow that runs on a schedule. For example, a flow that runs weekly on Wednesdays creates an occurrence each time it runs. This object is available in API version 60.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [FlowRecordVersionOccurrence](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_flowrecordversionoccurrence.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CompletedDate`|Completed Date|datetime| | | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`DataSpaceId`|Data Space ID|reference| |18| | |
|`Enqueued`|Enqueued|int|9| | | |
|`Entries`|Entries|int|9| | | |
|`ErrorDetail`|Error Details|string| |255| | |
|`Errors`|Errors|int|9| | | |
|`Exits`|Exits|int|9| | | |
|`FlowRecordId`|Flow ID|reference| |18| | |
|`FlowRecordVersionId`|Flow Version ID|reference| |18| | |
|`Id`|Flow Version Occurrence ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Flow Version Occurrence Name|string| |255| | |
|`ProgressStatus`|Occurrence Status|picklist| |255| | |
|`ScheduledDate`|Run Date|datetime| | | | |
|`Stopped`|Stopped|int|9| | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

