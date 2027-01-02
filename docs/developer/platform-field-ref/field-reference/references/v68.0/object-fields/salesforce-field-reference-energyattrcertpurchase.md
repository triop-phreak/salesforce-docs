---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fd9bb4b6362b18738d511ffc8e815c9e8c632df1bc9ac540e039d79b311153f4
title: EnergyAttrCertPurchase
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-energyattrcertpurchase.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-energyattrcertpurchase.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4f3139b05b3e06a1570e7dd117d5966673ef4eb0cedfebeacfae77838a2afcf5
products:
  - Salesforce Platform
---

# EnergyAttrCertPurchase

Represents information about the purchase of energy attribute certificates from the clean energy project supplier. The information includes terms of engagement and the delivery type of energy attribute certificate.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see EnergyAttrCertPurchase in the *Net Zero Cloud Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CleanEnergyProjectId`|Clean Energy Project ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Energy Attribute Certificate Purchase ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`PurchaseType`|Purchase Type|picklist| |40| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## EnergyAttrCertPurchaseFeed

Feed tracking for EnergyAttrCertPurchase.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*Feed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm) in the *Object Reference for the Salesforce Platform*.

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
|`ParentId`|Parent ID|reference| |18| | |
|`RelatedRecordId`|Related Record ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Title`|Title|string| |255| | |
|`Type`|Feed Item Type|picklist| |40| | |

## EnergyAttrCertPurchaseHistory

History for tracked fields of EnergyAttrCertPurchase.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`EnergyAttrCertPurchaseId`|Energy Attribute Certificate Purchase ID|reference| |18| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Energy Attribute Certificate Purchase History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

## EnergyAttrCertPurchaseShare

Sharing for EnergyAttrCertPurchase.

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

