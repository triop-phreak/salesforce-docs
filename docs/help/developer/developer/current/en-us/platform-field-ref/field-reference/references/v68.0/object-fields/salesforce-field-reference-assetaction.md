---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c41924dd2775c271346f4f0640b0723116501aed67b94b4f7b825d300b7301ae
title: AssetAction
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-assetaction.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-assetaction.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 30470c773de356ed30b99b2bbfcf79c5e8890cb4c87368e4b36d26b689b5f935
products:
  - Salesforce Platform
---

# AssetAction

Represents a change made to a lifecycle-managed asset. The fields can’t be edited. This object is available in API version 50.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [AssetAction](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_assetaction.htm) in the *Object Reference for the Salesforce Platform* and *Transaction Management Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ActionDate`|Action Date|datetime| | | | |
|`ActualTaxChange`|Change in Actual Tax|currency| | |18|2|
|`AdjustmentAmountChange`|Change in Adjustment Amount|currency| | |18|2|
|`Amount`|Amount|currency| | |18|2|
|`AssetActionNumber`|Name|string| |255| | |
|`AssetId`|Asset ID|reference| |18| | |
|`CategoryEnum`|Business Category|picklist| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`EstimatedTaxChange`|Change in Estimated Tax|currency| | |18|2|
|`Id`|Asset Action ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MrrChange`|Change in Monthly Recurring Revenue|currency| | |18|2|
|`ProductAmountChange`|Change in Product Amount|currency| | |18|2|
|`QuantityChange`|Change in Quantity|double| | |14|2|
|`RolledBackAssetActionId`|Asset Action ID|reference| |18| | |
|`SubtotalChange`|Change in Subtotal|currency| | |18|2|
|`Subtype`|Subtype|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TotalAmount`|Total Amount|currency| | |18|2|
|`TotalCancellationsAmount`|Total Cancellations Amount|currency| | |18|2|
|`TotalCrossSellsAmount`|Total Cross-Sells Amount|currency| | |18|2|
|`TotalDowngradesAmount`|Total Downgrades Amount|currency| | |18|2|
|`TotalDownsellsAmount`|Total Downsells Amount|currency| | |18|2|
|`TotalInitialSaleAmount`|Total Initial Sale Amount|currency| | |18|2|
|`TotalMrr`|Total Monthly Recurring Revenue|currency| | |18|2|
|`TotalOtherAmount`|Total Other Amount|currency| | |18|2|
|`TotalQuantity`|Total Quantity|double| | |14|2|
|`TotalRenewalsAmount`|Total Renewals Amount|currency| | |18|2|
|`TotalSwapsAmount`|Total Swaps Amount|currency| | |18|2|
|`TotalTermsAndConditionsAmount`|Total Terms And Conditions Changes Amount|currency| | |18|2|
|`TotalTransfersAmount`|Total Transfers Amount|currency| | |18|2|
|`TotalUpgradesAmount`|Total Upgrades Amount|currency| | |18|2|
|`TotalUpsellsAmount`|Total Upsells Amount|currency| | |18|2|
|`Type`|Type|picklist| |255| | |

