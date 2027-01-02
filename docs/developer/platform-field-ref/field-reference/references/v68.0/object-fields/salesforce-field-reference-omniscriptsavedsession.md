---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 08226e30ddd7e0da00f08eae992d763908036a91cbc7a4915c787893b56a87cc
title: OmniScriptSavedSession
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-omniscriptsavedsession.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-omniscriptsavedsession.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8939eb55e5637782ed7378459eb237ea108e76658dc6ae7b590c8bd8b7a5267b
products:
  - Salesforce Platform
---

# OmniScriptSavedSession

For internal use only.

For more information, see OmniScriptSavedSession in the *Object Reference for Salesforce and Lightning Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|OmniScript Saved Session ID|id| |18| | |
|`IsContentEncoded`|Content Encoded|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsWebCompEnabled`|Web Component Enabled|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastSavedDateTime`|Last Saved Date Time|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |80| | |
|`OmniScriptId`|Omni Process ID|reference| |18| | |
|`OmniScriptLanguage`|OmniScript Language|picklist| |40| | |
|`OmniScriptLocaleCode`|OmniScript Locale Code|string| |80| | |
|`OmniScriptSubType`|OmniScript Sub Type|picklist| |40| | |
|`OmniScriptType`|OmniScript Type|picklist| |40| | |
|`OmniScriptVersionNumber`|OmniScript Version Number|double| | |18|0|
|`OwnerId`|Owner ID|reference| |18| | |
|`RelatedLabel`|Related Object Label|string| |255| | |
|`RelatedName`|Related Name|string| |255| | |
|`RelatedRecordIdentifier`|Related Record|string| |40| | |
|`RelatedType`|Related Type|string| |80| | |
|`RelativeResumeUrl`|Relative Resume URL|textarea| |1900| | |
|`ResumeUrl`|Resume URL|textarea| |2000| | |
|`SavedSessionKey`|Saved Session Key|string| |80| | |
|`Status`|Status|picklist| |40| | |
|`StatusCategory`|Status Category|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## OmniScriptSavedSessionFeed

Feed tracking for OmniScriptSavedSession.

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

## OmniScriptSavedSessionShare

Sharing for OmniScriptSavedSession.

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

