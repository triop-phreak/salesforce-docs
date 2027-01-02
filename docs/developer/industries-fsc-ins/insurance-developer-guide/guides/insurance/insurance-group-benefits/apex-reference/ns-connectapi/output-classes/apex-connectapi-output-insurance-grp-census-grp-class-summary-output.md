---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a19212d2933d9644edfe41583530af4cebe314e98a2596de0b009529ce57f614
title: ConnectApi.InsuranceGrpCensusGrpClassSummaryOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-insurance-grp-census-grp-class-summary-output.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-insurance-grp-census-grp-class-summary-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 720d8e8f6a43cc7c9ee184c3635b9e2a7733f19ccbdf0e4d38a5b35187bec78f
products:
  - Insurance
---

# ConnectApi.InsuranceGrpCensusGrpClassSummaryOutputRepresentation

Output representation of census summary data aggregated by group class.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`fullTimeMemberCount`|Integer|Total number of full-time members for this group class.|65.0|
|`groupCensusId`|String|ID of the group census.|65.0|
|`groupClassId`|String|ID of the group class.|65.0|
|`id`|String|ID of the group census group class summary record.|65.0|
|`mbrWithMoreThan1ChldCount`|Integer|Total number of members who have more than one child dependent for this group class.|65.0|
|`mbrWithMoreThan2ChldCount`|Integer|Total number of members who have more than two child dependents for this group class.|65.0|
|`mbrWithoutDependentCount`|Integer|Total number of members who have no dependents for this group class.|65.0|
|`memberOptOutCount`|Integer|Total number of members who have actively opted out of all insurance plans for this group class.|65.0|
|`memberWithDependentCount`|Integer|Total number of members who have at least one dependent of any type, such as spouse or children for this group class.|65.0|
|`memberWithOneChildCount`|Integer|Total number of members who have exactly one child dependent for this group class.|65.0|
|`memberWithSpouseCount`|Integer|Total number of members who have a spouse listed as a dependent for this group class.|65.0|
|`partTimeMemberCount`|Integer|Total number of part-time members for this group class.|65.0|
|`totalDependents`|Integer|Total number of dependents for this group class.|65.0|
|`totalMemberPlusDependent`|Integer|Total of all members and all their dependents for this group class.|65.0|
|`totalMembers`|Integer|Total number of members for this group class.|65.0|

