---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a092bf85583d18d23cb0aaeb1c30da350541e4a3190b11573c09203008609fd6
title: ConnectApi.InsuranceIndividualEnrollmentInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-insurance-individual-enrollment.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-insurance-individual-enrollment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4e7e3af9f93cb25631354f265369e8914ce7f3d8a7ac17fb3e39b68f3eaeb2c5
products:
  - Insurance
---

# ConnectApi.InsuranceIndividualEnrollmentInputRepresentation

Input representation for enrolling an individual member.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`flowName`|String|API name of an optional flow to run as part of the enrollment process. The default value is Process Group Census Member Data.|Optional|65.0|
|`plan`|String|ID of contract group plan to enroll the member in.|Required|65.0|
|`shouldReprice`|Boolean|Indicates whether to recalculate the premiums (`true`) or not (`false`). If set to `false`, the method uses the premiums from the existing `GroupCensusMemberPlan` records instead of recalculating them. The default value is `true`.|Optional|68.0|

