---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e8b70184b35e7d580e47e0ab12ec360600ad54b011646906a3fdbc2175cddbea
title: WstDispoEmssnFctrSetItm
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-wstdispoemssnfctrsetitm.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-wstdispoemssnfctrsetitm.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8036b37501f4ad76a0a1ce4ae20db6bcc04fd32f9ddb2647e064c0c1b759c80f
products:
  - Salesforce Platform
---

# WstDispoEmssnFctrSetItm

Represents the individual emissions factors for scope 3 waste handling based on the waste type and disposal type.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see WstDispoEmssnFctrSetItm in the *Net Zero Cloud Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DisposalType`|Disposal Type|picklist| |40| | |
|`EmissionsFactorValue`|Emissions Factor Value|double| | |18|4|
|`EmissionsFactorValueUnit`|Emissions Factor Value Unit|picklist| |255| | |
|`EmssnFctrTco2eTonneWstMtrl`|Emissions Factor Value (tCO2e/Tonne Waste Material)|double| | |18|4|
|`ExternalIdentifier`|External Identifier|string| |255| | |
|`Id`|Waste Disposal Emissions Factor Set Item ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`ParentEmissionFactorId`|Waste Disposal Emissions Factor ID|reference| |18| | |
|`ReferenceDataLoadLogId`|Reference Data Load Log ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`WasteType`|Waste Type|picklist| |40| | |

## WstDispoEmssnFctrSetItmFeed

Feed tracking for WstDispoEmssnFctrSetItm.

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

## WstDispoEmssnFctrSetItmHistory

History for tracked fields of WstDispoEmssnFctrSetItm.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Waste Disposal Emissions Factor Set Item History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`WstDispoEmssnFctrSetItmId`|Waste Disposal Emissions Factor Set Item ID|reference| |18| | |

