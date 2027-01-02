---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3b6826e2d11fc63626d5a7a99ba1ac08daf515eeb34f8f5c05af4a4d6956ee99
title: Care Diagnosis
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/responses/connect-responses-care-diagnosis-output.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-care-diagnosis-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 83bd98e7ae5911621c410a5d5af5aef5d371eaad2639b326b2a971330d033fc6
products:
  - Life Sciences
---

# Care Diagnosis

Associated diagnosis including code type, name, and description. One or more care diagnoses can be associated with a care request.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`careRequest​Reviewers`|[Care Request ​Reviewer Output](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-care-request-reviewer-output.md)[]|The care diagnosis associated with the care request reviewer. Maps to: `CareDiagnosis.CareRequestReviewers`|Big, 52.0|52.0|
|`code`|String|Name of the diagnosis code. Maps to: `CareDiagnosis.Name`|Big, 46.0|46.0|
|`codeDescription`|String|Diagnosis code description. Maps to: `CareDiagnosis.CodeDescription`|Big, 46.0|46.0|
|`codeType`|String|Code type for the diagnosis. Maps to: `CareDiagnosis.CodeType`|Big, 46.0|46.0|
|`codeTypeID`|String|ID of the code type for the diagnosis. Maps to: `CareDiagnosis.CodeTypeIdentifier`|Big, 46.0|46.0|
|`diagnosisCodeSet`|String|The diagnosis code set. Maps to:`CareDiagnosis.DiagnosisCodeSet`|Big, 52.0|52.0|
|`dischargeCode`|String|Discharge diagnosis code. Maps to: `CareDiagnosis.DischargeCode`|Big, 46.0|46.0|
|`dischargeCode​Description`|String|Description of the discharge diagnosis code. Maps to: `CareDiagnosis.DischargeCodeDescription`|Big, 46.0|46.0|
|`dischargeCode​Type`|String|Code type for the discharge diagnosis. Maps to: `CareDiagnosis.DischargeCodeType`|Big, 46.0|46.0|
|`dischargeCodeTypeId`|String|ID of the code type for the discharge diagnosis. Maps to: `CareDiagnosis.DischargeCodeTypeIdentifier`|Big, 46.0|46.0|
|`dischargeDiagnos​isEffectiveDate`|String|Effective date for the discharge diagnosis. Maps to: `CareDiagnosis.DischargeDiagnosisEffectiveDate`|Big, 46.0|46.0|
|`dischargeDiagnosis​CodeSet`|String|The discharge diagnosis code set associated with the care diagnosis. Maps to: `CareDiagnosis.DischargeDiagnosisCodeSet`|Big, 52.0|52.0|
|`dischargeDiagnos​isEndDate`|String|Termination date for the discharge diagnosis. Maps to: `CareDiagnosis.DischargeDiagnosisEndDate`|Big, 46.0|46.0|
|`effectiveDate`|String|Effective date for the diagnosis. Maps to: `CareDiagnosis.EffectiveDate`|Big, 46.0|46.0|
|`endDate`|String|Termination date for the diagnosis. Maps to: `CareDiagnosis.EndDate`|Big, 46.0|46.0|
|`healthcare​DiagnosisCode`|String|Healthcare Diagnosis Code.|Big, 46.0|46.0|
|`healthCondition​Id`|String|The health condition that's associated with the member. Maps to: `CareDiagnosis.HealthCondition`|Big, 57.0|57.0|
|`id`|String|ID of the Care Diagnosis.|Big, 46.0|46.0|
|`modifiedCode`|String|Modified diagnosis code. Maps to: `CareDiagnosis.ModifiedCode`|Big, 46.0|46.0|
|`modifiedCode​Description`|String|Modified diagnosis code description. Maps to: `CareDiagnosis.ModifiedCodeDescription`|Big, 46.0|46.0|
|`modifiedCodeType`|String|Code type for the modified diagnosis. Maps to: `CareDiagnosis.ModifiedCodeType`|Big, 46.0|46.0|
|`modifiedCodeTypeId`|String|ID of the code type for the modified diagnosis. Maps to: `CareDiagnosis.ModifiedCodeTypeIdentifier`|Big, 46.0|46.0|
|`modifiedDiagnosis​CodeSet`|String|The modified diagnosis code set associated with the care diagnosis. Maps to: `CareDiagnosis.ModifiedDiagnosisCodeSet`|Big, 52.0|52.0|
|`modifiedEffective​Date`|String|Modified effective date for the diagnosis. Maps to: `CareDiagnosis.ModifiedEffectiveDate`|Big, 46.0|46.0|
|`modifiedEndDate`|String|Modified termination date for the diagnosis. Maps to: `CareDiagnosis.ModifiedEndDate`|Big, 46.0|46.0|
|`modifiedPrimary​Diagnosis`|Boolean|Modified Primary Diagnosis|Big, 46.0|46.0|
|`name`|String|Name of the diagnosis code. Maps to: `CareDiagnosis.Name`|Big, 46.0|46.0|
|`presentOn​Admission`|String|Specifies if the health condition was present at the time of member admission. Maps to: `CareDiagnosis.PresentOnAdmission`|Big, 57.0|57.0|
|`primary`|Boolean|Indicates whether it is a primary diagnosis (`true`) or not (`false`).|Big, 46.0|46.0|
|`primaryDischarge​Diagnosis`|Boolean|Indicates whether it is a primary Discharge Diagnosis (`true`) or not (`false`).|Big, 46.0|46.0|
|`sourceSystem`|String|System from which this request was sourced. Maps to: `CareDiagnosis.SourceSystem`|Big, 46.0|46.0|
|`sourceSystem​Identifier`|String|ID of the system from which the request was sourced. Maps to: `CareDiagnosis.SourceSystemIdentifier`|Big, 46.0|46.0|
|`sourceSystem​Modified`|String|Timestamp of the most recent update from the source system. Maps to: `CareDiagnosis.SourceSystemModified`|Big, 46.0|46.0|

