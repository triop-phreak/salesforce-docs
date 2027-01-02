---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bf0d3af18df36f427df1288d418c3e3a51599d5acaa24d72a1059e7c6c6bcd14
title: Benefit Assignment Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/requests/connect-requests-benefit-assignment-input.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-requests-benefit-assignment-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 954336c5ba280b9fad4765f599046ef9db746656b7d0a2589393bcc666ab30c0
products:
  - Public Sector
---

# Benefit Assignment Input

Input representation of the assignment of a benefit.

## Root XML Tag

`<BenefitAssignment>`

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`benefitDisbursements`|[Benefit Disbursement for Benefit Session Input](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-requests-benefit-disbursement-for-benefit-session-input.md)[]|Details of benefit disbursements to be created for a benefit assignment in a benefit session.|Optional|58.0|
|`benefitFrequency`|String|Frequency at which the benefit is applied.|Optional|55.0|
|`benefitId`|String|ID of the benefit record associated with the assignment.|Required|55.0|
|`customFields`|[Custom Field Input](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-requests-custom-field-input.md)[]|The custom fields details of the goal assignment plan.|Optional|56.0|
|`endDate`|String|End date up to when the assignment is valid.|Optional|55.0|
|`enrollmentCount`|Integer|Number of times the benefit is applicable to an individual.|Optional|55.0|
|`entitlementAmount`|Double|Amount a participant is entitled to from the assignment.|Optional|55.0|
|`id`|String|ID of the benefit assignment record.|Optional|55.0|
|`maximumAmount`|Double|Maximum amount that can be disbursed during an assignment period.|Optional|55.0|
|`participantId`|String|ID of the account associated with the assignment.|Optional|55.0|
|`priority`|String|Priority of the benefit assignment record.|Optional|55.0|
|`startDate`|String|Start date from when the assignment begins.|Optional|55.0|
|`status`|String|Status of the benefit assignment,|Optional|56.0|

