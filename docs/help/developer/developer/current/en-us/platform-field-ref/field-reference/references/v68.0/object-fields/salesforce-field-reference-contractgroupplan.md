---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 822d3fd741d5bd5cc5c3c108c28e92b6d4dcc47da97fda447448602a96c666f7
title: ContractGroupPlan
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-contractgroupplan.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-contractgroupplan.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 24e0156a40a1ca0886d8b6b6cce4f0c20caa07ceca8181ea71386a65debe94e2
products:
  - Salesforce Platform
---

# ContractGroupPlan

Represents a set of plans as part of the contract between the insurance carrier and the group. This set of plans corresponds to the plans included in the quote (as Quote Line Items). Child object of Contract. This object is available in API version 55.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see ContractGroupPlan in the *Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccountId`|Account ID|reference| |18| | |
|`ContractGroupParentPlanId`|Contract Group Plan ID|reference| |18| | |
|`ContractId`|Contract ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EffectiveEndDate`|Effective End Date|datetime| | | | |
|`EffectiveStartDate`|Effective Start Date|datetime| | | | |
|`EligibilityCriteria`|Eligibility Criteria|string| |255| | |
|`EnrollmentEndDate`|Enrollment End Date|date| | | | |
|`EnrollmentRatingType`|Enrollment Rating Type|picklist| |255| | |
|`EnrollmentStartDate`|Enrollment Start Date|date| | | | |
|`EnrollmentWaitingPeriod`|Enrollment Waiting Period|int|9| | | |
|`GroupNumber`|Group Number|string| |255| | |
|`Id`|Contract Group Plan ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsOptional`|Is Optional|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`OriginalContractPlanId`|Contract Group Plan ID|reference| |18| | |
|`PlanAllocationType`|Plan Allocation Type|picklist| |255| | |
|`PlanType`|Plan Type|string| |255| | |
|`PricingStructure`|Pricing Structure|textarea| |131072| | |
|`Product2Id`|Product ID|reference| |18| | |
|`ProductCategoryId`|Category ID|reference| |18| | |
|`ProductNumber`|Product Number|int|9| | | |
|`Status`|Status|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UnitPrice`|Unit Price|currency| | |18|0|
|`UsageType`|Usage Type|picklist| |255| | |

## ContractGroupPlanFeed

Feed tracking for ContractGroupPlan.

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

## ContractGroupPlanHistory

History for tracked fields of ContractGroupPlan.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ContractGroupPlanId`|Contract Group Plan ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Contract Group Plan History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

