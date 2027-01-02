---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7b1afd09a24d257ac2a82bc0d07d953f1c87d1288b57a5a144a01eb51c873f2d
title: CrbnCreditAlloc
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-crbncreditalloc.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-crbncreditalloc.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7d52fb814429738a72c0b4507e5b87471b78ff94380e1e6b02614e2c034fe98e
products:
  - Salesforce Platform
---

# CrbnCreditAlloc

Represents information about how the carbon credits are allocated by an organization to offset their emissions.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see CrbnCreditAlloc in the *Net Zero Cloud Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AllocatedCarbonCrCost`|Allocated Carbon Credits Cost|currency| | |18|2|
|`AnnualEmssnInventoryId`|Annual Emissions Inventory ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Carbon Credit Allocation ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`NetEmissionsInTco2e`|Net Emissions (tCO2e)|double| | |18|2|
|`NetScope1EmssnInTco2e`|Net Scope 1 Emissions (tCO2e)|double| | |18|2|
|`NetScope2EmssnInTco2e`|Net Scope 2 Emissions (tCO2e)|double| | |18|2|
|`NetScope3EmssnInTco2e`|Net Scope 3 Emissions (tCO2e)|double| | |18|2|
|`OwnerId`|Owner ID|reference| |18| | |
|`Scp1CrbnCrAllocInTco2e`|Scope 1 Carbon Credit Allocation (tCO2e)|double| | |18|2|
|`Scp2CrbnCrAllocInTco2e`|Scope 2 Carbon Credit Allocation (tCO2e)|double| | |18|2|
|`Scp3CrbnCrAllocInTco2e`|Scope 3 Carbon Credit Allocation (tCO2e)|double| | |18|2|
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TotalCrbnCrAllocInTco2e`|Total Carbon Credits Allocated (tCO2e)|double| | |18|2|
|`TotalEmssnInTco2e`|Total Emissions (tCO2e)|double| | |18|2|
|`TotalScope1EmssnInTco2e`|Total Scope 1 Emissions (tCO2e)|double| | |18|2|
|`TotalScope2EmssnInTco2e`|Total Scope 2 Emissions (tCO2e)|double| | |18|2|
|`TotalScope3EmssnInTco2e`|Total Scope 3 Emissions (tCO2e)|double| | |18|2|
|`Year`|Year|picklist| |255| | |

## CrbnCreditAllocFeed

Feed tracking for CrbnCreditAlloc.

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

## CrbnCreditAllocHistory

History for tracked fields of CrbnCreditAlloc.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CrbnCreditAllocId`|Carbon Credit Allocation ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Carbon Credit Allocation History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

## CrbnCreditAllocShare

Sharing for CrbnCreditAlloc.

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

