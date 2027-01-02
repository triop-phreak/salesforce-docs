---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3b4fe60140f76a4099e78b553c1b67f7853f4626de423a49aab1e0c0a8b4b108
title: Case
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-case.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-case.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3add95a82a77bad9ee40d02b5bd845e96641125637ff5d4e040ea75d24f76ebb
products:
  - Salesforce Platform
---

# Case

Represents a case, which is a customer issue or problem.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [Case](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_case.htm) in the *Object Reference for the Salesforce Platform* and *Work.com Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccountId`|Account ID|reference| |18| | |
|`CaseNumber`|Case Number|string| |30| | |
|`ClosedDate`|Closed Date|datetime| | | | |
|`Comments`|Internal Comments|textarea| |4000| | |
|`ContactEmail`|Contact Email|email| |80| | |
|`ContactFax`|Contact Fax|phone| |40| | |
|`ContactId`|Contact ID|reference| |18| | |
|`ContactMobile`|Contact Mobile|phone| |40| | |
|`ContactPhone`|Contact Phone|phone| |40| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Case Currency|picklist| |3| | |
|`Description`|Description|textarea| |32000| | |
|`Id`|Case ID|id| |18| | |
|`IsClosed`|Closed|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsEscalated`|Escalated|boolean| | | | |
|`Issue__c`|Issue|textarea| |32768| | |
|`Language`|Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`MasterRecordId`|Master Record ID|reference| |18| | |
|`Origin`|Case Origin|picklist| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`ParentId`|Parent Case ID|reference| |18| | |
|`Priority`|Priority|picklist| |255| | |
|`Reason`|Case Reason|picklist| |255| | |
|`Resolution__c`|Resolution|textarea| |32768| | |
|`SourceId`|Case Source ID|reference| |18| | |
|`Status`|Status|picklist| |255| | |
|`Subject`|Subject|string| |255| | |
|`Summary__c`|Summary|textarea| |32768| | |
|`SuppliedCompany`|Company|string| |80| | |
|`SuppliedEmail`|Email Address|email| |80| | |
|`SuppliedName`|Name|string| |80| | |
|`SuppliedPhone`|Phone|string| |40| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Type`|Case Type|picklist| |255| | |

## CaseFeed

Feed tracking for Case.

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

## CaseHistory

Represents historical information about changes that have been made to the associated Case.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [CaseHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_casehistory.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CaseId`|Case ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Case History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

## CaseShare

Represents a sharing entry on a Case.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [CaseShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_caseshare.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CaseAccessLevel`|Case Access|picklist| |40| | |
|`CaseId`|Case ID|reference| |18| | |
|`Id`|Case Share ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`RowCause`|Row Cause|picklist| |40| | |
|`UserOrGroupId`|User/Group ID|reference| |18| | |

