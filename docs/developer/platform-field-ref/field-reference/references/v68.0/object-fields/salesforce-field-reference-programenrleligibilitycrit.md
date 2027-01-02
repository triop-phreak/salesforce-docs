---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 82de167980bbbe24df8e34425525676a3759d5c54959152599bf439b59095b61
title: ProgramEnrlEligibilityCrit
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-programenrleligibilitycrit.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-programenrleligibilitycrit.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9d218f11af02a8e47e54799a80355078c1a3246106a0293d98120372e5b8a0ee
products:
  - Salesforce Platform
---

# ProgramEnrlEligibilityCrit

Represents a junction between Program and Enrollment Eligibility Criteria objects. This object is available in API version 61.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see ProgramEnrlEligibilityCrit in the *Agentforce Health Developer Guide* and *Agentforce Life Sciences Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EnrollmentEligibilityCritId`|Enrollment Eligibility Criteria ID|reference| |18| | |
|`Id`|Program Enrollment Eligibility Criterion ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`ProgramId`|Program ID|reference| |18| | |
|`Status`|Status|picklist| |40| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Type`|Type|picklist| |40| | |

## ProgramEnrlEligibilityCritHistory

History for tracked fields of ProgramEnrlEligibilityCrit.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Program Enrollment Eligibility Criteria History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`ProgramEnrlEligibilityCritId`|Program Enrollment Eligibility Criterion ID|reference| |18| | |

