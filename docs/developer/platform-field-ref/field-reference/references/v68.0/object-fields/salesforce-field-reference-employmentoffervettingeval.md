---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b1f81e034f4d7bc9d0ba9a8624f08857aefdc5e57c3f839a2bc6c13916be3628
title: EmploymentOfferVettingEval
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-employmentoffervettingeval.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-employmentoffervettingeval.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7ff66fa0ed8912aa67e11437fb299c3f26b7ddc9a7af3a4b80174aa1a73bcac9
products:
  - Salesforce Platform
---

# EmploymentOfferVettingEval

Represents a junction between an employment offer and a vetting evaluation of the offer recipient. This object is available in API version 62.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see EmploymentOfferVettingEval in the *Public Sector Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EmploymentOfferId`|Employment Offer ID|reference| |18| | |
|`Id`|Employment Offer Vetting Evaluation ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`VettingEvaluationId`|Vetting Evaluation ID|reference| |18| | |

## EmploymentOfferVettingEvalHistory

History for tracked fields of EmploymentOfferVettingEval.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`EmploymentOfferVettingEvalId`|Employment Offer Vetting Evaluation ID|reference| |18| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Employment Offer Vetting Evaluation History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

