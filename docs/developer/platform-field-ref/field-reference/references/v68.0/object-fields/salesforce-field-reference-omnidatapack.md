---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e3a4f2463c951a350f9c0da2842ac3142075305324aaf422adfd719d50dd9ce2
title: OmniDataPack
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-omnidatapack.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-omnidatapack.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: be0b9b23eba1b5a9fbd1ff95dd69061847b4090e889c177e845cc496e7435463
products:
  - Salesforce Platform
---

# OmniDataPack

For internal use only.

For more information, see OmniDataPack in the *Object Reference for Salesforce and Lightning Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ActionType`|Action Type|picklist| |255| | |
|`ActivationStatus`|Activation Status|picklist| |255| | |
|`AsyncApexJobIdentifier`|Async Apex Job ID|string| |255| | |
|`AsyncJobStatus`|Async Job Status|picklist| |255| | |
|`Component`|Component|string| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|textarea| |32000| | |
|`Id`|Omni DataPack ID|id| |18| | |
|`IsAddedToMultiPack`|Added to MultiPack|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MultiPackUpdatedById`|User ID|reference| |18| | |
|`MultiPackUpdatedDateTime`|MultiPack Updated Date Time|datetime| | | | |
|`Name`|Name|string| |80| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`ProcessStatus`|Process Status|picklist| |255| | |
|`Source`|Source|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Version`|Version|double| | |18|0|

## OmniDataPackFeed

Feed tracking for OmniDataPack.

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

## OmniDataPackShare

Sharing for OmniDataPack.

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

