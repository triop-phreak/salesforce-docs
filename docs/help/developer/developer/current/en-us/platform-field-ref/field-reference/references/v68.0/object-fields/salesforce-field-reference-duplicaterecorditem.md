---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fb518f32edd2b8ecaeeb99d81ca562b456b1bcb5a7defe498aba6385e4aa4956
title: DuplicateRecordItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-duplicaterecorditem.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-duplicaterecorditem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5220bf1ab239b40c0df9952c447b8fbdc7ad1e8c6522bd251975fa2409934d79
products:
  - Salesforce Platform
---

# DuplicateRecordItem

Represents a record that’s been identified as a duplicate. DuplicateRecordItems are included in a DuplicateRecordSet, which are processed in duplicate jobs. Use this object to create custom report types for duplicates.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [DuplicateRecordItem](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_duplicaterecorditem.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`DuplicateRecordSetId`|Duplicate Record Set ID|reference| |18| | |
|`Id`|Duplicate Record Item ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Duplicate Record Item Name|string| |255| | |
|`RecordId`|Record ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

