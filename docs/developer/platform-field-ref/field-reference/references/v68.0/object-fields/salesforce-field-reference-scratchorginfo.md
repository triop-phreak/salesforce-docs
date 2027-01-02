---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 13b54069cbea01665bf1612c93ef62050a8149f15beefcb33abcd8c2a640ecda
title: ScratchOrgInfo
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-scratchorginfo.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-scratchorginfo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3727d28a521625917e7f7887bce6733ff1625ad62f68c571bd4700b98c4cff9a
products:
  - Salesforce Platform
---

# ScratchOrgInfo

Represents a scratch org and its audit log. Use this object to create a scratch org and keep a log of its creation and deletion. This object is available in API version 41.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ScratchOrgInfo](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_scratchorginfo.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AdminEmail`|Requested Admin Email|email| |80| | |
|`AuthCode`|Connected App Authorization Code|string| |120| | |
|`ConnectedAppCallbackUrl`|Connected App Callback URL|textarea| |2000| | |
|`ConnectedAppConsumerKey`|Connected App Consumer Key|string| |120| | |
|`Country`|Requested Country|string| |3| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DeletedBy`|Deleted By|string| |15| | |
|`DeletedDate`|Deleted Date|date| | | | |
|`Description`|Description|textarea| |2000| | |
|`DurationDays`|Requested Duration In Days|int|9| | | |
|`Edition`|Edition|picklist| |255| | |
|`ErrorCode`|Error Code|string| |8| | |
|`ExpirationDate`|Expiration Date|date| | | | |
|`Features`|Features|textarea| |10000| | |
|`HasSampleData`|Has Sample Data|boolean| | | | |
|`Id`|Scratch Org Info ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Language`|Requested Language|picklist| |255| | |
|`LastLoginDate`|Last Login Date|date| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LoginUrl`|Login URL|textarea| |2000| | |
|`Name`|Number|string| |255| | |
|`Namespace`|Namespace|string| |15| | |
|`OrgName`|Org Name|string| |80| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`Package2AncestorIds`|Requested Package2 Ancestor IDs|textarea| |2000| | |
|`Release`|Release|picklist| |255| | |
|`ScratchOrg`|Scratch Org ID|string| |15| | |
|`SignupCountry`|Signup Country|string| |3| | |
|`SignupEmail`|Signup Email|email| |80| | |
|`SignupInstance`|Signup Instance|string| |15| | |
|`SignupLanguage`|Signup Language|picklist| |255| | |
|`SignupTrialDays`|Signup Trial Days|int|9| | | |
|`SignupUsername`|Signup Username|string| |80| | |
|`SourceOrg`|Shape Source Org|string| |18| | |
|`Status`|Status|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Username`|Requested Username|string| |80| | |

## ScratchOrgInfoFeed

Feed tracking for ScratchOrgInfo.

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

## ScratchOrgInfoHistory

History for tracked fields of ScratchOrgInfo.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Scratch Org Info History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`ScratchOrgInfoId`|Scratch Org Info ID|reference| |18| | |

## ScratchOrgInfoShare

Sharing for ScratchOrgInfo.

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

