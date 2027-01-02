---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 40ff90255f727add71ecb8a6861b34708386e4764ecb7d5286f3b62bd50113b9
title: PricebookEntryAdjustment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-pricebookentryadjustment.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-pricebookentryadjustment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: da39e3028d653cb0dd3a8e0f570138d8294d4da3a900b05b2f7fc2757063838a
products:
  - Salesforce Platform
---

# PricebookEntryAdjustment

Read-only junction object created when you associate a price adjustment schedule with a price book entry. This object is available in API version 47.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [PricebookEntryAdjustment](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_pricebookentryadjustment.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Price Book Entry Adjustment ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Price Book Entry Adjustment Name|string| |255| | |
|`PriceAdjustmentScheduleId`|Price Adjustment Schedule ID|reference| |18| | |
|`PricebookEntryId`|Price Book Entry ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

