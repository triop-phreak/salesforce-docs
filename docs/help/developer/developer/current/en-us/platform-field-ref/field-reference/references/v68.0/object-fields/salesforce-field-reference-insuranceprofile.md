---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2492b8c7b9639f7f4dc653da64dc2abd18f3dcc8c7d9f8ae5cbfa16656133296
title: InsuranceProfile
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-insuranceprofile.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-insuranceprofile.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 92f1798edccec39023f430cead263b6a08306c0299121800018d77a604ff78d3
products:
  - Salesforce Platform
---

# InsuranceProfile

Represents the insurance-related attributes for the insured member.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see InsuranceProfile in the *Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ContactId`|Contact ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Insurance Profile ID|id| |18| | |
|`IsAlcoholAbuser`|Alcohol Abuse|boolean| | | | |
|`IsAlcoholConsumer`|Consumes Alcohol|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsDrugAbuser`|Drug Abuse|boolean| | | | |
|`IsGoodDriver`|Good Driver|boolean| | | | |
|`IsGoodStudent`|Good Student|boolean| | | | |
|`IsHighRiskOccupation`|High Risk Occupation|boolean| | | | |
|`IsLicenseSuspended`|License suspended|boolean| | | | |
|`IsTobaccoConsumer`|Consumes Tobacco|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`MajorCitationCount`|Major Citation Count|int|9| | | |
|`MinorCitationCount`|Minor Citation Count|int|9| | | |
|`Name`|Name|string| |255| | |
|`NumberOfAccidents`|Number of Accidents|int|9| | | |
|`SourceSystem`|Source System|string| |255| | |
|`SourceSystemIdentifier`|Source System Identifier|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## InsuranceProfileFeed

Feed tracking for InsuranceProfile.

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
|`LinkUrl`|Link URL|url| |1000| | |
|`ParentId`|Parent ID|reference| |18| | |
|`RelatedRecordId`|Related Record ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Title`|Title|string| |255| | |
|`Type`|Feed Item Type|picklist| |40| | |

## InsuranceProfileHistory

History for tracked fields of InsuranceProfile.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Insurance Profile History ID|id| |18| | |
|`InsuranceProfileId`|Insurance Profile ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

