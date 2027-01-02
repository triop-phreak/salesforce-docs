---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 913c193aa69eec60ce9404929ffb13d1a91bff0ac1faf68bf7858e5c7925b589
title: OmniProcess
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-omniprocess.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-omniprocess.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6f9cc25a9376656776096b271876e0befcc08accb3d66a6440e86a503ac827b4
products:
  - Salesforce Platform
---

# OmniProcess

For internal use only.

For more information, see OmniProcess in the *Object Reference for Salesforce and Lightning Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CustomHtmlTemplates`|Custom HTML Templates|textarea| |131072| | |
|`CustomJavaScript`|Custom JavaScript|textarea| |131072| | |
|`Description`|Description|string| |255| | |
|`DesignerCustomizationType`|Designer Customization Type|string| |255| | |
|`ElementTypeComponentMapping`|Element Type Component Mapping|textarea| |131072| | |
|`Id`|Omni Process ID|id| |18| | |
|`IsActive`|Active|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsIntegrationProcedure`|Integration Procedure|boolean| | | | |
|`IsMetadataCacheDisabled`|Disable Metadata Cache|boolean| | | | |
|`IsOmniScriptEmbeddable`|OmniScript Embeddable|boolean| | | | |
|`IsTestProcedure`|Test Procedure|boolean| | | | |
|`IsWebCompEnabled`|Web Component Enabled|boolean| | | | |
|`Language`|Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastPreviewPage`|Last Preview Page|string| |255| | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |80| | |
|`Namespace`|Namespace|string| |15| | |
|`OmniProcessKey`|Omni Process Key|string| |255| | |
|`OmniProcessType`|Omni Process Type|picklist| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`PropertySetConfig`|Property Set Configuration|textarea| |32768| | |
|`RequiredPermission`|Required Permission|string| |255| | |
|`ResponseCacheType`|Response Cache Type|picklist| |255| | |
|`SubType`|Sub Type|picklist| |40| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Type`|Type|picklist| |40| | |
|`UniqueName`|Unique Name|string| |255| | |
|`VersionNumber`|Version Number|double| | |18|0|
|`WebComponentKey`|Web Component Key|string| |255| | |

## OmniProcessFeed

Feed tracking for OmniProcess.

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

## OmniProcessShare

Sharing for OmniProcess.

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

