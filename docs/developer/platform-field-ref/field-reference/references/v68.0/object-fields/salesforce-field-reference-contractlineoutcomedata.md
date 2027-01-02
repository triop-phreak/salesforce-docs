---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bc739f359a36a75713e3492a1a6159d22d4fbcd8ab1c7007cb89267b2a650391
title: ContractLineOutcomeData
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-contractlineoutcomedata.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-contractlineoutcomedata.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 27bc4f3472d6ab36a6006d67d59659405b79c9201471cab9d343a80ed1c98e1a
products:
  - Salesforce Platform
---

# ContractLineOutcomeData

Represents the contract line outcome’s captured data. It stores the data that was captured between the contract line outcome’s start date and end date. This object is available in API version 58.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ContractLineOutcomeData](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_contractlineoutcomedata.htm) in the *Field Service Developer Guide* and *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CalculatedValue`|Calculated Value|double| | |18|2|
|`CaptureDate`|Capture Date|datetime| | | | |
|`ContractLineOutcomeId`|Contract Line Outcome ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Contract Line Outcome Data ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`KeyPerformanceIndicator`|Key Performance Indicator|string| |255| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Value`|Value|double| | |18|2|

