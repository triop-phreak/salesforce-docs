---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d3febdc5c64a86be7dc5b024f915435deace4cebae06e6185ed2638478d26efd
title: OmniProcessTransientData
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-omniprocesstransientdata.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-omniprocesstransientdata.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 06008162a6f34f1b4a3459271784adc646f50d1ec2be13fce1bca702912b7033
products:
  - Salesforce Platform
---

# OmniProcessTransientData

For internal use only.

For more information, see OmniProcessTransientData in the *Object Reference for Salesforce and Lightning Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AsyncApexJobIdentifier`|Async Apex Job ID|string| |255| | |
|`AsyncTransactionIdentifier`|Async Transaction ID|string| |255| | |
|`AsyncTransactionStatus`|Async Transaction Status|picklist| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`ErrorMessage`|Error Message|textarea| |32768| | |
|`GlobalKey`|Global Key|string| |80| | |
|`Id`|Omni Process Transient Data ID|id| |18| | |
|`InputData`|Input Data|textarea| |131072| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Name|string| |80| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`ProcessKey`|Process Key|string| |255| | |
|`ProcessMetadata`|Process Metadata|textarea| |32768| | |
|`ProcessStatus`|Process Status|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## OmniProcessTransientDataFeed

Feed tracking for OmniProcessTransientData.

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

## OmniProcessTransientDataShare

Sharing for OmniProcessTransientData.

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

