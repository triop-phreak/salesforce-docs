---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3e9061d69e971f3ce14909287a846d1ef8727c3308a250bc81bece43eb36a513
title: FrcstCustmzOwnerAdjustment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-frcstcustmzowneradjustment.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-frcstcustmzowneradjustment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a98512a2a154727fac80aa0ea07f8210b54995028a11bab7f0fe7f76389dfd9a
products:
  - Salesforce Platform
---

# FrcstCustmzOwnerAdjustment

Represents an individual forecast user’s adjustment of their own consumption forecast. Available in API version 63.0 and later. This object is different from the ForecastingOwnerAdjustment object, which represents users’ adjustments of their pipeline forecasts.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [FrcstCustmzOwnerAdjustment](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_frcstcustmzowneradjustment.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AdjustedAmount`|Adjusted Amount|currency| | |18|0|
|`AdjustedQuantity`|Adjusted Quantity|double| | |12|2|
|`AdjustmentNote`|Adjustment Note|textarea| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CustomDimension`|Custom Dimension|string| |40| | |
|`ForecastingCustomCategoryId`|Forecasting Custom Category ID|reference| |18| | |
|`ForecastingTypeId`|Forecasting Type ID|reference| |18| | |
|`Id`|Forecasting Customized Owner Adjustment ID|id| |18| | |
|`IsAmount`|Is Amount|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsQuantity`|Is Quantity|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`OwnerId`|Owner ID|reference| |18| | |
|`PeriodId`|Period ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## FrcstCustmzOwnerAdjustmentShare

Sharing for FrcstCustmzOwnerAdjustment.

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

