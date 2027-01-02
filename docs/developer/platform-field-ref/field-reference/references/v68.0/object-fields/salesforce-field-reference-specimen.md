---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0800308320e8f30003d4a3261926517e0f9b1aecf1000f52616d3f73f65ebce8
title: Specimen
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-specimen.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-specimen.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4b55b20e864b60e678b7bb11972a11a37fd839cf74188900b5ea534155f0d4dd
products:
  - Salesforce Platform
---

# Specimen

Represents a sample used for analysis. This object is available in API version 64.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see Specimen in the *Agentforce Health Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BodySiteId`|Code Set ID|reference| |18| | |
|`CaseId`|Case ID|reference| |18| | |
|`CollectionDeviceCodeId`|Code Set ID|reference| |18| | |
|`CollectionDuration`|Collection Duration|double| | |18|5|
|`CollectionDurationUomId`|Unit of Measure ID|reference| |18| | |
|`CollectionEndDate`|Collection End Date|datetime| | | | |
|`CollectionMethodCodeId`|Code Set ID|reference| |18| | |
|`CollectionQuantity`|Collection Quantity|double| | |18|5|
|`CollectionQuantityUomId`|Unit of Measure ID|reference| |18| | |
|`CollectionStartDate`|Collection Start Date|datetime| | | | |
|`CollectorId`|Collector ID|reference| |18| | |
|`ConditionCodeId`|Code Set Bundle ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`FastingDuration`|Fasting Duration|double| | |18|5|
|`FastingDurationUomId`|Unit of Measure ID|reference| |18| | |
|`FastingStatusCodeId`|Code Set ID|reference| |18| | |
|`FeatureCodeId`|Code Set Bundle ID|reference| |18| | |
|`GroupingMethod`|Grouping Method|picklist| |255| | |
|`Id`|Specimen ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`ReceivedDate`|Received Date|datetime| | | | |
|`SourceReferenceRecordId`|Source Reference Record ID|reference| |18| | |
|`Status`|Status|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TypeId`|Code Set ID|reference| |18| | |
|`UsageCodeId`|Code Set Bundle ID|reference| |18| | |

## SpecimenFeed

Feed tracking for Specimen.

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
|`NetworkScope`|Network Scope|picklist| |40| | |
|`ParentId`|Parent ID|reference| |18| | |
|`RelatedRecordId`|Related Record ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Title`|Title|string| |255| | |
|`Type`|Feed Item Type|picklist| |40| | |
|`Visibility`|Visibility|picklist| |40| | |

## SpecimenHistory

History for tracked fields of Specimen.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Specimen History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`SpecimenId`|Specimen ID|reference| |18| | |

## SpecimenShare

Sharing for Specimen.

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

