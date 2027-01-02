---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e203fe5e80b3c6e627d3a1b46a17a81e56680c128200d2c80fb9d42a89e4a5c8
title: DocumentRecipient
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-documentrecipient.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-documentrecipient.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: aff325b03c39c68313de75d22c29b552c33d7a07d49d2120f51574099be318aa
products:
  - Salesforce Platform
---

# DocumentRecipient

Connects a Service Report to a Digital Signature. This object is available in API version 55.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [DocumentRecipient](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_documentrecipient.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`DeliveredDateTime`|Delivered Date Time|datetime| | | | |
|`DigitalSignatureId`|Digital Signature ID|reference| |18| | |
|`DigitalSignatureUrl`|Digital Signature URL|textarea| |4000| | |
|`DocumentAccessKey`|Document Access Key|string| |80| | |
|`DocumentId`|Document ID|reference| |18| | |
|`DocumentRecipient`|Name|string| |255| | |
|`Email`|Email|email| |80| | |
|`FinalStatusDateTime`|Final Status Date Time|datetime| | | | |
|`Id`|Document Recipient ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LegalName`|Legal Name|string| |255| | |
|`LocaleCode`|Locale Code|picklist| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`RecipientId`|Recipient ID|reference| |18| | |
|`RecipientName`|Recipient Name|string| |255| | |
|`RecipientSequence`|Recipient Sequence|int|9| | | |
|`RoutingOrder`|Routing Order|int|9| | | |
|`Status`|Status|picklist| |255| | |
|`StatusReason`|Status Reason|textarea| |1000| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Type`|Type|picklist| |40| | |

## DocumentRecipientFeed

Feed tracking for DocumentRecipient.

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

## DocumentRecipientShare

Sharing for DocumentRecipient.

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

