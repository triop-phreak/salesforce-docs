---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0e7960ee4d9a1f5560af7ef38ed7534f0f5cba95eff367c827379b96146ec27e
title: CrbnCreditProject
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-crbncreditproject.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-crbncreditproject.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e2f0f85c8559f2bad629fc3e3b1d3feaa28dd548153da4e9675d7e564110f2ec
products:
  - Salesforce Platform
---

# CrbnCreditProject

Represents information about the environmental project that generates carbon credits by removing greenhouse gasses or preventing a certain quantity of greenhouse gasses from being released.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see CrbnCreditProject in the *Net Zero Cloud Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AdditionalBenefits`|Additional Benefits|multipicklist| |4099|0| |
|`Country`|Country|picklist| |255| | |
|`CrbnCrMethodology`|Carbon Credit Methodology|string| |80| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|textarea| |4000| | |
|`DeveloperAccountId`|Supplier ID|reference| |18| | |
|`ExternalIdentifier`|External Identifier|string| |80| | |
|`FundedBy`|Funded By|string| |255| | |
|`Id`|Carbon Credit Project ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`MitigationType`|Mitigation Type|picklist| |40| | |
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`ProjRegistryIdentifier`|Project Registry Identifier|string| |80| | |
|`ProjectType`|Project Type|picklist| |40| | |
|`ProjectUrl`|Project URL|url| |255| | |
|`Region`|Region|picklist| |40| | |
|`StandardsAgencyName`|Standards Agency Name|picklist| |40| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TotalCrbnCrAllocInTco2e`|Total Carbon Credits Allocated (tCO2e)|double| | |18|2|
|`TotalCrbnCrAvlInTco2e`|Total Carbon Credits Available (tCO2e)|double| | |18|2|
|`TotalCrbnCrPurchInTco2e`|Total Carbon Credits Purchased (tCO2e)|double| | |18|0|
|`TotalSpend`|Total Spend|currency| | |18|0|
|`VerifiedBy`|Verified By|string| |255| | |
|`VoluntaryRegistryName`|Voluntary Registry Name|string| |80| | |

## CrbnCreditProjectFeed

Feed tracking for CrbnCreditProject.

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

## CrbnCreditProjectHistory

History for tracked fields of CrbnCreditProject.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CrbnCreditProjectId`|Carbon Credit Project ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Carbon Credit Project History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

## CrbnCreditProjectShare

Sharing for CrbnCreditProject.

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

