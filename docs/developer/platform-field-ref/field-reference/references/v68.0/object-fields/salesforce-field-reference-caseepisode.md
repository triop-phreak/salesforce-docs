---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 192fc0c19850acda2601406aeb0c651d2acd42625bea4259816df57125eb745e
title: CaseEpisode
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-caseepisode.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-caseepisode.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9c42cfffac91ebf46ce1808cd8d275238a32fc4928d55bbdc3b0725bca07077a
products:
  - Salesforce Platform
---

# CaseEpisode

Represents the episode linked to a case or a case proceeding result, where a business or person or license is the subject. This object is available in API version 58.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see CaseEpisode in the *Public Sector Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AddressId`|Address ID|reference| |18| | |
|`CaseId`|Case ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|textarea| |1000| | |
|`EndDateTime`|End Date Time|datetime| | | | |
|`EpisodeAccountId`|Account ID|reference| |18| | |
|`EpisodeReasonId`|Case Proceeding Result ID|reference| |18| | |
|`EpisodeSubType`|Episode Sub Type|picklist| |40| | |
|`EpisodeType`|Episode Type|picklist| |40| | |
|`Id`|Case Episode ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`RelatedEpisodeId`|Case Episode ID|reference| |18| | |
|`StartDateTime`|Start Date Time|datetime| | | | |
|`Status`|Status|picklist| |40| | |
|`StatusChangeReason`|Status Change Reason|textarea| |1000| | |
|`SubjectId`|Subject ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## CaseEpisodeHistory

History for tracked fields of CaseEpisode.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CaseEpisodeId`|Case Episode ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Case Episode History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

