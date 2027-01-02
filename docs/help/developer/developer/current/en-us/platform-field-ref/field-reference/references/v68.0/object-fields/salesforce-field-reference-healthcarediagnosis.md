---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5ab42feee0abc00bc4474ffe8bde6ce46d82cbad5b384908823b6634509dcf85
title: HealthCareDiagnosis
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-healthcarediagnosis.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-healthcarediagnosis.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 24d3a54bf25e12b256b2fcef310a66a885e1b26fca1e4da53a400aaa1d5f4b9a
products:
  - Salesforce Platform
---

# HealthCareDiagnosis

Represents information related to industry-standard healthcare diagnosis codes. Before the Spring ’21 release, the Healthcare Procedure and Healthcare Diagnosis objects stored codes specifically related to procedures and diagnoses. These codes were used for prior-authorization requests and approval processes. Since the Spring’21 release, Health Cloud uses the Code Set and Code Set Bundle objects for this purpose instead.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [HealthCareDiagnosis](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_healthcarediagnosis.htm) in the *Agentforce Health Developer Guide* and *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`Category`|Category|picklist| |40| | |
|`Code`|Code|string| |32| | |
|`CodeDescription`|Description|string| |255| | |
|`CodeType`|Code Type|picklist| |40| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EffectiveDate`|Effective Date|date| | | | |
|`EndDate`|End Date|date| | | | |
|`Gender`|Gender|picklist| |40| | |
|`Id`|Healthcare Diagnosis ID|id| |18| | |
|`IsActive`|Active|boolean| | | | |
|`IsComplicationOrComorbidity`|Complication or Comorbidity|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsHospitalAcquiredCondition`|Hospital Acquired Condition|boolean| | | | |
|`IsMajorComplicationOrComorbidity`|Major Complication or Comorbidity|boolean| | | | |
|`IsPresentOnAdmissionExempt`|Present on Admission Exemption|boolean| | | | |
|`IsPrimaryDiagnosis`|Primary Diagnosis Only|boolean| | | | |
|`IsUnacceptablePrincipalDxIpAdmit`|Unacceptable Principal Dx IP Admit|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## HealthCareDiagnosisHistory

History for tracked fields of HealthCareDiagnosis.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`HealthCareDiagnosisId`|Healthcare Diagnosis ID|reference| |18| | |
|`Id`|Healthcare Diagnosis History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

## HealthCareDiagnosisShare

Sharing for HealthCareDiagnosis.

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

