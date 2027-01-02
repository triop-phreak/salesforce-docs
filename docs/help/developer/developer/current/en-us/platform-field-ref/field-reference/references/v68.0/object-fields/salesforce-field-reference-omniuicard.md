---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d097393ff76eb2da0565b11bf8be1ecdfdf77201687090bb3d2f8c8a910a9864
title: OmniUiCard
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-omniuicard.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-omniuicard.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5a73c6aad85fb030b40ede137f1d2290a943bcff4bb705c7e7fae384e74fd78b
products:
  - Salesforce Platform
---

# OmniUiCard

For internal use only.

For more information, see OmniUiCard in the *Object Reference for Salesforce and Lightning Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AuthorName`|Author|string| |255| | |
|`ClonedFromOmniUiCardKey`|Cloned From Omni UI Card Key|string| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataSourceConfig`|Data Source Configuration|textarea| |131072| | |
|`Description`|Description|textarea| |255| | |
|`Id`|Omni UI Card ID|id| |18| | |
|`IsActive`|Active|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsTrackingEnabled`|Tracking Enabled|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|API Name|string| |80| | |
|`Namespace`|Namespace|string| |15| | |
|`OmniUiCardKey`|Omni UI Card Key|string| |255| | |
|`OmniUiCardType`|Type|picklist| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`PropertySetConfig`|Property Set Configuration|textarea| |131072| | |
|`SampleDataSourceResponse`|Sample Data Source Response|textarea| |131072| | |
|`StylingConfiguration`|Styling Configuration|textarea| |131072| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UniqueName`|Unique Name|string| |255| | |
|`VersionNumber`|Version Number|double| | |18|0|

## OmniUiCardFeed

Feed tracking for OmniUiCard.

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

## OmniUiCardShare

Sharing for OmniUiCard.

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

