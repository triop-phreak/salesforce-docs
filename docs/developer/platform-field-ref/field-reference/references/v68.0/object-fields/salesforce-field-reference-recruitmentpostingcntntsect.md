---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 18cc2391f830cf71816ceae94916f17b42073b0fe911e328c54a7d99bf4afb83
title: RecruitmentPostingCntntSect
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-recruitmentpostingcntntsect.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-recruitmentpostingcntntsect.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2d639e2a6b0653aa0a18ba5637349341ec55246362d68b65ca6527837f9c404a
products:
  - Salesforce Platform
---

# RecruitmentPostingCntntSect

Represents a junction between a recruitment posting and a recruitment content section. This object is available in API version 62.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see RecruitmentPostingCntntSect in the *Public Sector Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Recruitment Posting Content Section ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`RecruitmentContentSectionId`|Recruitment Content Section ID|reference| |18| | |
|`RecruitmentPostingId`|Recruitment Posting ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## RecruitmentPostingCntntSectHistory

History for tracked fields of RecruitmentPostingCntntSect.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Recruitment Posting Content Section History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`RecruitmentPostingCntntSectId`|Recruitment Posting Content Section ID|reference| |18| | |

