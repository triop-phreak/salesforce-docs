---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 48f6bec21eed95d44b9b9535fcf1bb4930a3a419e175de2987fde02117e5dda2
title: DuplicateRecordSet
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-duplicaterecordset.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-duplicaterecordset.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9f34b69dadcbc0f929ca72536941fc5c39bceff9f23abf3096cb8e0fa0057c5e
products:
  - Salesforce Platform
---

# DuplicateRecordSet

Represents a group of records that have been identified as duplicates. Each duplicate record set contains one or more duplicate record items. Use this object to create custom report types and view the results of duplicate jobs.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [DuplicateRecordSet](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_duplicaterecordset.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`DuplicateRuleId`|Duplicate Rule ID|reference| |18| | |
|`Id`|Duplicate Record Set ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Duplicate Record Set Name|string| |255| | |
|`RecordCount`|Record Count|int|9| | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

