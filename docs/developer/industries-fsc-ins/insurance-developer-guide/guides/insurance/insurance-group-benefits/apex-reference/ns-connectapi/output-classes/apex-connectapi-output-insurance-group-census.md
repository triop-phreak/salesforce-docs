---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 62578dc7beb51e2650632910abedd43d4c6746afbc3113783b878e51206f7803
title: ConnectApi.InsuranceGroupCensusOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-insurance-group-census.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-insurance-group-census.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a7f3f6bc068da52ce98161e0b320402239b82872601600ce3371537d933bcbce
products:
  - Insurance
---

# ConnectApi.InsuranceGroupCensusOutputRepresentation

Output representation of a group census summary.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`fullTimeMemberCount`|Integer|Total number of full-time members.|65.0|
|`grpCensusGrpClassSummaryList`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.InsuranceGrpCensusGrpClassSummaryOutputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-insurance-grp-census-grp-class-summary-output.md)>|List of census summaries that are aggregated by group class.|65.0|
|`id`|String|ID of the group census summary.|65.0|
|`mbrWithMoreThan1ChldCount`|Integer|Total number of members who have more than one child dependent.|65.0|
|`mbrWithMoreThan2ChldCount`|Integer|Total number of members who have more than two child dependents.|65.0|
|`mbrWithoutDependentCount`|Integer|Total number of members who have no dependents.|65.0|
|`memberOptOutCount`|Integer|Total number of members who have actively opted out of all insurance plans.|65.0|
|`memberWithDependentCount`|Integer|Total number of members who have at least one dependent of any type.|65.0|
|`memberWithOneChildCount`|Integer|Total number of members who have exactly one child dependent.|65.0|
|`memberWithSpouseCount`|Integer|Total number of members who have a spouse listed as a dependent.|65.0|
|`partTimeMemberCount`|Integer|Total number of part-time members.|65.0|
|`totalDependents`|Integer|Total of all dependent records across all members in the census.|65.0|
|`totalMemberPlusDependent`|Integer|Total of all members and all their dependents.|65.0|
|`totalMembers`|Integer|Total number of primary members in the census.|65.0|

