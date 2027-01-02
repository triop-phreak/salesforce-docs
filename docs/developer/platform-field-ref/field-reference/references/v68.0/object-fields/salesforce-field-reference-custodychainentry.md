---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a9c166c2f45654c3a373e9b3200f5f6ab08dff427406e5a86ccbc35a04cbd1f1
title: CustodyChainEntry
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-custodychainentry.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-custodychainentry.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8a421225728a7d727dc0e3a78b46c502d335ef89faf47d24cd36c670f0025fd2
products:
  - Salesforce Platform
---

# CustodyChainEntry

Represents information about an entry or event in the chain of custody. This object is available in API version 59.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see CustodyChainEntry in the *Agentforce Health Developer Guide*, *Agentforce Life Sciences Developer Guide*, and *Public Sector Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AssessmentTaskId`|Assessment Task ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CustodianId`|Custodian ID|reference| |18| | |
|`CustodyItemId`|Custody Item ID|reference| |18| | |
|`Description`|Description|textarea| |255| | |
|`EndDateTime`|End Date|datetime| | | | |
|`Id`|Custody Chain Entry ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`ItemCustodySiteId`|ItemCustodySite ID|reference| |18| | |
|`ItemVerificationType`|Item Verification Type|picklist| |255| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`RecordUpdateInformation`|Record Update Information|textarea| |32000| | |
|`ReferenceObjectApiName`|Reference Object API Name|picklist| |255| | |
|`ReferenceRecordId`|ReferenceRecord ID|reference| |18| | |
|`StartDateTime`|Start Date|datetime| | | | |
|`Status`|Status|picklist| |40| | |
|`StatusCategory`|Status Category|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`VerificationProcessType`|Verification Process Type|picklist| |255| | |

## CustodyChainEntryFeed

Feed tracking for CustodyChainEntry.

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

## CustodyChainEntryHistory

History for tracked fields of CustodyChainEntry.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CustodyChainEntryId`|Custody Chain Entry ID|reference| |18| | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Custody Chain Entry History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

