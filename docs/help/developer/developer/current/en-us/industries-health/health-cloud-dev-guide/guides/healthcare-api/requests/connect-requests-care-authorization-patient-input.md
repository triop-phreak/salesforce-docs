---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2ffcf46364d4762f80ecfc12532c6b46fbaa3642e9733ea27497f3be84527e88
title: Care Request Patient Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/requests/connect-requests-care-authorization-patient-input.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-care-authorization-patient-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: aa487ffb26deca489c07c5810c0804b37502a2eab815a0125c7b6f3eb24965c2
products:
  - Life Sciences
---

# Care Request Patient Input

The patient for whom the request is being raised.

## Root XML tag

`<patient>`

## Properties

|Name|Type|Description|Required|Available Version|
|----|----|-----------|--------|-----------------|
|`addressLine1`|String|Patient’s address line 1.|No|46.0|
|`addressLine2`|String|Patient’s Address Line 2.|No|46.0|
|`birthDate`|String|Date of birth of the patient. Maps to: `CareRequest.MemberDateOfBirth`<br/>Note: Required if birth date is specified in the member account record. Must be in `DateTime` format; for example: `1970-04-30T00:00:00`.|No|46.0|
|`city`|String|City where the patient lives.|No|46.0|
|`firstName`|String|First name of the patient.|No|46.0|
|`gender`|String|Gender of the patient. Maps to: `CareRequest.MemberGender`|No|46.0|
|`lastName`|String|Last name of the patient.|Yes|46.0|
|`medicareCoverage`|Boolean|Indicates whether the patient has Medicare coverage. Maps to: `CareRequestExtension.IsMedicareCoverage`|No|46.0|
|`memberCondition`|String|Free-form description of the patient’s condition. Maps to: `CareRequest.MemberCondition`|No|46.0|
|`memberId`|String|Lookup to MemberPlan.MemberNumber. <br/>Note: Not the insurance identifier for the member in Account.|Yes|46.0|
|`memberPrognosis`|String|Indicator of the provider's prognosis for the patient. Maps to: `CareRequest.MemberPrognosis`|No|46.0|
|`memberStatus`|String|The patient’s status at admission, date of outpatient service, or start of care. Maps to: `CareRequest.MemberStatus`|No|46.0|
|`middleName`|String|Middle name of the patient.|No|46.0|
|`state`|String|State where the patient lives.|No|46.0|
|`suffix`|String|Name suffix of the patient.|No|46.0|
|`zipCode`|String|ZIP code of the patient’s address.|No|46.0|

