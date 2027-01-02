---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4c476c60ea6b5b7e1354fed678d23b600beeddc5c045e49d643e331c18e1ae73
title: PcmtEmssnFctrSetItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-pcmtemssnfctrsetitem.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-pcmtemssnfctrsetitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3c465c7c43a4a663860c5074dc8593529214cad9790e1345966d5cd70c0d47d0
products:
  - Salesforce Platform
---

# PcmtEmssnFctrSetItem

Represents the individual emissions factors for scope 3 procurement analysis. Here, the environmentally extended input-output (EEIO) model outputs are used as the emission factors in units of tCO₂e per million spent (currency not specified).

This guide only lists certain information for each object. For more information, including descriptions of the fields, see PcmtEmssnFctrSetItem in the *Net Zero Cloud Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EconomicSector`|Economic Sector|string| |255| | |
|`EconomicSectorCategory`|Economic Sector Category|string| |255| | |
|`EconomicSectorCode`|Economic Sector Code|string| |255| | |
|`ExternalIdentifier`|External Identifier|string| |255| | |
|`Id`|Procurement Emissions Factor Set Item ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`PcmtEmssnFctrSetId`|Procurement Emissions Factor Set ID|reference| |18| | |
|`ReferenceDataLoadLogId`|Reference Data Load Log ID|reference| |18| | |
|`Scope3GhgCategory`|Scope 3 GHG Category|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TotScpe3EmssnPerMillionSpent`|Total Scope 3 Emissions per Million Spent (tCO2e)|double| | |18|8|

## PcmtEmssnFctrSetItemFeed

Feed tracking for PcmtEmssnFctrSetItem.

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

## PcmtEmssnFctrSetItemHistory

History for tracked fields of PcmtEmssnFctrSetItem.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Procurement Emissions Factor Set Item History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`PcmtEmssnFctrSetItemId`|Procurement Emissions Factor Set Item ID|reference| |18| | |

