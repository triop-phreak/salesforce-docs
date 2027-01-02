---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 786882080ea4631732e57c02f5947982d1874f20ac15994c93d89c7348c94ac0
title: FrcstCustmzAdjustment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-frcstcustmzadjustment.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-frcstcustmzadjustment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9441b3390d17f83eb9cf0cdfadb71f815152d4d7173341a458bf8837bbf7b56d
products:
  - Salesforce Platform
---

# FrcstCustmzAdjustment

Represents an individual forecast manager’s adjustment of a subordinate’s consumption forecast. Available in API version 63.0 and later. This object is different from the ForecastingAdjustment object, which represents managers’ adjustments of subordinates’ pipeline forecasts.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [FrcstCustmzAdjustment](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_frcstcustmzadjustment.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AdjustedAmount`|Adjusted Amount|currency| | |18|0|
|`AdjustedQuantity`|Adjusted Quantity|double| | |12|2|
|`AdjustmentNote`|Adjustment Note|textarea| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`ForecastingCustomCategoryId`|Forecasting Custom Category ID|reference| |18| | |
|`ForecastingTypeId`|Forecasting Type ID|reference| |18| | |
|`Id`|Forecasting Customized Adjustment ID|id| |18| | |
|`IsAmount`|Is Amount|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsQuantity`|Is Quantity|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`OwnerId`|Owner ID|reference| |18| | |
|`PeriodId`|Period ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## FrcstCustmzAdjustmentShare

Sharing for FrcstCustmzAdjustment.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*Share](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccessLevel`|Custom Object Access|picklist| |40| | |
|`Id`|Custom Object Share ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`ParentId`|Parent ID|reference| |18| | |
|`RowCause`|Row Cause|picklist| |40| | |
|`UserOrGroupId`|User/Group ID|reference| |18| | |

