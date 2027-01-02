---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4f60f032cc23e2ba11bddd288b3eea883551b889d7fc2b2092dff8297366709f
title: FinancialDealAsset
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-financialdealasset.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-financialdealasset.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fa2948c5f28cbce4eeb506fad09e6b37fe0fb388778085320f96852186024d60
products:
  - Salesforce Platform
---

# FinancialDealAsset

Represents the assets included in the financial deal.

For more information, see FinancialDealAsset in the *Financial Services Cloud Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`Address`|Address|address| | | | |
|`AssetId`|Asset ID|reference| |18| | |
|`AssetType`|Asset Type|picklist| |40| | |
|`City`|City|string| |40| | |
|`Country`|Country|string| |80| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`FinancialDealId`|Financial Deal ID|reference| |18| | |
|`GeocodeAccuracy`|Geocode Accuracy|picklist| |255| | |
|`Id`|Financial Deal Asset ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Latitude`|Latitude|double| | |18|15|
|`Longitude`|Longitude|double| | |18|15|
|`Name`|Name|string| |255| | |
|`PostalCode`|Postal Code|string| |20| | |
|`State`|State|string| |80| | |
|`Street`|Street|textarea| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UnitCount`|Unit Count|double| | |18|0|
|`UnitOfMeasureId`|Unit of Measure ID|reference| |18| | |

## FinancialDealAssetFeed

Feed tracking for FinancialDealAsset.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BestCommentId`|Best Comment ID|reference| |18| | |
|`Body`|Body|textarea| |10000| | |
|`CommentCount`|Comment Count|int|9| | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Feed Item ID|id| |18| | |
|`InsertedById`|InsertedBy ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsRichText`|Is Rich Text|boolean| | | | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LikeCount`|Like Count|int|9| | | |
|`LinkUrl`|Link Url|url| |1000| | |
|`NetworkScope`|Network Scope|picklist| |40| | |
|`ParentId`|Parent ID|reference| |18| | |
|`RelatedRecordId`|Related Record ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Title`|Title|string| |255| | |
|`Type`|Feed Item Type|picklist| |40| | |
|`Visibility`|Visibility|picklist| |40| | |

## FinancialDealAssetHistory

History for tracked fields of FinancialDealAsset.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`FinancialDealAssetId`|Financial Deal Asset ID|reference| |18| | |
|`Id`|Financial Deal Asset History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

