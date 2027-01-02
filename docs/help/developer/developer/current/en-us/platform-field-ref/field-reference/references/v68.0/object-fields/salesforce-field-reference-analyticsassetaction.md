---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eb79e39ad1993241913b9efb0655444bbe0738a45fe692916951a92b5e8ec821
title: AnalyticsAssetAction
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-analyticsassetaction.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-analyticsassetaction.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 122737aa2cd0c3d0d3909b53d51a86ea0a045a1a2fd4e046ac0c91c19f470a03
products:
  - Salesforce Platform
---

# AnalyticsAssetAction

Represents a Tableau Next asset action. This object is available in API version 67.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [AnalyticsAssetAction](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_analyticsassetaction.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ActionType`|Action Type|picklist| |255| | |
|`AssetId`|Asset ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EventType`|Event Type|picklist| |255| | |
|`Id`|AnalyticsAssetAction ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Version`|Action Input Detail Version|double| | |18|0|

