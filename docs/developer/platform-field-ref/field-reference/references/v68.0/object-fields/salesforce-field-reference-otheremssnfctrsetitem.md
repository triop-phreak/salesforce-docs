---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f7987b2ae954a5be319e2b1e25b27af97155d416083f7ab434f98fe21483945e
title: OtherEmssnFctrSetItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-otheremssnfctrsetitem.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-otheremssnfctrsetitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e81ee9d49d37b88d1d9974b1aec0aaa5262dee0ddee1266dceb07c53e266e80e
products:
  - Salesforce Platform
---

# OtherEmssnFctrSetItem

Represents the individual entries for emissions and conversion factors for various data types and sources that are neither the electricity grid nor scope 3 data types.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see OtherEmssnFctrSetItem in the *Net Zero Cloud Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CalorificValue`|Calorific Value|double| | |16|6|
|`CalorificValueUnit`|Calorific Value Unit|picklist| |255| | |
|`Ch4EmissionFactor`|CH4 Emissions Factor|double| | |17|7|
|`Ch4EmissionFactorUnit`|CH4 Emissions Factor Unit|picklist| |255| | |
|`Co2EmissionFactor`|CO2 Emissions Factor|double| | |16|6|
|`Co2EmissionFactorUnit`|CO2 Emissions Factor Unit|picklist| |255| | |
|`Co2eEmissionFactorInTco2eGj`|CO2e Emissions Factor (tCO2e/GJ)|double| | |18|6|
|`Co2eEmissionFactorInTco2eMwh`|CO2e Emissions Factor (tCO2e/MWh)|double| | |18|6|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`ExternalIdentifier`|External Identifier|string| |255| | |
|`FuelType`|Fuel Type|picklist| |255| | |
|`FuelTypeRefId`|Fuel Type ID|reference| |18| | |
|`Id`|Other Emissions Factor Set Item ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`N2oEmissionFactor`|N2O Emissions Factor|double| | |17|7|
|`N2oEmissionFactorUnit`|N2O Emissions Factor Unit|picklist| |255| | |
|`Name`|Name|string| |255| | |
|`ParentEmissionFactorId`|Other Emissions Factor Set ID|reference| |18| | |
|`ReferenceDataLoadLogId`|Reference Data Load Log ID|reference| |18| | |
|`SuppliedEmissionsFactor`|Supplied CO2e Emissions Factor|double| | |18|6|
|`SuppliedEmissionsFactorUnit`|Supplied CO2e Emissions Factor Unit|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## OtherEmssnFctrSetItemFeed

Feed tracking for OtherEmssnFctrSetItem.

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

## OtherEmssnFctrSetItemHistory

History for tracked fields of OtherEmssnFctrSetItem.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Other Emissions Factor Set Item History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`OtherEmssnFctrSetItemId`|Other Emissions Factor Set Item ID|reference| |18| | |

